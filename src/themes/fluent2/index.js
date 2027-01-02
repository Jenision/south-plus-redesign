import tokensCss from './styles/tokens.css';
import coreCss from './styles/core.css';
import pagesCss from './styles/pages.css';

import { onDocumentElementReady, injectStyle, ensureStylesLast, watchSystemColorScheme, isHtmlDocument } from '../../shared/dom.js';
import { detectRoute } from '../../shared/route.js';
import { store, applyThemeAttrs, installFluentReveal } from './state.js';
import { mountFluent2Shell } from './shell.js';

const STYLE_IDS = ['sp-fl2-tokens', 'sp-fl2-core', 'sp-fl2-pages'];

if (isHtmlDocument(document)) {
  watchSystemColorScheme(() => {
    if (store.get('colorMode') === 'auto') applyThemeAttrs();
  });

  onDocumentElementReady((html) => {
    html.classList.add('fl2-loading');
    applyThemeAttrs();
    injectStyle('sp-fl2-tokens', tokensCss);
  });

  const bootstrap = () => {
    try {
      const route = detectRoute();
      injectStyle('sp-fl2-core', coreCss);
      injectStyle('sp-fl2-pages', pagesCss);
      applyThemeAttrs();
      installFluentReveal(document);
      mountFluent2Shell(route);
      ensureStylesLast(STYLE_IDS);
    } catch (err) {
      document.documentElement?.classList.remove('fl2-loading');
      console.error('[South Plus Fluent 2] bootstrap failed:', err);
    }
  };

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
}
