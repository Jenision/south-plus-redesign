import { createStore, createCacheBox } from '../../shared/store.js';
import { el, resolveColorMode, prefersReducedMotion } from '../../shared/dom.js';
import { renderIcon24 } from '../../shared/icons.js';

export const FL2_ACCENTS = [
  { id: 'blue', name: '蔚蓝', swatch: '#0F6CBD' },
  { id: 'teal', name: '青碧', swatch: '#038387' },
  { id: 'purple', name: '紫晶', swatch: '#7719AA' },
  { id: 'crimson', name: '绯红', swatch: '#C4314B' },
  { id: 'green', name: '森绿', swatch: '#107C10' }
];

export const FL2_DEFAULTS = {
  colorMode: 'auto',
  accent: 'blue',
  navExpanded: true,
  density: 'comfortable',
  wallAspect: 'cover',
  fontSize: 'medium',
  wideMode: false,
  collapseNoticeByDefault: true,
  collapsePinnedByDefault: true
};

export const CORE_BOARDS = [
  { name: '茶馆', href: 'thread.php?fid-9.html', icon: 'forum' },
  { name: '询问&求物', href: 'thread.php?fid-48.html', icon: 'search' },
  { name: 'ACG交流', href: 'thread.php?fid-178.html', icon: 'bolt' },
  { name: '免空资源区', href: 'thread.php?fid-170.html', icon: 'grid' },
  { name: 'GALGAME汉化区', href: 'thread.php?fid-131.html', icon: 'star' },
  { name: 'AI交流 (beta)', href: 'thread.php?fid-221.html', icon: 'sparkles' }
];

export const store = createStore('sp_fl2_prefs_v2', FL2_DEFAULTS, ['sp_fl2_prefs_v1', 'sp_fluent2_prefs_v1']);
export const forumTreeCache = createCacheBox('sp_shared_forum_tree_v1');
export const userProfileCache = createCacheBox('sp_shared_user_profile_v1');

export const icon = (name, cls = 'fl-icon') => renderIcon24(name, cls);

export function toneTile(iconName, tone = 'azure', extraCls = '') {
  return el('span', {
    className: `fl-tone-tile fl-tone-${tone} ${extraCls}`.trim(),
    html: icon(iconName, 'fl-icon-sm')
  });
}

export function formatMetric(val) {
  const n = Number(String(val || '').replace(/,/g, ''));
  return Number.isFinite(n) && val !== '' ? n.toLocaleString('en-US') : String(val || '—');
}

export function formatSp(sp) {
  const s = String(sp || '').trim();
  if (!s) return '';
  return /[a-z]/i.test(s) ? s : `${s} SP`;
}

export function brandLogoSvg() {
  return `<svg class="fl-brand-svg" viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
    <defs>
      <linearGradient id="fl2BrandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:var(--fl-logo-1)"/>
        <stop offset="52%" style="stop-color:var(--fl-logo-2)"/>
        <stop offset="100%" style="stop-color:var(--fl-logo-3)"/>
      </linearGradient>
      <linearGradient id="fl2BrandGloss" x1="0%" y1="0%" x2="80%" y2="100%">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58"/>
        <stop offset="55%" stop-color="#FFFFFF" stop-opacity="0.10"/>
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.02"/>
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="28" height="28" rx="7.5" fill="url(#fl2BrandGrad)"/>
    <rect x="2.5" y="2.5" width="27" height="27" rx="7" fill="none" stroke="url(#fl2BrandGloss)" stroke-width="1"/>
    <rect x="7" y="7" width="7.5" height="7.5" rx="2.2" fill="#FFFFFF" opacity="0.96"/>
    <rect x="17.5" y="7" width="7.5" height="7.5" rx="2.2" fill="#FFFFFF" opacity="0.72"/>
    <rect x="7" y="17.5" width="7.5" height="7.5" rx="2.2" fill="#FFFFFF" opacity="0.72"/>
    <path d="M21.25 18.2V24.3M18.2 21.25H24.3" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`;
}

export function applyThemeAttrs() {
  const html = document.documentElement;
  if (!html) return;
  const mode = resolveColorMode(store.get('colorMode'));
  html.setAttribute('data-fl-theme', mode);
  html.setAttribute('data-fl-accent', store.get('accent') || 'blue');
  html.setAttribute('data-fl-density', store.get('density') || 'comfortable');
  html.setAttribute('data-fl-font', store.get('fontSize') || 'medium');
  html.setAttribute('data-fl-wide', store.get('wideMode') ? 'true' : 'false');
}

export function installFluentReveal(root = document) {
  if (!root || root.__spFl2RevealBound) return;
  root.__spFl2RevealBound = true;
  root.addEventListener('pointermove', (e) => {
    if (prefersReducedMotion()) return;
    const card = e.target?.closest?.('.fl-reveal');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--fl-rx', `${Math.round(e.clientX - r.left)}px`);
    card.style.setProperty('--fl-ry', `${Math.round(e.clientY - r.top)}px`);
  }, { passive: true });
}

export function attachPivotInk(pivotEl) {
  const ink = pivotEl.querySelector('.fl-pivot-ink');
  const sync = () => {
    const active = pivotEl.querySelector('.fl-pivot-tab.is-active');
    if (!ink || !active) return;
    ink.style.width = `${active.offsetWidth}px`;
    ink.style.transform = `translateX(${active.offsetLeft}px)`;
  };
  requestAnimationFrame(sync);
  if (typeof ResizeObserver === 'function') {
    const ro = new ResizeObserver(() => requestAnimationFrame(sync));
    ro.observe(pivotEl);
  }
  return sync;
}
