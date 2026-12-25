/* Upgraded Apple Liquid Glass Optical Refraction Engine
 * - Quarter-quadrant symmetric SDF Snell displacement (75% less CPU work)
 * - Vector CSS Fresnel rim (eliminates 220x220 rim Canvas & extra feImage/feComposite)
 * - Tiered pipeline: fast single-pass Snell refraction (subtle/standard) + 3-channel RGB prism dispersion (strong)
 * - Lazy overlay filter generation + LRU cache + graceful non-Chromium fallback
 */
const SVG_NS = 'http://www.w3.org/2000/svg';
const XLINK_NS = 'http://www.w3.org/1999/xlink';

const LENS_SELECTORS = '.lg-sidebar,.lg-topbar-cluster,.lg-search-capsule,.lg-dock';
const OVERLAY_SELECTORS = '.lg-popover,.lg-spotlight,.lg-control-center,.lg-drawer,.lg-toast,.lg-status-card';

const STRENGTH_MULT = { subtle: 0.65, standard: 1.0, strong: 1.35 };
const PREBLUR_TABLE = {
  clear: { lens: 1.5, overlay: 7.5 },
  standard: { lens: 2.4, overlay: 11.5 },
  tinted: { lens: 4.5, overlay: 16.0 }
};
const SCALE_TABLE = {
  clear: { lens: 28, overlay: 26 },
  standard: { lens: 24, overlay: 22 },
  tinted: { lens: 16, overlay: 16 }
};
const IOR_TABLE = { clear: 1.56, standard: 1.50, tinted: 1.42 };
const SAT_TABLE = { clear: 1.55, standard: 1.42, tinted: 1.25 };

export function computeSnellDeflection(distFromEdge, bezelPx, ior) {
  const maxAngle = 0.92;
  const maxDefl = Math.tan(Math.asin(maxAngle) - Math.asin(maxAngle / ior)) || 0.35;
  const t = Math.min(1, Math.max(0, distFromEdge / Math.max(1, bezelPx)));
  const om = 1 - t;
  const profile = om * om * (1.35 - 0.35 * om);
  const sinT1 = Math.min(maxAngle, profile * maxAngle);
  const t1 = Math.asin(sinT1);
  const t2 = Math.asin(sinT1 / ior);
  return Math.tan(t1 - t2) / maxDefl;
}

export function createLiquidGlassOptics(getConfig) {
  let svgRoot = null;
  let defsEl = null;
  let resizeObs = null;
  let filterSeq = 0;
  let rafPending = false;
  let supportedCache = null;

  const trackedSet = new Set();
  const pendingSet = new Set();
  const elemMeta = new WeakMap();
  const dispCache = new Map();
  const filterCache = new Map();

  function supportsSvgBackdropFilter() {
    if (supportedCache !== null) return supportedCache;
    try {
      const cssOk = typeof CSS !== 'undefined' && CSS.supports?.('backdrop-filter', 'url(#sp-lg-test)');
      const isChromium = /Chrome|Chromium|Edg|OPR|Brave|Vivaldi/i.test(navigator.userAgent || '') || typeof window.chrome !== 'undefined';
      supportedCache = Boolean(cssOk && isChromium);
    } catch (_) {
      supportedCache = false;
    }
    return supportedCache;
  }

  function svgEl(tag, attrs = {}) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'href') {
        node.setAttribute('href', v);
        node.setAttributeNS(XLINK_NS, 'xlink:href', v);
      } else {
        node.setAttribute(k, String(v));
      }
    }
    return node;
  }

  function ensureSvgHost() {
    if (svgRoot && document.body?.contains(svgRoot)) return true;
    const existing = document.getElementById('sp-lg-optics-svg');
    if (existing) {
      svgRoot = existing;
      defsEl = existing.querySelector('defs');
      return Boolean(defsEl);
    }
    svgRoot = svgEl('svg', { id: 'sp-lg-optics-svg', 'aria-hidden': 'true' });
    svgRoot.style.cssText = 'position:fixed;width:0;height:0;pointer-events:none;overflow:hidden;';
    defsEl = svgEl('defs');
    svgRoot.appendChild(defsEl);
    document.body.appendChild(svgRoot);
    return true;
  }

  function quantizeDim(v) {
    if (v <= 80) return Math.max(16, Math.round(v / 4) * 4);
    if (v <= 320) return Math.round(v / 8) * 8;
    return Math.round(v / 16) * 16;
  }

  function computeQuarterSdfDispUrl(w, h, radius, preset, glassStyle, strength) {
    const halfW = w * 0.5;
    const halfH = h * 0.5;
    const r = Math.min(Math.max(0, radius), halfW, halfH);
    const bx = Math.max(0, halfW - r);
    const by = Math.max(0, halfH - r);

    const targetBezel = preset === 'overlay'
      ? Math.min(26, Math.max(12, Math.min(w, h) * 0.16))
      : Math.min(26, Math.max(11, Math.min(w, h) * 0.40));
    const bezelCap = Math.min(r > 6 ? r * 0.94 : 14, halfW * 0.88, halfH * 0.88);
    const bezelPx = Math.max(4, Math.min(targetBezel, bezelCap));

    const ior = IOR_TABLE[glassStyle] || 1.50;
    const mult = STRENGTH_MULT[strength] || 1.0;
    const centerDome = (preset === 'lens' ? 0.03 : 0.014) * Math.min(1.2, mult);

    const scaleFactor = Math.min(1, 160 / Math.max(w, h));
    const dw = Math.max(32, Math.min(160, Math.round(w * scaleFactor)));
    const dh = Math.max(32, Math.min(160, Math.round(h * scaleFactor)));

    const canvas = document.createElement('canvas');
    canvas.width = dw;
    canvas.height = dh;
    const ctx = canvas.getContext('2d');
    const img = ctx.createImageData(dw, dh);
    const data = img.data;

    // Quarter-quadrant symmetric evaluation: compute only top-left quadrant & mirror 4x!
    const halfCols = Math.ceil(dw / 2);
    const halfRows = Math.ceil(dh / 2);

    const writePixel = (px, py, dx, dy) => {
      const idx = (py * dw + px) * 4;
      data[idx] = Math.max(0, Math.min(255, Math.round(128 + dx * 127)));
      data[idx + 1] = Math.max(0, Math.min(255, Math.round(128 + dy * 127)));
      data[idx + 2] = 128;
      data[idx + 3] = 255;
    };

    for (let py = 0; py < halfRows; py++) {
      const y = ((py + 0.5) / dh) * h - halfH; // <= 0
      const nyNorm = halfH > 0 ? y / halfH : 0;
      const my = dh - 1 - py;
      for (let px = 0; px < halfCols; px++) {
        const x = ((px + 0.5) / dw) * w - halfW; // <= 0
        const nxNorm = halfW > 0 ? x / halfW : 0;
        const mx = dw - 1 - px;

        const qx = Math.abs(x) - bx;
        const qy = Math.abs(y) - by;
        const ox = Math.max(qx, 0);
        const oy = Math.max(qy, 0);
        const outLen = Math.hypot(ox, oy);
        const sd = outLen + Math.min(Math.max(qx, qy), 0) - r;
        const distFromEdge = Math.max(0, -sd);

        let dx = 0;
        let dy = 0;
        if (distFromEdge < bezelPx) {
          let nx = 0;
          let ny = 0;
          if (outLen > 1e-5) {
            nx = -(ox / outLen);
            ny = -(oy / outLen);
          } else if (qx > qy) {
            nx = -1;
          } else {
            ny = -1;
          }
          const mag = computeSnellDeflection(distFromEdge, bezelPx, ior);
          const dome = (1 - mag) * centerDome;
          dx = -nx * mag - nxNorm * dome;
          dy = -ny * mag - nyNorm * dome;
        } else {
          dx = -nxNorm * centerDome;
          dy = -nyNorm * centerDome;
        }

        writePixel(px, py, dx, dy);
        if (mx !== px) writePixel(mx, py, -dx, dy);
        if (my !== py) writePixel(px, my, dx, -dy);
        if (mx !== px && my !== py) writePixel(mx, my, -dx, -dy);
      }
    }

    ctx.putImageData(img, 0, 0);
    return canvas.toDataURL('image/png');
  }

  function getDispUrl(qW, qH, qR, preset, glassStyle, strength) {
    const key = `${qW}x${qH}:r${qR}:${preset}:${glassStyle}:${strength}`;
    if (dispCache.has(key)) {
      const val = dispCache.get(key);
      dispCache.delete(key);
      dispCache.set(key, val);
      return val;
    }
    const url = computeQuarterSdfDispUrl(qW, qH, qR, preset, glassStyle, strength);
    if (dispCache.size >= 24) dispCache.delete(dispCache.keys().next().value);
    dispCache.set(key, url);
    return url;
  }

  function getOrCreateFilter(exactW, exactH, qR, preset, glassStyle, strength) {
    const exactKey = `${exactW}x${exactH}:r${qR}:${preset}:${glassStyle}:${strength}`;
    if (filterCache.has(exactKey)) {
      const entry = filterCache.get(exactKey);
      filterCache.delete(exactKey);
      filterCache.set(exactKey, entry);
      return entry.id;
    }

    ensureSvgHost();
    const qW = quantizeDim(exactW);
    const qH = quantizeDim(exactH);
    const dispUrl = getDispUrl(qW, qH, qR, preset, glassStyle, strength);

    const mult = STRENGTH_MULT[strength] || 1.0;
    const rawScale = (SCALE_TABLE[glassStyle]?.[preset] || 22) * mult;
    const baseScale = Math.min(rawScale, Math.max(4, Math.min(exactW, exactH) * 0.44));
    const blurStd = PREBLUR_TABLE[glassStyle]?.[preset] ?? 2.4;
    const satVal = SAT_TABLE[glassStyle] ?? 1.42;

    const id = `sp-lg-f-${++filterSeq}`;
    const filterNode = svgEl('filter', {
      id,
      x: '0%',
      y: '0%',
      width: '100%',
      height: '100%',
      filterUnits: 'objectBoundingBox',
      primitiveUnits: 'userSpaceOnUse',
      'color-interpolation-filters': 'sRGB'
    });

    const srcName = blurStd > 0.05 ? 'bgSrc' : 'SourceGraphic';
    if (blurStd > 0.05) {
      filterNode.appendChild(svgEl('feGaussianBlur', {
        in: 'SourceGraphic',
        stdDeviation: blurStd.toFixed(2),
        edgeMode: 'duplicate',
        result: 'bgSrc'
      }));
    }

    filterNode.appendChild(svgEl('feImage', {
      href: dispUrl,
      x: 0,
      y: 0,
      width: exactW,
      height: exactH,
      preserveAspectRatio: 'none',
      result: 'dispMap'
    }));

    if (strength === 'strong') {
      // Full 3-channel RGB prism chromatic dispersion
      const disp = 0.095;
      const channels = [
        { k: 'r', scale: (baseScale * (1 - disp)).toFixed(2), mat: '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0' },
        { k: 'g', scale: baseScale.toFixed(2), mat: '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0' },
        { k: 'b', scale: (baseScale * (1 + disp)).toFixed(2), mat: '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0' }
      ];
      channels.forEach(({ k, scale, mat }) => {
        filterNode.appendChild(svgEl('feDisplacementMap', {
          in: srcName, in2: 'dispMap', scale, xChannelSelector: 'R', yChannelSelector: 'G', result: `d_${k}`
        }));
        filterNode.appendChild(svgEl('feColorMatrix', {
          in: `d_${k}`, type: 'matrix', values: mat, result: `c_${k}`
        }));
      });
      filterNode.appendChild(svgEl('feBlend', { in: 'c_r', in2: 'c_g', mode: 'screen', result: 'rg' }));
      filterNode.appendChild(svgEl('feBlend', { in: 'rg', in2: 'c_b', mode: 'screen', result: 'refracted' }));
    } else {
      // High-efficiency single-pass physical Snell refraction (4 primitives total)
      filterNode.appendChild(svgEl('feDisplacementMap', {
        in: srcName,
        in2: 'dispMap',
        scale: baseScale.toFixed(2),
        xChannelSelector: 'R',
        yChannelSelector: 'G',
        result: 'refracted'
      }));
    }

    filterNode.appendChild(svgEl('feColorMatrix', {
      in: 'refracted',
      type: 'saturate',
      values: satVal.toFixed(2),
      result: 'final'
    }));

    defsEl.appendChild(filterNode);
    if (filterCache.size >= 24) {
      const oldestKey = filterCache.keys().next().value;
      const oldest = filterCache.get(oldestKey);
      filterCache.delete(oldestKey);
      oldest?.node?.remove();
    }
    filterCache.set(exactKey, { id, node: filterNode });
    return id;
  }

  function buildFilterUrl(filterId) {
    if (document.querySelector('base[href]')) {
      const docBase = window.location.href.split('#')[0].replace(/["\\]/g, '\\$&');
      return `url("${docBase}#${filterId}")`;
    }
    return `url("#${filterId}")`;
  }

  function applyToElement(node) {
    if (!supportsSvgBackdropFilter() || !node || !node.isConnected) return;
    const meta = elemMeta.get(node);
    if (!meta) return;
    if (meta.preset === 'overlay' && !node.classList.contains('is-open') && !node.classList.contains('lg-status-card')) {
      return;
    }
    const cs = getComputedStyle(node);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;

    const rect = node.getBoundingClientRect();
    const exactW = Math.round(node.offsetWidth || rect.width);
    const exactH = Math.round(node.offsetHeight || rect.height);
    if (exactW < 12 || exactH < 12) return;

    const rad = Math.min(parseFloat(cs.borderTopLeftRadius) || 18, exactW * 0.5, exactH * 0.5);
    const qR = Math.round(rad / 2) * 2;
    const { glassStyle, strength } = getConfig();
    const key = `${exactW}x${exactH}:r${qR}:${meta.preset}:${glassStyle}:${strength}`;
    if (meta.lastKey === key && node.style.getPropertyValue('--lg-refract-filter')) return;

    const filterId = getOrCreateFilter(exactW, exactH, qR, meta.preset, glassStyle, strength);
    node.style.setProperty('--lg-refract-filter', buildFilterUrl(filterId));
    node.setAttribute('data-lg-refract', meta.preset);
    meta.lastKey = key;
    meta.filterId = filterId;
  }

  function scheduleFlush() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      const batch = Array.from(pendingSet);
      pendingSet.clear();
      batch.forEach(applyToElement);
    });
  }

  function register(node, preset) {
    if (!node || node.nodeType !== 1 || elemMeta.has(node)) return;
    elemMeta.set(node, { preset, lastKey: '', filterId: '' });
    trackedSet.add(node);
    resizeObs?.observe(node);
    if (preset === 'lens') {
      pendingSet.add(node);
      scheduleFlush();
    }
  }

  function scan(root = document.body) {
    if (!supportsSvgBackdropFilter() || !root) return;
    root.querySelectorAll?.(LENS_SELECTORS).forEach((n) => register(n, 'lens'));
    root.querySelectorAll?.(OVERLAY_SELECTORS).forEach((n) => register(n, 'overlay'));
  }

  function refresh(node) {
    if (!supportsSvgBackdropFilter() || !node) return;
    const preset = node.matches?.(OVERLAY_SELECTORS) ? 'overlay' : node.matches?.(LENS_SELECTORS) ? 'lens' : null;
    if (!preset) return;
    if (!elemMeta.has(node)) register(node, preset);
    const meta = elemMeta.get(node);
    if (meta) meta.lastKey = '';
    applyToElement(node);
  }

  function onConfigChange() {
    if (!supportsSvgBackdropFilter()) return;
    filterCache.forEach((entry) => entry?.node?.remove());
    filterCache.clear();
    trackedSet.forEach((node) => {
      if (!node.isConnected) { trackedSet.delete(node); return; }
      const meta = elemMeta.get(node);
      if (meta) meta.lastKey = '';
      pendingSet.add(node);
    });
    scheduleFlush();
  }

  function init() {
    if (!supportsSvgBackdropFilter()) return;
    ensureSvgHost();
    if (!resizeObs && typeof ResizeObserver === 'function') {
      resizeObs = new ResizeObserver((entries) => {
        entries.forEach((e) => pendingSet.add(e.target));
        scheduleFlush();
      });
    }
    scan(document.body);
  }

  return { init, scan, refresh, onConfigChange, supportsSvgBackdropFilter };
}
