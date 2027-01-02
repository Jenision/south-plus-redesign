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

export function isJsOrHashLink(anchor) {
  if (!anchor) return false;
  const href = (anchor.getAttribute?.('href') || '').trim();
  const onclick = (anchor.getAttribute?.('onclick') || '').trim();
  return Boolean(onclick || !href || /^#/.test(href) || /^javascript:/i.test(href));
}

export function triggerNativeActionLink(origA) {
  if (!origA) return false;
  const href = (origA.getAttribute?.('href') || '').trim();
  const onclick = (origA.getAttribute?.('onclick') || '').trim();
  if (!onclick && href && !/^#/.test(href) && !/^javascript:/i.test(href)) {
    if (typeof location !== 'undefined') location.href = href;
    return true;
  }
  // Prevent default anchor navigation so <base href> never hijacks href="#" / "###" back to homepage
  const preventNav = (ev) => ev.preventDefault();
  origA.addEventListener?.('click', preventNav, { once: true });
  try {
    origA.click?.();
  } finally {
    origA.removeEventListener?.('click', preventNav);
  }
  return true;
}

export function triggerFloorReply(floor, quickReplyForm, qreplyEl, { onNotify, onTarget } = {}) {
  const origA = floor?.replyOrigA;
  const titleInput = quickReplyForm ? qs('input[name="atc_title"]', quickReplyForm) : null;
  const beforeVal = titleInput ? titleInput.value : '';

  if (origA) {
    const href = (origA.getAttribute?.('href') || '').trim();
    const onclick = (origA.getAttribute?.('onclick') || '').trim();
    if (!onclick && href && !/^#/.test(href) && !/^javascript:/i.test(href)) {
      if (typeof location !== 'undefined') location.href = href;
      return;
    }
    triggerNativeActionLink(origA);
  }

  const onclick = origA?.getAttribute?.('onclick') || '';
  const m = onclick.match(/postreply\(\s*['"]([^'"]+)['"]/i);
  const fallbackTitle = m
    ? m[1]
    : (floor?.floorText && floor?.authorName ? `回 ${floor.floorText}(${floor.authorName}) 的帖子` : '');

  if (titleInput && titleInput.value === beforeVal && fallbackTitle) {
    titleInput.value = /^Re:/i.test(fallbackTitle) ? fallbackTitle : `Re:${fallbackTitle}`;
  }

  const activeTitle = (titleInput && titleInput.value.trim()) || fallbackTitle;
  onTarget?.(activeTitle, titleInput);

  const ta = (qreplyEl && qs('textarea', qreplyEl)) || (quickReplyForm && qs('textarea', quickReplyForm));
  if (ta) {
    (qreplyEl || ta).scrollIntoView?.({ behavior: 'smooth', block: 'center' });
    ta.focus?.();
  }
  if (floor?.authorName) {
    onNotify?.(`正在回复 ${floor.floorText || ''} (${floor.authorName})`.replace(/\s+/g, ' ').trim());
  }
}

export function findFloorAnchorByLabel(floors = [], label = '') {
  const raw = String(label || '').trim();
  if (!raw || !floors.length) return '';
  if (/^(?:楼主|GF|0楼?)$/i.test(raw)) {
    const op = floors.find((f) => f.isOP);
    return op ? op.anchorName : '';
  }
  const numM = raw.match(/(\d+)/);
  const targetNum = numM ? parseInt(numM[1], 10) : NaN;
  const exact = floors.find((f) => {
    const ft = String(f.floorText || '').trim();
    if (ft.toLowerCase() === raw.toLowerCase()) return true;
    if (!Number.isNaN(targetNum)) {
      const fm = ft.match(/(\d+)/);
      if (fm && parseInt(fm[1], 10) === targetNum) return true;
    }
    return false;
  });
  return exact ? exact.anchorName : '';
}

export function createReplyBanner(rt, floors, cls, replyIconHtml) {
  if (!rt) return null;
  const label = rt.isReplyToFloor ? `回复 ${rt.floor}${rt.author ? ` · ${rt.author}` : ''}` : rt.raw;
  const anchor = rt.isReplyToFloor ? findFloorAnchorByLabel(floors, rt.floor) : '';
  const html = `${replyIconHtml}<span>${escapeHtml(label)}</span>`;
  if (!anchor) return el('div', { className: cls, html });
  return el('button', {
    type: 'button',
    className: cls,
    title: `定位到 ${rt.floor}`,
    html,
    onClick: () => document.getElementById(`sp-floor-${anchor}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  });
}

export function createActionLink(origA, cls, contentHtml, textOnly = '') {
  if (!origA) return null;
  const body = contentHtml ? { html: contentHtml } : { text: textOnly };
  if (isJsOrHashLink(origA)) {
    return el('button', { type: 'button', className: cls, ...body, onClick: () => triggerNativeActionLink(origA) });
  }
  return el('a', { className: cls, href: origA.getAttribute('href') || '#', ...body });
}

export function createQreplyTargetBar(quickReplyForm, { barCls, btnCls, closeIconHtml }) {
  const label = el('span');
  const bar = el('div', { className: barCls }, [
    label,
    el('button', {
      type: 'button',
      className: btnCls,
      style: 'width:24px;height:24px;',
      title: '取消指定楼层回复',
      html: closeIconHtml,
      onClick: () => {
        const inp = quickReplyForm && qs('input[name="atc_title"]', quickReplyForm);
        if (inp) inp.value = '';
        bar.classList.remove('is-visible');
      }
    })
  ]);
  const update = (title) => {
    const clean = String(title || '').replace(/^Re:\s*/i, '').trim();
    if (!clean) { bar.classList.remove('is-visible'); return; }
    label.textContent = `回复目标：${clean}`;
    bar.classList.add('is-visible');
  };
  return { bar, update };
}
