import { el, qs, qsa, escapeHtml, isEditableTarget, triggerNativePeacemaker, resolveColorMode } from '../../shared/dom.js';
import { extractUserContext, extractForumTree, extractBreadcrumbs } from '../../shared/parsers.js';
import { store, forumTreeCache, userProfileCache, icon, optics, applyThemeAttrs, BRAND_LOGO_SVG, DEFAULT_QUICK_BOARDS } from './state.js';
import { showToast, Lightbox, closeAllPopovers, createControlCenter, createSpotlight, createForumDrawer } from './overlays.js';
import {
  renderIndexPage, renderThreadListPage, renderThreadWallPage, renderReadPage, renderPostPage,
  renderUserPage, renderSettingsCenterPage, renderTasksPage, renderSearchPage, renderSearchResultsPage,
  renderAuthPage, renderRedirectPage, renderGenericPage
} from './pages.js';

export function mountLiquidGlassShell(route) {
  if (qs('#sp-lg-shell')) return;

  if (route.type === 'redirect') {
    renderRedirectPage();
    document.documentElement.classList.remove('sp-lg-loading');
    document.documentElement.classList.add('sp-lg-ready');
    return;
  }

  document.body.appendChild(el('div', { id: 'sp-lg-backdrop' }, [
    el('div', { className: 'lg-orb lg-orb-1' }),
    el('div', { className: 'lg-orb lg-orb-2' }),
    el('div', { className: 'lg-orb lg-orb-3' })
  ]));

  const userCtx = extractUserContext(document, userProfileCache);
  const forumTree = extractForumTree(document, forumTreeCache);
  const crumbsInfo = extractBreadcrumbs(document);

  const shell = el('div', {
    id: 'sp-lg-shell',
    className: store.get('sidebarOpen') ? '' : 'sidebar-collapsed'
  });

  const scrim = el('div', { className: 'lg-scrim' });
  const closeModals = () => {
    scrim.classList.remove('is-open');
    controlCenter.classList.remove('is-open');
    spotlightObj.root.classList.remove('is-open');
    forumDrawer.classList.remove('is-open');
    shell.classList.remove('sidebar-mobile-open');
    closeAllPopovers();
  };
  scrim.addEventListener('click', closeModals);

  const controlCenter = createControlCenter(closeModals);
  const spotlightObj = createSpotlight(forumTree, userCtx, closeModals);
  const forumDrawer = createForumDrawer(forumTree, closeModals);

  const openControlCenter = () => {
    const wasOpen = controlCenter.classList.contains('is-open');
    closeModals();
    if (!wasOpen) {
      scrim.classList.add('is-open');
      controlCenter.classList.add('is-open');
      optics.refresh(controlCenter);
    }
  };
  const openSpotlight = () => {
    closeModals();
    scrim.classList.add('is-open');
    spotlightObj.root.classList.add('is-open');
    spotlightObj.focus();
    optics.refresh(spotlightObj.root);
  };
  const openDrawer = () => {
    closeModals();
    scrim.classList.add('is-open');
    forumDrawer.classList.add('is-open');
    optics.refresh(forumDrawer);
  };

  const toggleSidebar = () => {
    if (window.innerWidth <= 920) {
      const wasOpen = shell.classList.contains('sidebar-mobile-open');
      closeModals();
      if (!wasOpen) {
        scrim.classList.add('is-open');
        shell.classList.add('sidebar-mobile-open');
        setTimeout(() => optics.refresh(sidebar), 100);
      }
      return;
    }
    const next = !store.get('sidebarOpen');
    store.set('sidebarOpen', next);
    shell.classList.toggle('sidebar-collapsed', !next);
    if (next) setTimeout(() => optics.refresh(sidebar), 100);
  };

  const quickBoards = (userCtx.shortcuts && userCtx.shortcuts.length ? userCtx.shortcuts : DEFAULT_QUICK_BOARDS).slice(0, 5);
  const totalBoards = forumTree.reduce((sum, c) => sum + (c.boards?.length || 0), 0);

  // Tier 1 macOS Offshore Floating Sidebar
  const sidebar = el('aside', { className: 'lg-sidebar lg-lens', 'aria-label': '侧边导航' }, [
    el('div', { className: 'lg-side-head' }, [
      el('a', { className: 'lg-side-brand', href: 'index.php', title: '返回 南+ 首页' }, [
        el('span', { html: BRAND_LOGO_SVG, style: 'display:inline-flex;' }),
        el('span', { text: '南+' }),
        el('span', { className: 'lg-brand-pill', text: 'Glass' })
      ]),
      el('button', { type: 'button', className: 'lg-icon-btn', title: '折叠侧栏', html: icon('sidebar_left'), onClick: toggleSidebar })
    ]),
    el('button', { type: 'button', className: 'lg-side-cta', html: `${icon('forum')}<span>探索版块</span>`, onClick: openDrawer }),
    el('div', { className: 'lg-side-section', text: '探索' }),
    el('a', { className: `lg-side-item ${route.type === 'index' ? 'is-active' : ''}`, href: 'index.php', html: `${icon('home')}<span>讨论区</span>` }),
    el('button', {
      type: 'button', className: 'lg-side-item',
      html: `${icon('grid')}<span>全部版块</span>${totalBoards ? `<span class="lg-side-badge">${totalBoards}</span>` : ''}`,
      onClick: openDrawer
    }),
    el('a', { className: `lg-side-item ${route.type === 'search' || route.type === 'search_results' ? 'is-active' : ''}`, href: 'search.php', html: `${icon('search')}<span>全站搜索</span>` }),
    el('a', { className: `lg-side-item ${route.type === 'tasks' ? 'is-active' : ''}`, href: 'plugin.php?H_name-tasks.html', html: `${icon('task')}<span>社区任务</span>` }),
    el('div', { className: 'lg-side-divider' }),
    el('div', { className: 'lg-side-section', text: '个人' }),
    el('a', { className: `lg-side-item ${route.type === 'message' ? 'is-active' : ''}`, href: 'message.php', html: `${icon('mail')}<span>短消息${userCtx.hasUnreadMsg ? ' ●' : ''}</span>` }),
    el('a', { className: `lg-side-item ${route.type === 'user' || route.type === 'profile' ? 'is-active' : ''}`, href: userCtx.userHref, html: `${icon('person')}<span>${userCtx.loggedIn ? '个人中心' : '登录 / 注册'}</span>` }),
    el('div', { className: 'lg-side-divider' }),
    el('div', { className: 'lg-side-section', text: '常用版块' }),
    ...quickBoards.map((b) => el('a', { className: 'lg-side-item', href: b.href, html: `${icon('star')}<span>${escapeHtml(b.name)}</span>` })),
    el('div', { style: 'flex:1;' }),
    el('div', { className: 'lg-side-divider' }),
    el('button', { type: 'button', className: 'lg-side-item', html: `${icon('shield')}<span>屏蔽配置</span>`, onClick: () => { if (!triggerNativePeacemaker()) showToast('当前页无原站屏蔽挂点'); } }),
    el('button', { type: 'button', className: 'lg-side-item', html: `${icon('control_center')}<span>主题与玻璃设置</span>`, onClick: openControlCenter })
  ]);

  // Tier 1 Floating Capsule Topbar
  const searchInp = el('input', {
    type: 'search',
    placeholder: route.isForum || route.type === 'search_results' || route.type === 'tasks'
      ? '过滤当前页，或按 Enter 站内搜索...'
      : '过滤版块，或按 Enter 站内搜索...'
  });
  searchInp.addEventListener('input', () => {
    const q = searchInp.value.trim().toLowerCase();
    qsa('[data-filter-text]', mainContent).forEach((n) => { n.style.display = (!q || (n.dataset.filterText || '').includes(q)) ? '' : 'none'; });
  });
  searchInp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && searchInp.value.trim()) location.href = `search.php?keyword=${encodeURIComponent(searchInp.value.trim())}`;
  });

  const syncThemeBtnIcon = () => {
    const mode = resolveColorMode(store.get('colorMode'));
    themeBtn.innerHTML = icon(mode === 'dark' ? 'light_mode' : 'dark_mode');
  };
  const themeBtn = el('button', {
    type: 'button', className: 'lg-icon-btn', title: '切换明暗主题',
    html: icon(resolveColorMode(store.get('colorMode')) === 'dark' ? 'light_mode' : 'dark_mode'),
    onClick: () => {
      const next = resolveColorMode(store.get('colorMode')) === 'dark' ? 'light' : 'dark';
      store.set('colorMode', next);
      applyThemeAttrs();
      syncThemeBtnIcon();
      optics.onConfigChange();
    }
  });
  store.onChange((_, key) => {
    if (key === 'colorMode' || key === '*') syncThemeBtnIcon();
  });

  const spText = userCtx.sp ? (/[a-z]/i.test(userCtx.sp) ? userCtx.sp : `${userCtx.sp} SP`) : '';
  const topbar = el('header', { className: 'lg-topbar' }, [
    el('div', { className: 'lg-topbar-cluster lg-lens' }, [
      el('button', { type: 'button', className: 'lg-icon-btn', title: '折叠 / 展开侧栏', html: icon('sidebar_left'), onClick: toggleSidebar })
    ]),
    el('div', { className: 'lg-search-capsule lg-lens' }, [
      el('span', { html: icon('search'), style: 'color:var(--lg-text-secondary);display:inline-flex;' }),
      searchInp,
      el('button', { type: 'button', className: 'lg-kbd', text: '⌘K', title: '打开 Spotlight', style: 'cursor:pointer;', onClick: openSpotlight })
    ]),
    el('div', { className: 'lg-topbar-cluster lg-lens' }, [
      themeBtn,
      el('button', { type: 'button', className: 'lg-icon-btn', title: 'Liquid Glass 控制中心', html: icon('control_center'), onClick: openControlCenter }),
      el('a', { className: 'lg-user-chip', href: userCtx.userHref, title: userCtx.loggedIn ? `个人空间 · ${userCtx.username}` : '登录 / 注册' }, [
        userCtx.avatar
          ? el('img', { className: 'lg-user-avatar', src: userCtx.avatar, alt: userCtx.username, referrerpolicy: 'no-referrer' })
          : el('span', { html: icon('person'), style: 'display:inline-flex;padding-left:4px;' }),
        el('span', { text: userCtx.username }),
        spText ? el('span', { className: 'lg-sp-pill', text: spText }) : null
      ])
    ])
  ]);

  const mainContent = el('main', { className: 'lg-content-wrap' });
  if (crumbsInfo.crumbs.length && route.type !== 'index') {
    const bc = el('nav', { className: 'lg-crumbs' });
    crumbsInfo.crumbs.forEach((c, idx) => {
      if (idx > 0) bc.appendChild(el('span', { text: '›' }));
      bc.appendChild(el('a', { href: c.href, className: c.isCurrent ? 'is-current' : '', text: c.text }));
    });
    mainContent.appendChild(bc);
  }

  let activePag = null;
  if (route.type === 'index') renderIndexPage(mainContent, userCtx);
  else if (route.type === 'thread_list') activePag = renderThreadListPage(mainContent, crumbsInfo);
  else if (route.type === 'thread_wall') activePag = renderThreadWallPage(mainContent, crumbsInfo);
  else if (route.type === 'read') activePag = renderReadPage(mainContent);
  else if (route.type === 'post') renderPostPage(mainContent, crumbsInfo);
  else if (route.type === 'user') renderUserPage(mainContent, userCtx);
  else if (route.isSettingsCenter) renderSettingsCenterPage(mainContent, crumbsInfo, route.type);
  else if (route.type === 'tasks') renderTasksPage(mainContent);
  else if (route.type === 'search') renderSearchPage(mainContent);
  else if (route.type === 'search_results') activePag = renderSearchResultsPage(mainContent, crumbsInfo);
  else if (route.isAuth) renderAuthPage(mainContent);
  else renderGenericPage(mainContent);

  // Tier 1 iOS 26 Auto-Condensing Floating Dock
  const dock = el('nav', { className: 'lg-dock lg-lens', 'aria-label': '快捷悬浮栏' }, [
    el('a', { className: 'lg-dock-btn', href: 'index.php', html: `${icon('home')}<span class="lg-dock-label">首页</span>` }),
    el('button', { type: 'button', className: 'lg-dock-btn', html: `${icon('forum')}<span class="lg-dock-label">版块</span>`, onClick: openDrawer }),
    el('button', { type: 'button', className: 'lg-dock-btn', html: `${icon('command')}<span class="lg-dock-label">Spotlight</span>`, onClick: openSpotlight }),
    route.type === 'read'
      ? el('button', { type: 'button', className: 'lg-dock-btn', html: `${icon('reply')}<span class="lg-dock-label">回复</span>`, onClick: () => { const qr = qs('#sp-lg-qreply textarea'); if (qr) { qr.scrollIntoView({ behavior: 'smooth', block: 'center' }); qr.focus(); } } })
      : null,
    el('button', { type: 'button', className: 'lg-dock-btn', html: `${icon('arrow_up')}<span class="lg-dock-label">顶部</span>`, onClick: () => window.scrollTo({ top: 0, behavior: 'smooth' }) })
  ]);

  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    dock.classList.toggle('is-condensed', y > 180 && y > lastY);
    lastY = y;
  }, { passive: true });
  dock.addEventListener('mouseenter', () => dock.classList.remove('is-condensed'));

  shell.appendChild(sidebar);
  shell.appendChild(el('div', { className: 'lg-main-col' }, [topbar, mainContent]));
  document.body.appendChild(shell);
  document.body.appendChild(dock);
  document.body.appendChild(scrim);
  document.body.appendChild(controlCenter);
  document.body.appendChild(spotlightObj.root);
  document.body.appendChild(forumDrawer);

  document.addEventListener('click', closeAllPopovers);
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSpotlight(); return; }
    if (e.key === 'Escape') { if (Lightbox.isOpen()) Lightbox.close(); else closeModals(); return; }
    if (Lightbox.isOpen()) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); Lightbox.step(-1); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); Lightbox.step(1); return; }
    }
    if (isEditableTarget(e.target) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === '/') { e.preventDefault(); searchInp.focus(); }
    else if (e.key === 'g' || e.key === 'G') { e.preventDefault(); forumDrawer.classList.contains('is-open') ? closeModals() : openDrawer(); }
    else if (e.key === 't' || e.key === 'T') { window.scrollTo({ top: 0, behavior: 'smooth' }); }
    else if ((e.key === 'r' || e.key === 'R') && route.type === 'read') { const qr = qs('#sp-lg-qreply textarea'); if (qr) { qr.scrollIntoView({ behavior: 'smooth', block: 'center' }); qr.focus(); } }
    else if (e.key === '[' && activePag?.prevHref) { location.href = activePag.prevHref; }
    else if (e.key === ']' && activePag?.nextHref) { location.href = activePag.nextHref; }
  });

  if (typeof GM_registerMenuCommand === 'function') {
    try {
      GM_registerMenuCommand('打开 Liquid Glass 控制中心', openControlCenter);
      GM_registerMenuCommand('打开 Spotlight (⌘K)', openSpotlight);
    } catch (_) { /* ignore */ }
  }

  document.documentElement.classList.remove('sp-lg-loading');
  document.documentElement.classList.add('sp-lg-ready');
  optics.init();
}
