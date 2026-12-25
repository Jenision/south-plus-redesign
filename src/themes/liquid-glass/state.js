import { createStore, createCacheBox } from '../../shared/store.js';
import { resolveColorMode } from '../../shared/dom.js';
import { renderIcon24 } from '../../shared/icons.js';
import { createLiquidGlassOptics } from './optics.js';

export const LG_ACCENTS = [
  { id: 'clear', name: '清澈', swatch: '#007AFF' },
  { id: 'sapphire', name: '深蓝', swatch: '#2E5BFF' },
  { id: 'rose', name: '樱雾', swatch: '#FF2D55' },
  { id: 'emerald', name: '翡翠', swatch: '#10B981' },
  { id: 'amber', name: '暖金', swatch: '#F59E0B' }
];

export const LG_DEFAULTS = {
  colorMode: 'auto',
  accent: 'clear',
  glassStyle: 'standard',
  refractionStrength: 'standard',
  sidebarOpen: true,
  cleanAds: true,
  density: 'comfortable',
  wallAspect: 'cover',
  fontSize: 'medium',
  wideMode: false,
  collapseNoticeByDefault: true,
  collapsePinnedByDefault: true
};

export const store = createStore('sp_lg_prefs_v2', LG_DEFAULTS, ['sp_lg_prefs_v1']);
export const forumTreeCache = createCacheBox('sp_shared_forum_tree_v1');
export const userProfileCache = createCacheBox('sp_shared_user_profile_v1');

export const icon = (name, cls = 'lg-icon') => renderIcon24(name, cls);

export const BRAND_LOGO_SVG = `<svg class="lg-brand-svg" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="sp-lg-prism-bg" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="var(--lg-accent)"/>
      <stop offset="100%" stop-color="#64D2FF"/>
    </linearGradient>
    <linearGradient id="sp-lg-prism-sheen" x1="4" y1="3" x2="26" y2="24" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="rgba(255,255,255,0.68)"/>
      <stop offset="55%" stop-color="rgba(255,255,255,0.12)"/>
      <stop offset="100%" stop-color="rgba(255,255,255,0.02)"/>
    </linearGradient>
  </defs>
  <rect x="2" y="2" width="28" height="28" rx="9" fill="url(#sp-lg-prism-bg)"/>
  <rect x="2.5" y="2.5" width="27" height="27" rx="8.5" stroke="rgba(255,255,255,0.60)" stroke-width="1"/>
  <path d="M3 10C3 5.5 5.5 3 10 3H22C26.5 3 29 5.5 29 10V13.5C22.5 16.2 10.5 16.2 3 13.5V10Z" fill="url(#sp-lg-prism-sheen)"/>
  <path d="M16 7.5L17.9 12.6L23 14.5L17.9 16.4L16 21.5L14.1 16.4L9 14.5L14.1 12.6L16 7.5Z" fill="#FFFFFF"/>
  <circle cx="23.2" cy="23.2" r="4.3" fill="rgba(255,255,255,0.94)"/>
  <path d="M23.2 21.2V25.2M21.2 23.2H25.2" stroke="var(--lg-accent)" stroke-width="1.8" stroke-linecap="round"/>
</svg>`;

export const DEFAULT_QUICK_BOARDS = [
  { name: '一般漫画', href: 'thread.php?fid-49.html' },
  { name: '询问&求物', href: 'thread.php?fid-48.html' },
  { name: '茶馆', href: 'thread.php?fid-9.html' },
  { name: '免空资源区', href: 'thread.php?fid-170.html' }
];

export const optics = createLiquidGlassOptics(() => ({
  theme: resolveColorMode(store.get('colorMode')),
  glassStyle: store.get('glassStyle') || 'standard',
  strength: store.get('refractionStrength') || 'standard'
}));

export function applyThemeAttrs() {
  const html = document.documentElement;
  if (!html) return;
  const mode = resolveColorMode(store.get('colorMode'));
  html.setAttribute('data-lg-theme', mode);
  html.setAttribute('data-lg-accent', store.get('accent') || 'clear');
  html.setAttribute('data-lg-glass', store.get('glassStyle') || 'standard');
  html.setAttribute('data-lg-density', store.get('density') || 'comfortable');
  html.setAttribute('data-lg-font', store.get('fontSize') || 'medium');
  html.setAttribute('data-lg-wide', store.get('wideMode') ? 'true' : 'false');
}
