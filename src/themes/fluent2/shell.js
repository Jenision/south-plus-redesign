import { el, qs, qsa, isEditableTarget, triggerNativePeacemaker, resolveColorMode } from '../../shared/dom.js';
import { extractUserContext, extractForumTree, extractBreadcrumbs } from '../../shared/parsers.js';
import { store, forumTreeCache, userProfileCache, icon, brandLogoSvg, applyThemeAttrs } from './state.js';
import { showToast, Lightbox, closeAllPopovers, createSettingsDrawer } from './overlays.js';
import {
  renderIndexPage, renderThreadListPage, renderThreadWallPage, renderReadPage, renderPostPage,
  renderUserPage, renderSettingsCenterPage, renderTasksPage, renderSearchPage, renderSearchResultsPage,
  renderAuthPage, renderRedirectPage, renderGenericPage
} from './pages.js';

export function mountFluent2Shell(route) {
  if (qs('#sp-fl2-shell')) return;

  if (route.type === 'redirect') {
    renderRedirectPage();
    document.documentElement.classList.remove('fl2-loading');
    document.documentElement.classList.add('fl2-ready');
    return;
  }

  document.body.appendChild(el('div', { id: 'sp-fl2-bloom' }, [
    el('div', { className: 'fl-bloom-blob fl-bloom-1' }),
    el('div', { className: 'fl-bloom-blob fl-bloom-2' }),
    el('div', { className: 'fl-bloom-blob fl-bloom-3' })
  ]));

  const userCtx = extractUserContext(document, userProfileCache);
  const forumTree = extractForumTree(document, forumTreeCache);
  const crumbsInfo = extractBreadcrumbs(document);

  const shell = el('div', {
    id: 'sp-fl2-shell',
    className: store.get('navExpanded') ? '' : 'nav-compact'
  });

  const scrim = el('div', { className: 'fl-scrim' });
  const closeModals = () => {
    scrim.classList.remove('is-open');
    settingsDrawer.classList.remove('is-open');
    suggestFlyout.classList.remove('is-open');
    closeAllPopovers();
  };
  scrim.addEventListener('click', closeModals);

  const settingsDrawer = createSettingsDrawer(closeModals);
  const openSettings = () => {
    closeModals();
    scrim.classList.add('is-open');
    settingsDrawer.classList.add('is-open');
  };

  // Integrated TitleBar + WinUI 3 AutoSuggestBox
  const flatTargets = [];
  forumTree.forEach((cat) => {
    (cat.boards || []).forEach((b) => {
      flatTargets.push({ label: b.name, sub: cat.title, href: b.href });
      (b.subs || []).forEach((s) => flatTargets.push({ label: `${b.name} › ${s.name}`, sub: cat.title, href: s.href }));
    });
  });

  const searchInp = el('input', {
    type: 'search',
    placeholder: '搜索版块、筛选当前页或按 Enter 全站搜索 (Ctrl+K)...'
  });
  const suggestFlyout = el('div', { className: 'fl-suggest-flyout' });

  const renderSuggest = (kw = '') => {
    suggestFlyout.innerHTML = '';
    const q = kw.trim().toLowerCase();
    const hits = (q ? flatTargets.filter((t) => `${t.label} ${t.sub}`.toLowerCase().includes(q)) : flatTargets).slice(0, 10);
    if (q) {
      suggestFlyout.appendChild(el('a', { className: 'fl-suggest-item', href: `search.php?keyword=${encodeURIComponent(kw.trim())}` }, [
        el('strong', { text: `全站搜索「${kw.trim()}」` }),
        el('span', { className: 'fl-badge fl-badge-primary', text: 'Enter' })
      ]));
    }
    hits.forEach((h) => {
      suggestFlyout.appendChild(el('a', { className: 'fl-suggest-item', href: h.href }, [
        el('span', { text: h.label }),
        el('span', { style: 'font-size:11.5px;color:var(--fl-text-secondary);', text: h.sub })
      ]));
    });
    suggestFlyout.classList.toggle('is-open', Boolean(hits.length || q));
  };

  searchInp.addEventListener('focus', () => renderSuggest(searchInp.value));
  searchInp.addEventListener('input', () => {
    const q = searchInp.value.trim().toLowerCase();
    qsa('[data-filter-text]', mainEl).forEach((n) => { n.style.display = (!q || (n.dataset.filterText || '').includes(q)) ? '' : 'none'; });
    renderSuggest(searchInp.value);
  });
  searchInp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && searchInp.value.trim()) location.href = `search.php?keyword=${encodeURIComponent(searchInp.value.trim())}`;
  });

  const themeBtn = el('button', {
    type: 'button',
    className: 'fl-icon-btn',
    title: '切换浅色 / 深色',
    html: icon(resolveColorMode(store.get('colorMode')) === 'dark' ? 'light_mode' : 'dark_mode'),
    onClick: () => {
      const next = resolveColorMode(store.get('colorMode')) === 'dark' ? 'light' : 'dark';
      store.set('colorMode', next);
      applyThemeAttrs();
      themeBtn.innerHTML = icon(next === 'dark' ? 'light_mode' : 'dark_mode');
    }
  });

  const titlebar = el('header', { className: 'fl-titlebar' }, [
    el('button', {
      type: 'button', className: 'fl-icon-btn', title: '折叠 / 展开导航 ([)', html: icon('menu'),
      onClick: () => {
        const next = !store.get('navExpanded');
        store.set('navExpanded', next);
        shell.classList.toggle('nav-compact', !next);
      }
    }),
    el('a', { className: 'fl-brand', href: 'index.php', html: `${brandLogoSvg()}<span>South Plus</span>` }),
    el('div', { className: 'fl-autosuggest-wrap' }, [
      el('div', { className: 'fl-autosuggest' }, [
        el('span', { html: icon('search'), style: 'color:var(--fl-text-secondary);display:inline-flex;' }),
        searchInp
      ]),
      suggestFlyout
    ]),
    el('div', { style: 'display:flex;align-items:center;gap:4px;' }, [
      themeBtn,
      el('button', { type: 'button', className: 'fl-icon-btn', title: 'Fluent 2 设置抽屉', html: icon('settings'), onClick: openSettings }),
      el('a', { className: 'fl-btn', href: userCtx.userHref, html: `${icon('person')}<span>${userCtx.loggedIn ? userCtx.username : '登录'}</span>` })
    ])
  ]);

  // WinUI 3 NavigationView + Inline TreeView
  const treeWrap = el('div', { className: 'fl-tree-wrap' });
  forumTree.forEach((cat) => {
    const det = el('details', { className: 'fl-tree-group', open: cat.boards?.length <= 12 }, [
      el('summary', {}, [el('span', { text: cat.title }), el('span', { text: String(cat.boards?.length || 0), style: 'font-size:11px;opacity:.7;' })]),
      el('div', { className: 'fl-tree-links' }, (cat.boards || []).map((b) => el('a', { href: b.href, text: b.name })))
    ]);
    treeWrap.appendChild(det);
  });

  const nav = el('nav', { className: 'fl-nav', 'aria-label': 'NavigationView' }, [
    el('a', { className: `fl-nav-item ${route.type === 'index' ? 'is-active' : ''}`, href: 'index.php', html: `${icon('home')}<span class="fl-nav-label">首页</span>` }),
    el('a', { className: `fl-nav-item ${route.type === 'search_results' ? 'is-active' : ''}`, href: 'search2.php?orderway-postdate-asc-desc-newatc-1.html', html: `${icon('bolt')}<span class="fl-nav-label">最新帖子</span>` }),
    el('a', { className: `fl-nav-item ${route.type === 'tasks' ? 'is-active' : ''}`, href: 'plugin.php?H_name-tasks.html', html: `${icon('task')}<span class="fl-nav-label">社区任务</span>` }),
    el('a', { className: `fl-nav-item ${route.type === 'search' ? 'is-active' : ''}`, href: 'search.php', html: `${icon('search')}<span class="fl-nav-label">高级搜索</span>` }),
    el('div', { className: 'fl-nav-heading', text: '个人与账号' }),
    el('a', { className: `fl-nav-item ${route.type === 'user' ? 'is-active' : ''}`, href: userCtx.userHref, html: `${icon('person')}<span class="fl-nav-label">个人中心</span>` }),
    el('a', { className: `fl-nav-item ${route.type === 'message' ? 'is-active' : ''}`, href: 'message.php', html: `${icon('mail')}<span class="fl-nav-label">短消息${userCtx.hasUnreadMsg ? ' ●' : ''}</span>` }),
    el('a', { className: `fl-nav-item ${route.type === 'profile' ? 'is-active' : ''}`, href: 'profile.php', html: `${icon('settings')}<span class="fl-nav-label">账号设置</span>` }),
    el('a', { className: `fl-nav-item ${route.type === 'userpay' ? 'is-active' : ''}`, href: 'userpay.php', html: `${icon('coins')}<span class="fl-nav-label">积分钱包${userCtx.sp ? ` (${userCtx.sp})` : ''}</span>` }),
    el('button', { type: 'button', className: 'fl-nav-item', html: `${icon('shield')}<span class="fl-nav-label">屏蔽配置</span>`, onClick: () => { if (!triggerNativePeacemaker()) showToast('当前页面未挂载原站屏蔽面板'); } }),
    forumTree.length ? el('div', { className: 'fl-nav-heading', text: '版块目录 TreeView' }) : null,
    treeWrap
  ]);

  const mainEl = el('main', { className: 'fl-main' });
  if (crumbsInfo.crumbs.length && route.type !== 'index') {
    const bc = el('nav', { className: 'fl-crumbs' });
    crumbsInfo.crumbs.forEach((c, idx) => {
      if (idx > 0) bc.appendChild(el('span', { text: '›' }));
      bc.appendChild(el('a', { href: c.href, className: c.isCurrent ? 'is-current' : '', text: c.text }));
    });
    mainEl.appendChild(bc);
  }

  let activePag = null;
  if (route.type === 'index') renderIndexPage(mainEl, userCtx);
  else if (route.type === 'thread_list') activePag = renderThreadListPage(mainEl, crumbsInfo);
  else if (route.type === 'thread_wall') activePag = renderThreadWallPage(mainEl, crumbsInfo);
  else if (route.type === 'read') activePag = renderReadPage(mainEl);
  else if (route.type === 'post') renderPostPage(mainEl, crumbsInfo);
  else if (route.type === 'user') renderUserPage(mainEl, userCtx);
  else if (route.isSettingsCenter) renderSettingsCenterPage(mainEl, crumbsInfo, route.type);
  else if (route.type === 'tasks') renderTasksPage(mainEl);
  else if (route.type === 'search') renderSearchPage(mainEl);
  else if (route.type === 'search_results') activePag = renderSearchResultsPage(mainEl, crumbsInfo);
  else if (route.isAuth) renderAuthPage(mainEl);
  else renderGenericPage(mainEl);

  shell.appendChild(titlebar);
  shell.appendChild(el('div', { className: 'fl-body' }, [nav, mainEl]));
  document.body.appendChild(shell);
  document.body.appendChild(scrim);
  document.body.appendChild(settingsDrawer);

  document.addEventListener('click', (e) => {
    closeAllPopovers();
    if (!e.target?.closest?.('.fl-autosuggest-wrap')) suggestFlyout.classList.remove('is-open');
  });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); searchInp.focus(); renderSuggest(searchInp.value); return; }
    if (e.key === 'Escape') { if (Lightbox.isOpen()) Lightbox.close(); else closeModals(); return; }
    if (isEditableTarget(e.target) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === '/') { e.preventDefault(); searchInp.focus(); renderSuggest(searchInp.value); }
    else if (e.key === '[') {
      e.preventDefault();
      const next = !store.get('navExpanded');
      store.set('navExpanded', next);
      shell.classList.toggle('nav-compact', !next);
    }
    else if (e.key === ']' && activePag?.nextHref) { location.href = activePag.nextHref; }
  });

  if (typeof GM_registerMenuCommand === 'function') {
    try { GM_registerMenuCommand('打开 Fluent 2 设置抽屉', openSettings); } catch (_) { /* ignore */ }
  }

  document.documentElement.classList.remove('fl2-loading');
  document.documentElement.classList.add('fl2-ready');
}
