import { createStore, createCacheBox } from '../../shared/store.js';
import { resolveColorMode, prefersReducedMotion } from '../../shared/dom.js';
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
  cleanAds: true,
  density: 'comfortable',
  wallAspect: 'cover',
  fontSize: 'medium',
  wideMode: false,
  collapseNoticeByDefault: true,
  collapsePinnedByDefault: true
};

export const store = createStore('sp_fl2_prefs_v2', FL2_DEFAULTS, ['sp_fl2_prefs_v1', 'sp_fluent2_prefs_v1']);
export const forumTreeCache = createCacheBox('sp_shared_forum_tree_v1');
export const userProfileCache = createCacheBox('sp_shared_user_profile_v1');

export const icon = (name, cls = 'fl-icon') => renderIcon24(name, cls);

export function brandLogoSvg() {
  return `<svg class="fl-brand-svg" viewBox="0 0 28 28" width="26" height="26" aria-hidden="true">
    <defs><linearGradient id="fl2BrandGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="var(--fl-logo-1)"/><stop offset="55%" stop-color="var(--fl-logo-2)"/><stop offset="100%" stop-color="var(--fl-logo-3)"/></linearGradient></defs>
    <rect x="2" y="2" width="11" height="11" rx="3.2" fill="url(#fl2BrandGrad)"/>
    <rect x="15" y="2" width="11" height="11" rx="3.2" fill="url(#fl2BrandGrad)" opacity="0.78"/>
    <rect x="2" y="15" width="11" height="11" rx="3.2" fill="url(#fl2BrandGrad)" opacity="0.62"/>
    <rect x="15" y="15" width="11" height="11" rx="5.5" fill="var(--fl-accent)"/>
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
  return sync;
}
