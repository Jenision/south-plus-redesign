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
