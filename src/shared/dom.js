export const qs = (sel, root = document) => (root ? root.querySelector(sel) : null);
export const qsa = (sel, root = document) => (root ? Array.from(root.querySelectorAll(sel)) : []);

export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'className') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k === 'html') node.innerHTML = v;
    else if (k === 'dataset' && typeof v === 'object') Object.assign(node.dataset, v);
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
    else if (v === true) node.setAttribute(k, '');
    else node.setAttribute(k, String(v));
  }
  const list = Array.isArray(children) ? children : [children];
  for (const ch of list) {
    if (ch == null || ch === false) continue;
    node.appendChild(typeof ch === 'string' ? document.createTextNode(ch) : ch);
  }
  return node;
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function htmlToLines(node) {
  if (!node) return [];
  const raw = (node.innerHTML || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|tr|h[1-6])>/gi, '\n')
    .replace(/<[^>]+>/g, '');
  const tmp = typeof document !== 'undefined' ? document.createElement('textarea') : null;
  const decoded = tmp ? ((tmp.innerHTML = raw), tmp.value) : raw;
  return decoded
    .split('\n')
    .map((line) => line.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}

export function parseFidFromHref(href) {
  const m = String(href || '').match(/fid[-=](\d+)/i);
  return m ? m[1] : '';
}

export function parseTidFromHref(href) {
  const m = String(href || '').match(/tid[-=](\d+)/i);
  return m ? m[1] : '';
}

export function isAdElement(node) {
  if (!node || node.nodeType !== 1) return false;
  const text = (node.textContent || '').trim();
  const hasRealReadLink = !!node.querySelector('a[href*="read.php"], a[href*="thread.php"], a[href*="thread_new.php"]');
  if (hasRealReadLink) {
    const firstImg = node.querySelector('img[src*="ad/"], img[src*="/ads/"], img[src*="banner"]');
    if (firstImg && text.length < 4) return true;
    return false;
  }
  if (node.querySelector('iframe[src*="ad"], ins.adsbygoogle')) return true;
  if (node.querySelector('a[href*="goto="], a[href*="click."], a[target="_blank"] > img') && text.length === 0) {
    const imgs = node.querySelectorAll('img');
    if (imgs.length > 0 && !node.querySelector('a[href*="u.php"], a[href*="post.php"]')) return true;
  }
  if (/赞助商|推广链接|广告招租|点击进入广告/.test(text) && text.length < 80) return true;
  return false;
}

export function onDocumentElementReady(cb) {
  if (document.documentElement) {
    cb(document.documentElement);
    return;
  }
  const obs = new MutationObserver(() => {
    if (document.documentElement) {
      obs.disconnect();
      cb(document.documentElement);
    }
  });
  obs.observe(document, { childList: true });
}

export function injectStyle(id, cssText) {
  if (!cssText || typeof document === 'undefined') return null;
  const parent = document.head || document.documentElement;
  if (!parent) return null;
  let style = document.getElementById(id);
  if (!style) {
    style = document.createElement('style');
    style.id = id;
    parent.appendChild(style);
  }
  if (style.textContent !== cssText) {
    style.textContent = cssText;
  }
  return style;
}

export function ensureStylesLast(ids = []) {
  const head = document.head || document.documentElement;
  if (!head) return;
  for (const id of ids) {
    const node = document.getElementById(id);
    if (node && node.parentNode === head && head.lastElementChild !== node) {
      head.appendChild(node);
    }
  }
}

export function prefersReducedMotion() {
  try {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  } catch (_) {
    return false;
  }
}

export function resolveColorMode(colorMode) {
  if (colorMode === 'dark' || colorMode === 'light') return colorMode;
  try {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch (_) {
    return 'light';
  }
}

export function watchSystemColorScheme(cb) {
  try {
    const mql = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
    if (mql && typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', cb);
    }
  } catch (_) {
    /* ignore */
  }
}

export function isEditableTarget(target) {
  if (!target || target.nodeType !== 1) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

export function triggerNativePeacemaker() {
  const nativeBtn = qs('#peacemakerconfig');
  if (nativeBtn) {
    nativeBtn.click();
    return true;
  }
  return false;
}

export function isHtmlDocument(doc = document) {
  if (!doc) return false;
  const ct = String(doc.contentType || '');
  return !ct || /html/i.test(ct);
}

export async function copyText(text) {
  const value = String(text ?? '');
  if (!value) return false;
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch (_) {
    /* fallback to execCommand */
  }
  try {
    if (typeof document !== 'undefined' && document.body) {
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return Boolean(ok);
    }
  } catch (_) {
    /* ignore */
  }
  return false;
}

export function scrollToHashFloor(doc = document, loc = typeof location !== 'undefined' ? location : null) {
  const rawHash = String(loc?.hash || '').replace(/^#/, '').trim();
  if (!rawHash || !doc) return false;
  let key = rawHash;
  try { key = decodeURIComponent(rawHash); } catch (_) { /* ignore */ }
  let target = doc.getElementById?.(`sp-floor-${key}`) || doc.getElementById?.(key) || null;
  if (!target && key === 'a') {
    const floors = doc.querySelectorAll?.('[id^="sp-floor-"]') || [];
    if (floors.length) target = floors[floors.length - 1];
  }
  if (target && typeof target.scrollIntoView === 'function') {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return true;
  }
  return false;
}
