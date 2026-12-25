import tokensCss from './styles/tokens.css';
import coreCss from './styles/core.css';
import pagesCss from './styles/pages.css';

import { onDocumentElementReady, injectStyle, ensureStylesLast, watchSystemColorScheme } from '../../shared/dom.js';
import { detectRoute } from '../../shared/route.js';
import { store, optics, applyThemeAttrs } from './state.js';
import { mountLiquidGlassShell } from './shell.js';

const STYLE_IDS = ['sp-lg-tokens', 'sp-lg-core', 'sp-lg-pages'];

watchSystemColorScheme(() => {
  if (store.get('colorMode') === 'auto') {
    applyThemeAttrs();
    optics.onConfigChange();
  }
});

onDocumentElementReady((html) => {
  html.classList.add('sp-lg-loading');
  applyThemeAttrs();
  injectStyle('sp-lg-tokens', tokensCss);
});

function bootstrap() {
  const route = detectRoute();
  injectStyle('sp-lg-core', coreCss);
  injectStyle('sp-lg-pages', pagesCss);
  applyThemeAttrs();
  mountLiquidGlassShell(route);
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
