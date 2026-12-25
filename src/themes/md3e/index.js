import tokensCss from './styles/tokens.css';
import coreCss from './styles/core.css';
import indexCss from './styles/index.css';
import forumCss from './styles/forum.css';
import readCss from './styles/read.css';
import subpagesCss from './styles/subpages.css';

import { onDocumentElementReady, injectStyle, ensureStylesLast, watchSystemColorScheme } from '../../shared/dom.js';
import { detectRoute } from '../../shared/route.js';
import { store, applyThemeAttrs, installMd3eRipple } from './state.js';
import { mountMd3eShell } from './shell.js';

const STYLE_IDS = ['sp-md3e-tokens', 'sp-md3e-core', 'sp-md3e-route'];

watchSystemColorScheme(() => {
  if (store.get('colorMode') === 'auto') applyThemeAttrs();
});

onDocumentElementReady((html) => {
  html.classList.add('sp-md3e-loading');
  applyThemeAttrs();
  injectStyle('sp-md3e-tokens', tokensCss);
});

function injectRouteCss(route) {
  injectStyle('sp-md3e-core', coreCss);
  if (route.group === 'index') injectStyle('sp-md3e-route', indexCss);
  else if (route.group === 'forum' || route.type === 'search_results') injectStyle('sp-md3e-route', forumCss);
  else if (route.group === 'read') injectStyle('sp-md3e-route', readCss);
  else injectStyle('sp-md3e-route', subpagesCss);
  ensureStylesLast(STYLE_IDS);
}

function bootstrap() {
  const route = detectRoute();
  injectRouteCss(route);
  applyThemeAttrs();
  installMd3eRipple(document);
  mountMd3eShell(route);
  ensureStylesLast(STYLE_IDS);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}

window.addEventListener('load', () => ensureStylesLast(STYLE_IDS), { once: true });
window.addEventListener('pageshow', () => {
  applyThemeAttrs();
  ensureStylesLast(STYLE_IDS);
});
