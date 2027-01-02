import { el, qs, qsa, isEditableTarget, triggerNativePeacemaker, resolveColorMode } from '../../shared/dom.js';
import { extractUserContext, extractForumTree, extractBreadcrumbs } from '../../shared/parsers.js';
import { store, forumTreeCache, userProfileCache, icon, BRAND_LOGO_SVG, applyThemeAttrs } from './state.js';
import {
  showSnackbar,
  Lightbox,
  closeAllPopovers,
  openPopoverNear,
  createForumDrawer,
  createSettingsDialog
} from './overlays.js';
import {
  renderIndexPage,
  renderThreadListPage,
  renderThreadWallPage,
  renderReadPage,
  renderPostPage,
  renderUserPage,
  renderSettingsCenterPage,
  renderTasksPage,
  renderSearchPage,
  renderSearchResultsPage,
  renderAuthPage,
  renderRedirectPage,
  renderGenericPage
} from './pages.js';

export function mountMd3eShell(route) {
  if (qs('#sp-md3e-shell')) return;

  if (route.type === 'redirect') {
    renderRedirectPage();
    document.documentElement.classList.remove('sp-md3e-loading');
    document.documentElement.classList.add('sp-md3e-ready');
    return;
  }

  const userCtx = extractUserContext(document, userProfileCache);
  const forumTree = extractForumTree(document, forumTreeCache);
  const crumbsInfo = extractBreadcrumbs(document);

  const shell = el('div', {
    id: 'sp-md3e-shell',
    className: store.get('railExpanded') ? 'rail-expanded' : ''
  });

  const scrim = el('div', { className: 'm3-scrim' });
  const closeModals = () => {
    scrim.classList.remove('is-open');
    drawerObj.drawer.classList.remove('is-open');
    settingsDialog.classList.remove('is-open');
    closeAllPopovers();
  };
  scrim.addEventListener('click', closeModals);

  const drawerObj = createForumDrawer(forumTree, userCtx, closeModals);
  const settingsDialog = createSettingsDialog(closeModals);
  const openDrawer = () => {
    closeModals();
    scrim.classList.add('is-open');
    drawerObj.drawer.classList.add('is-open');
    drawerObj.focusSearch();
  };
  const openSettings = () => {
    closeModals();
    scrim.classList.add('is-open');
    settingsDialog.classList.add('is-open');
  };

  // Navigation Rail (MD3E authentic vertical rail + Expressive Squircle FAB)
  const rail = el('nav', { className: 'm3-rail', 'aria-label': '主导航' }, [
    el('button', {
      type: 'button',
      className: 'm3-icon-btn',
      title: '展开 / 收起导航栏',
      html: icon('menu'),
      onClick: () => {
        const next = !store.get('railExpanded');
        store.set('railExpanded', next);
        shell.classList.toggle('rail-expanded', next);
      }
    }),
    el('button', {
      type: 'button',
      className: 'm3-rail-fab',
      title: '探索全部版块 (G)',
      html: `${icon('grid')}<span class="m3-rail-fab-label">探索版块</span>`,
      onClick: openDrawer
    }),
    el('a', { className: `m3-rail-item ${route.type === 'index' ? 'is-active' : ''}`, href: 'index.php', html: `${icon('home')}<span>讨论区</span>` }),
    el('button', { type: 'button', className: 'm3-rail-item', html: `${icon('forum')}<span>全部版块</span>`, onClick: openDrawer }),
    el('a', { className: `m3-rail-item ${route.type === 'search' || route.type === 'search_results' ? 'is-active' : ''}`, href: 'search.php', html: `${icon('search')}<span>全站搜索</span>` }),
    el('a', { className: `m3-rail-item ${route.type === 'tasks' ? 'is-active' : ''}`, href: 'plugin.php?H_name-tasks.html', html: `${icon('task')}<span>社区任务</span>` }),
    el('a', { className: `m3-rail-item ${route.type === 'message' ? 'is-active' : ''}`, href: 'message.php', html: `${icon('mail')}<span>短消息</span>${userCtx.hasUnreadMsg ? '<i class="m3-rail-dot"></i>' : ''}` }),
    el('a', { className: `m3-rail-item ${route.type === 'user' ? 'is-active' : ''}`, href: userCtx.userHref, html: `${icon('person')}<span>个人中心</span>` }),
    el('div', { className: 'm3-rail-spacer' }),
    el('button', {
      type: 'button',
      className: 'm3-rail-item',
      title: '屏蔽配置（原站）',
      html: `${icon('shield')}<span>屏蔽配置</span>`,
      onClick: () => { if (!triggerNativePeacemaker()) showSnackbar('当前页面未挂载原站屏蔽面板'); }
    }),
    el('button', { type: 'button', className: 'm3-rail-item', html: `${icon('palette')}<span>主题设置</span>`, onClick: openSettings })
  ]);

  // Top App Bar + inline filter / site search
  const searchInp = el('input', {
    type: 'search',
    placeholder: route.isForum || route.type === 'search_results' || route.type === 'tasks'
      ? '实时过滤当前页，或按 Enter 全站搜索...'
      : '快速过滤版块/子版块，或按 Enter 站内搜索...'
  });
  searchInp.addEventListener('input', () => {
    const q = searchInp.value.trim().toLowerCase();
    qsa('[data-filter-text]', mainContent).forEach((node) => {
      node.style.display = (!q || (node.dataset.filterText || '').includes(q)) ? '' : 'none';
    });
  });
  searchInp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && searchInp.value.trim()) {
      location.href = `search.php?keyword=${encodeURIComponent(searchInp.value.trim())}`;
    }
  });

  const syncThemeToggleIcon = () => {
    const mode = resolveColorMode(store.get('colorMode'));
    themeToggleBtn.innerHTML = icon(mode === 'dark' ? 'light_mode' : 'dark_mode');
  };
  const themeToggleBtn = el('button', {
    type: 'button',
    className: 'm3-icon-btn is-tonal',
    title: '切换深浅色',
    html: icon(resolveColorMode(store.get('colorMode')) === 'dark' ? 'light_mode' : 'dark_mode'),
    onClick: () => {
      const next = resolveColorMode(store.get('colorMode')) === 'dark' ? 'light' : 'dark';
      store.set('colorMode', next);
      applyThemeAttrs();
      syncThemeToggleIcon();
    }
  });
  store.onChange((_, key) => {
    if (key === 'colorMode' || key === '*') syncThemeToggleIcon();
  });

  const userPop = el('div', { className: 'm3-popover', id: 'sp-md3e-user-pop' });
  document.body.appendChild(userPop);
  const userBtn = el('button', {
    type: 'button',
    className: 'm3-user-chip',
    onClick: (e) => {
      e.stopPropagation();
      if (!userCtx.loggedIn) { location.href = 'login.php'; return; }
      userPop.innerHTML = '';
      userPop.appendChild(el('div', { style: 'padding:4px 8px 10px;border-bottom:1px solid var(--md-outline-variant);margin-bottom:6px;' }, [
        el('div', { text: userCtx.username, style: 'font-weight:700;font-size:15px;' }),
        userCtx.sp ? el('div', { text: `SP币 ${userCtx.sp}${userCtx.uid ? ` · UID ${userCtx.uid}` : ''}`, style: 'font-size:12px;color:var(--md-on-surface-variant);margin-top:2px;' }) : null
      ]));
      [
        { label: '个人中心', href: userCtx.userHref, ic: 'person' },
        { label: '短消息', href: 'message.php', ic: 'mail' },
        { label: '账号设置', href: 'profile.php', ic: 'settings' },
        { label: '积分钱包', href: 'userpay.php', ic: 'coins' },
        ...(userCtx.quitHref ? [{ label: '退出登录', href: userCtx.quitHref, ic: 'logout' }] : [])
      ].forEach((m) => {
        userPop.appendChild(el('a', { className: 'm3-menu-item', href: m.href, html: `${icon(m.ic)}<span>${m.label}</span>` }));
      });
      openPopoverNear(userPop, userBtn);
    }
  }, [
    userCtx.avatar ? el('img', { src: userCtx.avatar, alt: '', referrerpolicy: 'no-referrer' }) : el('span', { html: icon('person') }),
    el('span', { text: userCtx.loggedIn ? userCtx.username : '登录' }),
    userCtx.loggedIn && userCtx.sp ? el('span', { className: 'm3-sp-pill', text: userCtx.sp }) : null
  ]);

  const topbar = el('header', { className: 'm3-topbar' }, [
    el('button', { type: 'button', className: 'm3-icon-btn is-tonal m3-mobile-menu-btn', title: '打开版块目录', html: icon('menu'), onClick: openDrawer }),
    el('a', { className: 'm3-brand', href: 'index.php', html: `${BRAND_LOGO_SVG}<span>南+</span>` }),
    el('div', { className: 'm3-search-pill' }, [
      el('span', { html: icon('search'), style: 'opacity:.65;display:inline-flex;' }),
      searchInp,
      el('span', { className: 'm3-kbd', text: '/' })
    ]),
    el('div', { className: 'm3-topbar-actions' }, [
      themeToggleBtn,
      el('button', { type: 'button', className: 'm3-icon-btn is-tonal', title: '主题设置', html: icon('settings'), onClick: openSettings }),
      userBtn
    ])
  ]);

  const mainContent = el('main', { className: 'm3-content-wrap' });
  if (crumbsInfo.crumbs.length && route.type !== 'index') {
    const bc = el('nav', { className: 'm3-crumbs', 'aria-label': '面包屑' });
    crumbsInfo.crumbs.forEach((c, idx) => {
      if (idx > 0) bc.appendChild(el('span', { text: '/' }));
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

  const fab = el('button', {
    type: 'button',
    className: 'm3-fab',
    title: '返回顶部 (T)',
    html: icon('arrow_up', 'm3-icon m3-icon-lg'),
    onClick: () => window.scrollTo({ top: 0, behavior: 'smooth' })
  });

  const mainCol = el('div', { className: 'm3-main-col' }, [topbar, mainContent]);
  shell.appendChild(rail);
  shell.appendChild(mainCol);
  document.body.appendChild(shell);
  document.body.appendChild(fab);
  document.body.appendChild(scrim);
  document.body.appendChild(drawerObj.drawer);
  document.body.appendChild(settingsDialog);

  document.addEventListener('click', closeAllPopovers);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (Lightbox.isOpen()) Lightbox.close();
      else closeModals();
      return;
    }
    if (Lightbox.isOpen()) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); Lightbox.step(-1); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); Lightbox.step(1); return; }
    }
    if (isEditableTarget(e.target) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === '/') { e.preventDefault(); searchInp.focus(); }
    else if (e.key === 'g' || e.key === 'G') { e.preventDefault(); drawerObj.drawer.classList.contains('is-open') ? closeModals() : openDrawer(); }
    else if (e.key === 't' || e.key === 'T') { window.scrollTo({ top: 0, behavior: 'smooth' }); }
    else if ((e.key === 'r' || e.key === 'R') && route.type === 'read') {
      const qr = qs('#sp-md3e-qreply textarea');
      if (qr) { qr.scrollIntoView({ behavior: 'smooth', block: 'center' }); qr.focus(); }
    } else if (e.key === '[' && activePag?.prevHref) { location.href = activePag.prevHref; }
    else if (e.key === ']' && activePag?.nextHref) { location.href = activePag.nextHref; }
  });

  if (typeof GM_registerMenuCommand === 'function') {
    try {
      GM_registerMenuCommand('打开 MD3E 外观设置', openSettings);
      GM_registerMenuCommand('打开全部版块目录', openDrawer);
    } catch (_) { /* ignore */ }
  }

  document.documentElement.classList.remove('sp-md3e-loading');
  document.documentElement.classList.add('sp-md3e-ready');
}
