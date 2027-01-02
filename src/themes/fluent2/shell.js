import { el, qs, qsa, escapeHtml, isEditableTarget, triggerNativePeacemaker, resolveColorMode } from '../../shared/dom.js';
import { extractUserContext, extractForumTree, extractBreadcrumbs } from '../../shared/parsers.js';
import { store, forumTreeCache, userProfileCache, icon, brandLogoSvg, applyThemeAttrs, CORE_BOARDS, formatSp } from './state.js';
import { showToast, Lightbox, closeAllPopovers, createSettingsDrawer } from './overlays.js';
import {
  renderIndexPage, renderThreadListPage, renderThreadWallPage, renderReadPage, renderPostPage,
  renderUserPage, renderSettingsCenterPage, renderTasksPage, renderSearchPage, renderSearchResultsPage,
  renderAuthPage, renderRedirectPage, renderGenericPage
} from './pages.js';

const ROUTE_TITLES = {
  index: '讨论区首页',
  thread_list: '版块主题列表',
  thread_wall: '版块资源图墙',
  read: '主题详情',
  post: '发帖 / 编辑',
  user: '个人中心',
  message: '短消息',
  profile: '账号设置',
  userpay: '积分钱包',
  tasks: '社区任务',
  search: '全站搜索',
  search_results: '搜索结果'
};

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
    shell.classList.remove('nav-mobile-open');
    closeAllPopovers();
  };
  scrim.addEventListener('click', closeModals);

  const settingsDrawer = createSettingsDrawer(closeModals);
  const openSettings = () => {
    closeModals();
    scrim.classList.add('is-open');
    settingsDrawer.classList.add('is-open');
  };

  const toggleNav = () => {
    if (window.innerWidth <= 880) {
      const wasOpen = shell.classList.contains('nav-mobile-open');
      closeModals();
      if (!wasOpen) {
        scrim.classList.add('is-open');
        shell.classList.add('nav-mobile-open');
      }
      return;
    }
    const next = !store.get('navExpanded');
    store.set('navExpanded', next);
    shell.classList.toggle('nav-compact', !next);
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
    placeholder: '搜索帖子或直达版块...'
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

  const syncThemeBtnIcon = () => {
    const mode = resolveColorMode(store.get('colorMode'));
    themeBtn.innerHTML = icon(mode === 'dark' ? 'light_mode' : 'dark_mode');
  };
  const themeBtn = el('button', {
    type: 'button',
    className: 'fl-icon-btn',
    title: '切换浅色 / 深色',
    html: icon(resolveColorMode(store.get('colorMode')) === 'dark' ? 'light_mode' : 'dark_mode'),
    onClick: () => {
      const next = resolveColorMode(store.get('colorMode')) === 'dark' ? 'light' : 'dark';
      store.set('colorMode', next);
      applyThemeAttrs();
      syncThemeBtnIcon();
    }
  });
  store.onChange((_, key) => {
    if (key === 'colorMode' || key === '*') syncThemeBtnIcon();
  });

  const spText = formatSp(userCtx.sp);
  const titlebar = el('header', { className: 'fl-titlebar' }, [
    el('button', {
      type: 'button', className: 'fl-icon-btn', title: '折叠 / 展开导航 (B)', html: icon('menu'),
      onClick: toggleNav
    }),
    el('a', { className: 'fl-brand', href: 'index.php', title: '返回 南+ 首页' }, [
      el('span', { html: brandLogoSvg(), style: 'display:inline-flex;' }),
      el('span', { text: '南+' }),
      el('span', { className: 'fl-brand-sub', text: 'South Plus' })
    ]),
    el('span', { className: 'fl-title-sep' }),
    el('span', { className: 'fl-route-label', text: ROUTE_TITLES[route.type] || '社区工作台' }),
    el('div', { className: 'fl-autosuggest-wrap' }, [
      el('div', { className: 'fl-autosuggest' }, [
        el('span', { html: icon('search'), style: 'color:var(--fl-text-secondary);display:inline-flex;' }),
        searchInp,
        el('span', { className: 'fl-kbd', text: 'Ctrl K' })
      ]),
      suggestFlyout
    ]),
    el('div', { style: 'display:flex;align-items:center;gap:4px;' }, [
      themeBtn,
      el('a', { className: 'fl-icon-btn', href: 'message.php', title: '短消息', html: icon('mail') }),
      el('button', { type: 'button', className: 'fl-icon-btn', title: '屏蔽配置', html: icon('shield'), onClick: () => { if (!triggerNativePeacemaker()) showToast('当前页面未挂载原站屏蔽面板'); } }),
      el('button', { type: 'button', className: 'fl-icon-btn', title: 'Fluent 2 设置抽屉', html: icon('settings'), onClick: openSettings }),
      el('a', { className: 'fl-user-chip', href: userCtx.userHref, title: userCtx.loggedIn ? `个人空间 · ${userCtx.username}` : '登录 / 注册' }, [
        userCtx.avatar
          ? el('img', { className: 'fl-user-avatar', src: userCtx.avatar, alt: userCtx.username, referrerpolicy: 'no-referrer' })
          : el('span', { html: icon('person'), style: 'display:inline-flex;padding-left:4px;' }),
        el('span', { text: userCtx.loggedIn ? userCtx.username : '登录' }),
        spText ? el('span', { className: 'fl-sp-pill', text: spText }) : null
      ])
    ])
  ]);

  // WinUI 3 NavigationView + 常用版块 + Inline TreeView
  const treeWrap = el('div', { className: 'fl-tree-wrap' });
  forumTree.forEach((cat) => {
    const det = el('details', { className: 'fl-tree-group' }, [
      el('summary', {}, [el('span', { text: `› ${cat.title}` }), el('span', { text: String(cat.boards?.length || 0), style: 'font-size:11px;opacity:.7;' })]),
      el('div', { className: 'fl-tree-links' }, (cat.boards || []).map((b) => el('a', { href: b.href, text: b.name })))
    ]);
    treeWrap.appendChild(det);
  });

  const quickBoards = userCtx.shortcuts && userCtx.shortcuts.length
    ? userCtx.shortcuts.slice(0, 6).map((b) => ({ name: b.name, href: b.href, icon: 'star' }))
    : CORE_BOARDS;

  const nav = el('nav', { className: 'fl-nav', 'aria-label': 'NavigationView' }, [
    el('div', { className: 'fl-nav-heading', text: '浏览' }),
    el('a', { className: `fl-nav-item ${route.type === 'index' ? 'is-active' : ''}`, href: 'index.php', html: `${icon('home')}<span class="fl-nav-label">讨论区首页</span>` }),
    el('a', { className: `fl-nav-item ${route.type === 'search_results' ? 'is-active' : ''}`, href: 'search2.php?orderway-postdate-asc-desc-newatc-1.html', html: `${icon('bolt')}<span class="fl-nav-label">最新帖子</span>` }),
    el('a', { className: `fl-nav-item ${route.type === 'search' ? 'is-active' : ''}`, href: 'search.php', html: `${icon('search')}<span class="fl-nav-label">全站搜索</span>` }),
    el('a', { className: `fl-nav-item ${route.type === 'tasks' ? 'is-active' : ''}`, href: 'plugin.php?H_name-tasks.html', html: `${icon('task')}<span class="fl-nav-label">社区任务</span>` }),
    el('div', { className: 'fl-nav-heading', text: '常用版块' }),
    ...quickBoards.map((b) => el('a', { className: 'fl-nav-item', href: b.href, html: `${icon(b.icon || 'forum')}<span class="fl-nav-label">${escapeHtml(b.name)}</span>` })),
    forumTree.length ? el('div', { className: 'fl-nav-heading', text: '版块目录 (TreeView)' }) : null,
    treeWrap,
    el('div', { className: 'fl-nav-heading', text: '个人中心' }),
    el('a', { className: `fl-nav-item ${route.type === 'user' ? 'is-active' : ''}`, href: userCtx.userHref, html: `${icon('person')}<span class="fl-nav-label">个人主页</span>` }),
    el('a', { className: `fl-nav-item ${route.type === 'message' ? 'is-active' : ''}`, href: 'message.php', html: `${icon('mail')}<span class="fl-nav-label">短消息${userCtx.hasUnreadMsg ? ' ●' : ''}</span>` }),
    el('a', { className: `fl-nav-item ${route.type === 'profile' ? 'is-active' : ''}`, href: 'profile.php', html: `${icon('settings')}<span class="fl-nav-label">账号设置</span>` }),
    el('a', { className: `fl-nav-item ${route.type === 'userpay' ? 'is-active' : ''}`, href: 'userpay.php', html: `${icon('coins')}<span class="fl-nav-label">积分钱包${spText ? ` (${escapeHtml(spText)})` : ''}</span>` })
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
    if (Lightbox.isOpen()) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); Lightbox.step(-1); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); Lightbox.step(1); return; }
    }
    if (isEditableTarget(e.target) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === '/') { e.preventDefault(); searchInp.focus(); renderSuggest(searchInp.value); }
    else if (e.key === 'b' || e.key === 'B') { e.preventDefault(); toggleNav(); }
    else if (e.key === 't' || e.key === 'T') { window.scrollTo({ top: 0, behavior: 'smooth' }); }
    else if ((e.key === 'r' || e.key === 'R') && route.type === 'read') {
      const qr = qs('#sp-fl2-qreply textarea');
      if (qr) { qr.scrollIntoView({ behavior: 'smooth', block: 'center' }); qr.focus(); }
    }
    else if (e.key === '[' && activePag?.prevHref) { location.href = activePag.prevHref; }
    else if (e.key === ']' && activePag?.nextHref) { location.href = activePag.nextHref; }
  });

  if (typeof GM_registerMenuCommand === 'function') {
    try { GM_registerMenuCommand('打开 Fluent 2 设置抽屉', openSettings); } catch (_) { /* ignore */ }
  }

  document.documentElement.classList.remove('fl2-loading');
  document.documentElement.classList.add('fl2-ready');
}
