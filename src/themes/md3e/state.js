import { createStore, createCacheBox } from '../../shared/store.js';
import { resolveColorMode, prefersReducedMotion } from '../../shared/dom.js';
import { renderIcon24 } from '../../shared/icons.js';

export const MD3E_PALETTES = [
  { id: 'sakura', name: '樱粉', swatch: '#B33B5F' },
  { id: 'violet', name: '电光紫', swatch: '#6750A4' },
  { id: 'ocean', name: '钴蓝', swatch: '#1F5FAD' },
  { id: 'matcha', name: '青柠茶绿', swatch: '#3B6939' },
  { id: 'amber', name: '落日琥珀', swatch: '#8C5000' }
];

export const MD3E_DEFAULTS = {
  colorMode: 'auto',
  palette: 'sakura',
  railExpanded: false,
  cleanAds: true,
  density: 'comfortable',
  wallAspect: 'cover',
  fontSize: 'medium',
  wideMode: false,
  collapseNoticeByDefault: true,
  collapsePinnedByDefault: true
};

export const store = createStore('sp_md3e_prefs_v2', MD3E_DEFAULTS, ['sp_md3e_prefs_v1']);
export const forumTreeCache = createCacheBox('sp_shared_forum_tree_v1');
export const userProfileCache = createCacheBox('sp_shared_user_profile_v1');

export const icon = (name, cls = 'm3-icon') => renderIcon24(name, cls);

export function applyThemeAttrs() {
  const html = document.documentElement;
  if (!html) return;
  const mode = resolveColorMode(store.get('colorMode'));
  html.setAttribute('data-sp-theme', mode);
  html.setAttribute('data-sp-palette', store.get('palette') || 'sakura');
  html.setAttribute('data-sp-density', store.get('density') || 'comfortable');
  html.setAttribute('data-sp-font', store.get('fontSize') || 'medium');
  html.setAttribute('data-sp-wide', store.get('wideMode') ? 'true' : 'false');
}

export function installMd3eRipple(root = document) {
  if (!root || root.__spMd3eRippleBound) return;
  root.__spMd3eRippleBound = true;
  root.addEventListener('pointerdown', (e) => {
    if (prefersReducedMotion()) return;
    const target = e.target?.closest?.('.m3-btn, .m3-icon-btn, .m3-chip, .m3-seg-btn, .m3-rail-item, .m3-fab');
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const wave = document.createElement('span');
    wave.className = 'm3-ripple';
    wave.style.width = `${size}px`;
    wave.style.height = `${size}px`;
    wave.style.left = `${e.clientX - rect.left - size / 2}px`;
    wave.style.top = `${e.clientY - rect.top - size / 2}px`;
    target.appendChild(wave);
    setTimeout(() => wave.remove(), 480);
  }, { passive: true });
}
