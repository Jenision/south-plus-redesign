import { el, qs, qsa, escapeHtml, htmlToLines, copyText, scrollToHashFloor, triggerFloorReply, createReplyBanner, createActionLink, createQreplyTargetBar } from '../../shared/dom.js';
import { favorThread, toggleForumShortcut, createFeedsController } from '../../shared/ajax.js';
import {
  extractIndexData, extractForumHeaderData, extractThreadListData, extractThreadWallData,
  extractReadData, extractPostData, extractUserSpaceData, extractSettingsCenterData,
  extractTasksData, extractSearchResultsData, extractAuthData, extractRedirectData
} from '../../shared/parsers.js';
import { store, icon, brandLogoSvg, applyThemeAttrs, attachPivotInk, toneTile, formatMetric } from './state.js';
import { showToast, Lightbox, renderPagination, openPopoverNear, closeAllPopovers } from './overlays.js';

const SHELL_SEL = '#sp-fl2-shell';
const renderTags = (tags = []) => tags.map((t) => el('span', { className: `fl-badge fl-badge-${t.tone}`, text: t.label }));

function renderBoardCard(b) {
  const subs = b.subs || b.nestedSubs || [];
  return el('article', {
    className: 'fl-board-card fl-reveal',
    dataset: { filterText: `${b.name} ${subs.map((s) => s.name).join(' ')}`.toLowerCase() }
  }, [
    el('div', { style: 'display:flex;align-items:flex-start;justify-content:space-between;gap:10px;' }, [
      el('div', { style: 'display:flex;align-items:flex-start;gap:10px;min-width:0;' }, [
        el('div', { className: `fl-board-tile ${b.hasNew ? 'has-new' : ''}`, html: icon(b.isLocked ? 'lock' : 'forum') }),
        el('div', { style: 'min-width:0;' }, [
          el('a', { className: 'fl-board-title', href: b.href, text: b.name }),
          b.descHtml ? el('div', { className: 'fl-board-desc', html: b.descHtml }) : null
        ])
      ]),
      b.todayCount ? el('span', { className: 'fl-badge fl-badge-primary', text: `今日 +${b.todayCount}` }) : null
    ]),
    subs.length ? el('div', { className: 'fl-sub-wrap' }, subs.map((s) => el('a', { className: 'fl-sub-chip', href: s.href, text: s.name }))) : null,
    (b.statsText || b.lastTitle || b.authOnly) ? el('div', { className: 'fl-board-foot' }, [
      el('span', { text: b.statsText || (b.authOnly ? '认证论坛' : ''), style: 'flex-shrink:0;' }),
      b.lastTitle ? el('div', { className: 'fl-board-last', title: b.lastTitle }, [
        el('a', { href: b.lastHref, text: b.lastTitle }),
        b.lastMeta ? el('span', { text: ` · ${b.lastMeta}` }) : null
      ]) : null
    ]) : null
  ]);
}

function renderThreadRow(item) {
  return el('article', { className: 'fl-thread-row', dataset: { filterText: item.filterText } }, [
    el('div', { className: `fl-thread-status is-${item.statusTone}`, html: icon(item.statusIcon) }),
    el('div', { className: 'fl-thread-main' }, [
      el('div', { className: 'fl-thread-title-line' }, [
        item.typeTag ? el('span', { className: 'fl-badge fl-badge-secondary', text: item.typeTag }) : null,
        el('a', { className: 'fl-thread-title', href: item.href, text: item.cleanTitle }),
        item.isNew ? el('span', { className: 'fl-badge fl-badge-danger', text: 'NEW' }) : null,
        ...renderTags(item.tags.slice(0, 4)),
        ...item.pageLinks.slice(0, 4).map((p) => el('a', { className: 'fl-sub-chip', href: p.href, text: p.label }))
      ]),
      el('div', { className: 'fl-thread-meta' }, [
        item.authorHref ? el('a', { href: item.authorHref, text: item.authorName }) : el('span', { text: item.authorName }),
        item.dateText ? el('span', { text: `· ${item.dateText}` }) : null,
        item.lastTime ? el('span', { text: `· 最新 ${item.lastTime}${item.lastAuthor ? ` (${item.lastAuthor})` : ''}` }) : null
      ])
    ]),
    el('div', { className: 'fl-thread-stats' }, [
      el('span', { className: 'fl-badge fl-badge-primary', text: `回复 ${item.replies}` }),
      item.views ? el('span', { className: 'fl-badge fl-badge-neutral', text: `人气 ${item.views}` }) : null
    ])
  ]);
}

export function renderIndexPage(mount, userCtx) {
  const data = extractIndexData();

  mount.appendChild(el('section', { className: 'fl-hero fl-reveal' }, [
    el('div', {}, [
      el('h1', { className: 'fl-hero-title', text: userCtx.loggedIn ? `欢迎回来，${userCtx.username}` : '欢迎来到 南+ South Plus' }),
      el('p', { className: 'fl-hero-sub', text: userCtx.onlineText ? `Microsoft Fluent 2 现代社区工作台 · ${userCtx.onlineText}` : 'Microsoft Fluent 2 现代社区工作台' })
    ]),
    el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' }, [
      el('a', { className: 'fl-btn fl-btn-accent', href: 'search2.php?orderway-postdate-asc-desc-newatc-1.html', html: `${icon('bolt')}<span>最新帖子</span>` }),
      el('a', { className: 'fl-btn', href: 'job.php?action-sign.html', html: `${icon('check')}<span>标记已读</span>` }),
      el('a', { className: 'fl-btn', href: 'plugin.php?H_name-tasks.html', html: `${icon('task')}<span>社区任务</span>` })
    ])
  ]));

  const kpis = [
    { label: '今日发帖', val: userCtx.statsToday, icon: 'bolt', tone: 'azure' },
    { label: '昨日发帖', val: userCtx.statsYesterday, icon: 'history', tone: 'teal' },
    { label: '最高日', val: userCtx.statsMax, icon: 'star', tone: 'amber' },
    { label: '总主题', val: userCtx.statsTopics, icon: 'list', tone: 'indigo' },
    { label: '总帖子', val: userCtx.statsPosts, icon: 'forum', tone: 'violet' },
    { label: '注册会员', val: userCtx.statsMembers, icon: 'person', tone: 'emerald' }
  ].filter((k) => Boolean(k.val));

  if (kpis.length) {
    mount.appendChild(el('section', { className: 'fl-kpi-grid', 'aria-label': '社区数据概览' }, kpis.map((k) => el('div', { className: 'fl-kpi-card fl-reveal' }, [
      toneTile(k.icon, k.tone),
      el('div', { className: 'fl-kpi-body' }, [
        el('span', { className: 'fl-kpi-label', text: k.label }),
        el('span', { className: 'fl-kpi-val', text: formatMetric(k.val) })
      ])
    ]))));
  }

  if (data.notices.length) {
    mount.appendChild(el('div', { className: 'fl-infobar' }, [
      el('span', { html: icon('campaign'), style: 'color:var(--fl-accent);display:inline-flex;' }),
      el('strong', { text: '站点公告' }),
      ...data.notices.map((n) => el('a', { href: n.href, text: n.text }))
    ]));
  }

  if (data.feeds.length) {
    const pivot = el('div', { className: 'fl-pivot' }, [el('span', { className: 'fl-pivot-ink' })]);
    const grid = el('div', { className: 'fl-feeds-grid' });
    let activeTab = 'all';
    const syncInk = attachPivotInk(pivot);

    const selectTab = (tabId) => {
      activeTab = tabId;
      qsa('.fl-pivot-tab', pivot).forEach((b) => b.classList.toggle('is-active', b.dataset.tabId === tabId));
      syncInk();
      renderFeeds();
    };

    const renderFeeds = () => {
      grid.innerHTML = '';
      (activeTab === 'all' ? data.feeds : data.feeds.filter((f) => f.id === activeTab)).forEach((f) => {
        const list = feedsCtrl.getItems(f.id, activeTab === 'all' ? 5 : 15);
        grid.appendChild(el('div', { className: 'fl-feed-col' }, [
          el('div', { className: 'fl-feed-head' }, [
            el('span', { text: f.title }),
            activeTab === 'all'
              ? el('button', { type: 'button', className: 'fl-feed-more-btn', text: '更多', onClick: () => selectTab(f.id) })
              : el('a', { href: f.boardHref, className: 'fl-feed-more-btn', text: '进入版块 ›' })
          ]),
          ...list.map((it, idx) => el('a', { className: 'fl-feed-link', href: it.href, target: '_blank', title: it.title }, [
            el('span', { className: 'fl-feed-rank', text: String(idx + 1) }),
            el('span', { className: 'fl-feed-link-text', text: it.title }),
            it.meta ? el('span', { style: 'font-size:11px;color:var(--fl-text-secondary);flex-shrink:0;', text: it.meta }) : null
          ]))
        ]));
      });
    };

    const feedsCtrl = createFeedsController(data.feeds, () => renderFeeds());
    [{ id: 'all', title: '四栏总览' }, ...data.feeds].forEach((t) => {
      pivot.appendChild(el('button', {
        type: 'button',
        className: `fl-pivot-tab ${t.id === 'all' ? 'is-active' : ''}`,
        dataset: { tabId: t.id },
        text: t.title,
        onClick: () => selectTab(t.id)
      }));
    });
    renderFeeds();
    mount.appendChild(el('section', { className: 'fl-card' }, [pivot, grid]));
  }

  const catTones = ['azure', 'teal', 'indigo', 'violet', 'emerald', 'amber'];
  data.categories.forEach((cat, idx) => {
    const exp = el('section', { className: 'fl-expander' }, [
      el('button', { type: 'button', className: 'fl-expander-head', onClick: () => exp.classList.toggle('is-collapsed') }, [
        el('span', { style: 'display:inline-flex;align-items:center;gap:9px;' }, [
          toneTile('grid', catTones[idx % catTones.length], 'fl-tone-sm'),
          el('span', { text: cat.title }),
          el('span', { className: 'fl-badge fl-badge-neutral', text: String(cat.boards.length) })
        ]),
        el('span', { className: 'fl-expander-chev', html: icon('chevron_down') })
      ]),
      el('div', { className: 'fl-expander-body' }, [el('div', { className: 'fl-board-grid' }, cat.boards.map(renderBoardCard))])
    ]);
    mount.appendChild(exp);
  });

  if (data.friendLinks.length) {
    mount.appendChild(el('section', { className: 'fl-card' }, [
      el('div', { text: '友情链接', style: 'font-weight:600;margin-bottom:8px;' }),
      el('div', { className: 'fl-sub-wrap' }, data.friendLinks.map((f) => el('a', { className: 'fl-sub-chip', href: f.href, target: '_blank', rel: 'noopener', text: f.name })))
    ]));
  }
}

function renderForumHeader(mount, crumbsInfo, isWall) {
  const hdr = extractForumHeaderData(document, crumbsInfo, isWall);
  const actions = el('div', { style: 'display:flex;flex-wrap:wrap;align-items:center;gap:6px;' });
  if (hdr.listHref && hdr.wallHref) {
    actions.appendChild(el('a', { className: `fl-btn ${!isWall ? 'fl-btn-accent' : ''}`, href: hdr.listHref, html: `${icon('list')}<span>列表</span>` }));
    actions.appendChild(el('a', { className: `fl-btn ${isWall ? 'fl-btn-accent' : ''}`, href: hdr.wallHref, html: `${icon('grid')}<span>图墙</span>` }));
  }
  if (hdr.shortcutOrigA || hdr.shortcutFid) {
    actions.appendChild(el('button', { type: 'button', className: 'fl-btn', html: `${icon('star')}<span>收藏版块</span>`, onClick: () => toggleForumShortcut(hdr.shortcutFid, hdr.shortcutOrigA, { onNotify: showToast }) }));
  }
  if (hdr.rssHref) actions.appendChild(el('a', { className: 'fl-icon-btn', href: hdr.rssHref, target: '_blank', title: 'RSS', html: icon('rss') }));
  if (hdr.postHref) actions.appendChild(el('a', { className: 'fl-btn fl-btn-accent', href: hdr.postHref, html: `${icon('edit')}<span>发布新帖</span>` }));

  mount.appendChild(el('section', { className: 'fl-hero fl-reveal' }, [
    el('div', {}, [el('h1', { className: 'fl-hero-title', text: hdr.title }), el('p', { className: 'fl-hero-sub', text: isWall ? 'WinUI 3 图墙视图' : 'WinUI 3 主题列表' })]),
    actions
  ]));

  if (hdr.noticeEl) {
    const exp = el('section', { className: `fl-expander ${store.get('collapseNoticeByDefault') ? 'is-collapsed' : ''}` }, [
      el('button', { type: 'button', className: 'fl-expander-head', onClick: () => exp.classList.toggle('is-collapsed') }, [
        el('span', { style: 'display:inline-flex;align-items:center;gap:8px;', html: `${icon('campaign')}<span>版块公告与发帖规范</span>` }),
        el('span', { className: 'fl-expander-chev', html: icon('chevron_down') })
      ]),
      el('div', { className: 'fl-expander-body fl-post-body' }, [hdr.noticeEl])
    ]);
    mount.appendChild(exp);
  }

  if (hdr.subForums.length) {
    const exp = el('section', { className: 'fl-expander' }, [
      el('button', { type: 'button', className: 'fl-expander-head', onClick: () => exp.classList.toggle('is-collapsed') }, [
        el('span', { style: 'display:inline-flex;align-items:center;gap:8px;', html: `${icon('forum')}<span>子版块 (${hdr.subForums.length})</span>` }),
        el('span', { className: 'fl-expander-chev', html: icon('chevron_down') })
      ]),
      el('div', { className: 'fl-expander-body' }, [el('div', { className: 'fl-board-grid' }, hdr.subForums.map(renderBoardCard))])
    ]);
    mount.appendChild(exp);
  }

  if (hdr.filterChips.length || hdr.sortForm) {
    const row = el('div', { className: 'fl-toolbar-row' });
    row.appendChild(el('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;' }, hdr.filterChips.map((c) => el('a', { className: `fl-btn ${c.active ? 'fl-btn-accent' : ''}`, href: c.href, text: c.text }))));
    if (hdr.sortForm) {
      const bar = el('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;' });
      qsa('select', hdr.sortForm).forEach((origSel) => {
        const sel = el('select', { className: 'fl-select', name: origSel.name });
        qsa('option', origSel).forEach((opt) => { const o = el('option', { value: opt.value, text: opt.textContent }); if (opt.selected) o.selected = true; sel.appendChild(o); });
        sel.addEventListener('change', () => { origSel.value = sel.value; hdr.sortForm.submit(); });
        bar.appendChild(sel);
      });
      if (hdr.readlogBtn) bar.appendChild(el('button', { type: 'button', className: 'fl-btn', html: `${icon('history')}<span>浏览记录</span>`, onClick: () => hdr.readlogBtn.click() }));
      row.appendChild(bar);
    }
    mount.appendChild(row);
  }
}

export function renderThreadListPage(mount, crumbsInfo) {
  renderForumHeader(mount, crumbsInfo, false);
  const data = extractThreadListData(document, SHELL_SEL);
  const topPag = renderPagination(data.pagination);
  if (topPag) mount.appendChild(topPag);

  if (data.pinned.length) {
    const collapsed = data.normals.length > 0 && store.get('collapsePinnedByDefault');
    const exp = el('section', { className: `fl-expander ${collapsed ? 'is-collapsed' : ''}` }, [
      el('button', { type: 'button', className: 'fl-expander-head', onClick: () => exp.classList.toggle('is-collapsed') }, [
        el('span', { style: 'display:inline-flex;align-items:center;gap:8px;', html: `${icon('push_pin')}<span>置顶与公告 (${data.pinned.length})</span>` }),
        el('span', { className: 'fl-expander-chev', html: icon('chevron_down') })
      ]),
      el('div', { className: 'fl-expander-body', style: 'padding:0;' }, [el('div', {}, data.pinned.map(renderThreadRow))])
    ]);
    mount.appendChild(exp);
  }

  if (data.normals.length) {
    mount.appendChild(el('section', { className: 'fl-list-box' }, data.normals.map(renderThreadRow)));
  } else if (data.pinned.length && data.nextPageHref) {
    mount.appendChild(el('div', { className: 'fl-card', style: 'display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;' }, [
      el('span', { text: '第 1 页仅包含置顶与公告帖。' }),
      el('a', { className: 'fl-btn fl-btn-accent', href: data.nextPageHref, text: '前往第 2 页 →' })
    ]));
  } else if (!data.pinned.length) {
    mount.appendChild(el('div', { className: 'fl-card', text: '当前版块暂无主题帖。' }));
  }

  const botPag = renderPagination(data.pagination);
  if (botPag) mount.appendChild(botPag);
  return data.pagination;
}

export function renderThreadWallPage(mount, crumbsInfo) {
  renderForumHeader(mount, crumbsInfo, true);
  const data = extractThreadWallData(document, SHELL_SEL);
  if (data.pinned.length) {
    const exp = el('section', { className: `fl-expander ${store.get('collapsePinnedByDefault') ? 'is-collapsed' : ''}` }, [
      el('button', { type: 'button', className: 'fl-expander-head', onClick: () => exp.classList.toggle('is-collapsed') }, [
        el('span', { style: 'display:inline-flex;align-items:center;gap:8px;', html: `${icon('push_pin')}<span>置顶主题 (${data.pinned.length})</span>` }),
        el('span', { className: 'fl-expander-chev', html: icon('chevron_down') })
      ]),
      el('div', { className: 'fl-expander-body', style: 'padding:0;' }, [el('div', {}, data.pinned.map(renderThreadRow))])
    ]);
    mount.appendChild(exp);
  }

  const grid = el('section', { className: `fl-wall-grid ${store.get('wallAspect') === 'contain' ? 'is-contain' : ''}` });
  const bar = el('div', { style: 'display:flex;gap:6px;' });
  [{ v: 'cover', l: '裁剪填充' }, { v: 'contain', l: '完整比例' }].forEach(({ v, l }) => {
    const btn = el('button', {
      type: 'button', className: `fl-btn ${store.get('wallAspect') === v ? 'fl-btn-accent' : ''}`, text: l,
      onClick: () => { store.set('wallAspect', v); grid.classList.toggle('is-contain', v === 'contain'); qsa('button', bar).forEach((b) => b.classList.toggle('fl-btn-accent', b === btn)); }
    });
    bar.appendChild(btn);
  });
  mount.appendChild(el('div', { className: 'fl-toolbar-row' }, [el('strong', { text: `资源图墙 (${data.cards.length})`, style: 'font-size:13px;color:var(--fl-text-secondary);' }), bar]));

  const topPag = renderPagination(data.pagination);
  if (topPag) mount.appendChild(topPag);

  data.cards.forEach((c) => {
    grid.appendChild(el('article', { className: 'fl-wall-card', dataset: { filterText: c.filterText } }, [
      el('div', { className: 'fl-wall-media' }, [
        c.isNoImg
          ? el('div', { style: 'height:100%;display:flex;align-items:center;justify-content:center;color:var(--fl-text-tertiary);font-size:12px;', text: '暂无封面' })
          : el('a', { href: c.href, target: '_blank' }, [el('img', { src: c.imgSrc, loading: 'lazy', referrerpolicy: 'no-referrer', alt: c.parsed.clean })]),
        el('div', { className: 'fl-wall-overlay' }, [
          !c.isNoImg ? el('button', { type: 'button', className: 'fl-wall-float', html: icon('zoom_in'), onClick: (e) => { e.preventDefault(); Lightbox.open(data.wallImages, c.imgIndex); } }) : null,
          c.tid ? el('button', { type: 'button', className: 'fl-wall-float', html: icon('bookmark'), onClick: (e) => { e.preventDefault(); favorThread(c.tid, { onNotify: showToast }); } }) : null
        ])
      ]),
      el('div', { className: 'fl-wall-body' }, [
        c.parsed.tags.length ? el('div', { style: 'display:flex;flex-wrap:wrap;gap:4px;' }, renderTags(c.parsed.tags.slice(0, 4))) : null,
        el('a', { className: 'fl-wall-title', href: c.href, target: '_blank', text: c.parsed.clean }),
        el('div', { className: 'fl-wall-foot' }, [
          c.authorName ? el('a', { href: c.authorHref, target: '_blank', text: c.authorName }) : el('span'),
          el('span', { text: `${c.statsStr ? `${c.statsStr} · ` : ''}${c.dateStr}` })
        ])
      ])
    ]));
  });
  mount.appendChild(grid);
  const botPag = renderPagination(data.pagination);
  if (botPag) mount.appendChild(botPag);
  return data.pagination;
}

export function renderReadPage(mount) {
  const data = extractReadData(document, SHELL_SEL);

  // Sticky Contextual WinUI 3 CommandBar
  const fontWrap = el('div', { style: 'display:inline-flex;gap:3px;' });
  const fontBtns = [];
  [{ k: 'small', l: '小' }, { k: 'medium', l: '中' }, { k: 'large', l: '大' }].forEach(({ k, l }) => {
    const btn = el('button', {
      type: 'button', className: `fl-btn ${store.get('fontSize') === k ? 'fl-btn-accent' : 'fl-btn-subtle'}`, dataset: { val: k }, text: l,
      onClick: () => { store.set('fontSize', k); applyThemeAttrs(); }
    });
    fontBtns.push(btn);
    fontWrap.appendChild(btn);
  });
  store.onChange((_, key) => {
    if (key === 'fontSize' || key === '*') {
      const cur = store.get('fontSize');
      fontBtns.forEach((b) => { b.className = `fl-btn ${b.dataset.val === cur ? 'fl-btn-accent' : 'fl-btn-subtle'}`; });
    }
  });

  mount.appendChild(el('div', { className: 'fl-commandbar', role: 'toolbar', 'aria-label': '帖子命令栏' }, [
    el('div', { style: 'display:flex;flex-wrap:wrap;gap:4px;align-items:center;' }, [
      data.prevThreadHref ? el('a', { className: 'fl-btn fl-btn-subtle', href: data.prevThreadHref, html: `${icon('chevron_left')}<span>上一主题</span>` }) : null,
      data.nextThreadHref ? el('a', { className: 'fl-btn fl-btn-subtle', href: data.nextThreadHref, html: `<span>下一主题</span>${icon('chevron_right')}` }) : null,
      data.opOnlyHref ? el('a', { className: 'fl-btn fl-btn-subtle', href: data.opOnlyHref, html: `${icon('eye')}<span>只看楼主</span>` }) : null,
      data.tid ? el('button', { type: 'button', className: 'fl-btn fl-btn-subtle', html: `${icon('bookmark')}<span>收藏</span>`, onClick: () => favorThread(data.tid, { onNotify: showToast }) }) : null,
      el('button', {
        type: 'button',
        className: 'fl-btn fl-btn-subtle',
        html: `${icon('copy')}<span>复制链接</span>`,
        onClick: async () => {
          const ok = await copyText(location.href);
          showToast(ok ? '已复制帖子链接' : '复制失败，请手动复制地址栏');
        }
      }),
      data.printHref ? el('a', { className: 'fl-icon-btn', href: data.printHref, title: '打印', html: icon('print') }) : null
    ]),
    el('div', { style: 'display:flex;align-items:center;gap:6px;flex-wrap:wrap;' }, [
      fontWrap,
      data.replyPageHref ? el('a', { className: 'fl-btn fl-btn-accent', href: data.replyPageHref, html: `${icon('reply')}<span>高级回复</span>` }) : null,
      data.newPostHref ? el('a', { className: 'fl-btn', href: data.newPostHref, html: `${icon('edit')}<span>发新帖</span>` }) : null
    ])
  ]));

  mount.appendChild(el('section', { className: 'fl-card', style: 'display:flex;flex-direction:column;gap:8px;' }, [
    data.parsedTitle.tags.length ? el('div', { style: 'display:flex;flex-wrap:wrap;gap:5px;' }, renderTags(data.parsedTitle.tags)) : null,
    el('h1', { className: 'fl-hero-title', style: 'font-size:clamp(18px,2.1vw,22px);line-height:1.35;', text: data.rawTitle })
  ]));

  const topPag = renderPagination(data.pagination);
  if (topPag) mount.appendChild(topPag);

  const authorPop = el('div', { className: 'fl-popover', id: 'sp-fl2-author-pop' });
  document.body.appendChild(authorPop);

  const list = el('div', { className: 'fl-post-list' });
  data.floors.forEach((f) => {
    f.floorImages.forEach(({ img, imgIdx }) => {
      img.removeAttribute('width'); img.removeAttribute('height'); img.removeAttribute('onload'); img.removeAttribute('onclick');
      img.addEventListener('click', (e) => { e.preventDefault(); Lightbox.open(data.allImages, imgIdx); });
    });

    f.buyBlocks.forEach((b) => {
      if (!b.hasBuyAction) {
        b.node.replaceWith(el('div', { className: 'fl-buy-card is-unlocked' }, [
          el('div', {}, [el('strong', { text: '资源已解锁 · 已购买' }), el('div', { text: b.text, style: 'font-size:12.5px;color:var(--fl-text-secondary);' })]),
          el('span', { className: 'fl-badge fl-badge-primary', text: '已购买' })
        ]));
      } else {
        b.node.replaceWith(el('div', { className: 'fl-buy-card' }, [
          el('div', {}, [el('strong', { text: '付费资源内容' }), el('div', { text: b.text, style: 'font-size:12.5px;color:var(--fl-text-secondary);' })]),
          el('button', {
            type: 'button', className: 'fl-btn fl-btn-accent', html: `${icon('coins')}<span>${escapeHtml(b.origBtn?.value || '购买主题')}</span>`,
            onClick: () => {
              const m = b.onclickCode.match(/location\.href\s*=\s*['"]([^'"]+)['"]/);
              if (m) location.href = m[1];
              else b.origBtn?.click();
            }
          })
        ]));
      }
    });

    const avatarBtn = el('button', {
      type: 'button', className: 'fl-avatar-btn', title: '查看作者信息',
      onClick: (e) => {
        e.stopPropagation();
        authorPop.innerHTML = '';
        authorPop.appendChild(el('div', { text: f.authorName, style: 'font-weight:700;font-size:14.5px;margin-bottom:6px;' }));
        if (f.showFace) {
          const stats = htmlToLines(f.showFace).filter((l) => /^(UID|发帖|SP币|注册时间):/i.test(l));
          if (stats.length) authorPop.appendChild(el('div', { style: 'display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px;' }, stats.map((s) => el('span', { className: 'fl-badge fl-badge-neutral', text: s }))));
          qsa('.listread li a', f.showFace).forEach((actA) => {
            authorPop.appendChild(el('button', {
              type: 'button', className: 'fl-menu-item', text: actA.parentElement?.getAttribute('title') || actA.textContent.trim(),
              onClick: () => { closeAllPopovers(); const h = actA.getAttribute('href'); if (h && !h.startsWith('javascript:')) window.open(h, '_blank'); else actA.click(); }
            }));
          });
        } else if (f.authorHref) {
          authorPop.appendChild(el('a', { className: 'fl-menu-item', href: f.authorHref, target: '_blank', text: '访问作者主页' }));
        }
        openPopoverNear(authorPop, avatarBtn);
      }
    }, [el('img', { src: f.avatarSrc || 'images/face/none.gif', alt: f.authorName, referrerpolicy: 'no-referrer' })]);

    list.appendChild(el('article', { className: `fl-post-card ${f.isOP ? 'is-op' : ''}`, id: `sp-floor-${f.anchorName}` }, [
      el('header', { className: 'fl-post-head' }, [
        el('div', { style: 'display:flex;align-items:center;gap:10px;' }, [
          avatarBtn,
          el('div', {}, [
            el('div', { style: 'display:flex;align-items:center;gap:6px;' }, [
              f.authorHref ? el('a', { href: f.authorHref, target: '_blank', text: f.authorName, style: 'font-weight:700;' }) : el('strong', { text: f.authorName }),
              f.isOP ? el('span', { className: 'fl-badge fl-badge-primary', text: '楼主' }) : null
            ]),
            el('div', { text: `${f.timeText}${f.bianjiText ? ` · ${f.bianjiText}` : ''}`, style: 'font-size:12px;color:var(--fl-text-secondary);' })
          ])
        ]),
        el('span', { className: 'fl-badge fl-badge-neutral', text: f.floorText })
      ]),
      createReplyBanner(f.replyTarget, data.floors, 'fl-reply-banner', icon('reply')),
      el('div', { className: 'fl-post-body' }, [f.contentBox]),
      f.markEl ? el('div', { style: 'margin:0 20px 12px;padding:10px 12px;border-radius:6px;background:var(--fl-subtle);font-size:12.5px;' }, [f.markEl]) : null,
      f.commentEl ? el('div', { style: 'margin:0 20px 12px;padding:10px 12px;border-radius:6px;background:var(--fl-subtle);font-size:12.5px;' }, [f.commentEl]) : null,
      el('footer', { className: 'fl-post-foot' }, [
        el('div', { style: 'display:flex;gap:5px;flex-wrap:wrap;' }, [
          f.replyOrigA ? el('button', {
            type: 'button',
            className: 'fl-btn',
            html: `${icon('reply')}<span>回复</span>`,
            onClick: () => triggerFloorReply(f, data.quickReplyForm, qs('#sp-fl2-qreply'), { onNotify: showToast, onTarget: qreplyTarget.update })
          }) : null,
          createActionLink(f.quoteOrigA, 'fl-btn fl-btn-subtle', `${icon('quote')}<span>引用</span>`),
          f.editHref ? el('a', { className: 'fl-btn', href: f.editHref, html: `${icon('edit')}<span>编辑</span>` }) : null,
          ...(f.bianjiActions || []).map((act) => createActionLink(act.origA, 'fl-btn fl-btn-subtle', '', act.text)),
          f.favorOrigA ? el('button', { type: 'button', className: 'fl-btn fl-btn-subtle', html: `${icon('bookmark')}<span>收藏</span>`, onClick: () => favorThread(data.tid, { onNotify: showToast }) }) : null
        ]),
        el('div', { style: 'display:flex;gap:5px;align-items:center;' }, [
          f.onlyAuthorHref ? el('a', { className: 'fl-sub-chip', href: f.onlyAuthorHref, text: '只看该作者' }) : null,
          ...f.peacemakers.map((pm) => { pm.classList.add('fl-sub-chip'); return pm; })
        ])
      ])
    ]));
  });
  mount.appendChild(list);

  const botPag = renderPagination(data.pagination);
  if (botPag) mount.appendChild(botPag);

  const qreplyTarget = createQreplyTargetBar(data.quickReplyForm, { barCls: 'fl-qreply-target', btnCls: 'fl-icon-btn', closeIconHtml: icon('close') });

  if (data.quickReplyForm) {
    const ta = qs('textarea', data.quickReplyForm);
    ta?.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        data.quickReplyForm.requestSubmit?.() || data.quickReplyForm.submit();
      }
    });
    mount.appendChild(el('section', { className: 'fl-native-host', id: 'sp-fl2-qreply' }, [
      el('div', { style: 'display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;' }, [
        el('strong', { text: '快速回复', style: 'font-size:15px;' }),
        el('span', { className: 'fl-kbd', text: 'Ctrl/⌘ + Enter 提交' })
      ]),
      qreplyTarget.bar,
      data.quickReplyForm
    ]));
  }
  requestAnimationFrame(() => scrollToHashFloor());
  window.addEventListener('hashchange', () => scrollToHashFloor());
  return data.pagination;
}

export function renderPostPage(mount, crumbsInfo) {
  const data = extractPostData(document, crumbsInfo);
  if (!data.form) { renderGenericPage(mount); return; }
  mount.appendChild(el('section', { className: 'fl-hero' }, [
    el('div', {}, [el('h1', { className: 'fl-hero-title', text: data.forumName ? `${data.modeTitle} · ${data.forumName}` : data.modeTitle })]),
    el('a', { className: 'fl-btn', href: data.backHref, html: `${icon('chevron_left')}<span>返回版块</span>` })
  ]));
  if (data.postRuleEl) mount.appendChild(el('div', { className: 'fl-infobar' }, [data.postRuleEl]));
  const card = el('section', { className: 'fl-native-host' }, [data.form]);
  if (data.previewForm) card.appendChild(data.previewForm);
  mount.appendChild(card);
}

export function renderUserPage(mount, userCtx) {
  const data = extractUserSpaceData(document, userCtx);
  const honorRow = el('div', { style: 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:4px;font-size:12.5px;color:var(--fl-text-secondary);' });
  if (data.honorEl) honorRow.appendChild(data.honorEl);
  if (data.setHonorEl) { data.setHonorEl.classList.add('fl-sub-chip'); honorRow.appendChild(data.setHonorEl); }

  mount.appendChild(el('section', { className: 'fl-hero' }, [
    el('div', { style: 'display:flex;align-items:center;gap:14px;' }, [
      el('img', { src: data.avatarSrc, alt: data.profileName, referrerpolicy: 'no-referrer', style: 'width:64px;height:64px;border-radius:10px;object-fit:cover;border:1px solid var(--fl-stroke-strong);' }),
      el('div', {}, [
        el('h1', { className: 'fl-hero-title', text: data.profileName }),
        honorRow,
        el('div', { style: 'display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;' }, data.statLines.map((l) => el('span', { className: 'fl-badge fl-badge-neutral', text: l })))
      ])
    ]),
    el('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;' }, data.actions.map((a) => el('a', { className: 'fl-btn', href: a.href, text: a.text })))
  ]));

  if (data.tabs.length) {
    const pivot = el('div', { className: 'fl-pivot' }, [
      el('span', { className: 'fl-pivot-ink' }),
      ...data.tabs.map((t) => el('a', { className: `fl-pivot-tab ${t.active ? 'is-active' : ''}`, href: t.href, text: t.text }))
    ]);
    mount.appendChild(pivot);
    attachPivotInk(pivot);
  }

  if (data.uMain && data.uSide) {
    mount.appendChild(el('div', { className: 'fl-u-grid' }, [el('div', { className: 'fl-native-host' }, [data.uMain]), el('div', { className: 'fl-native-host' }, [data.uSide])]));
  } else if (data.uProfileMain || data.uProfileSide) {
    mount.appendChild(el('div', { className: data.uProfileSide ? 'fl-u-grid' : '' }, [
      data.uProfileMain ? el('div', { className: 'fl-native-host' }, [data.uProfileMain]) : null,
      data.uProfileSide ? el('div', { className: 'fl-native-host' }, [data.uProfileSide]) : null
    ]));
  } else if (data.uMain || data.uContent) {
    mount.appendChild(el('div', { className: 'fl-native-host' }, [data.uMain || data.uContent]));
  } else renderGenericPage(mount);
}

export function renderSettingsCenterPage(mount, crumbsInfo, routeType) {
  const data = extractSettingsCenterData(document, crumbsInfo, routeType);
  mount.appendChild(el('section', { className: 'fl-hero' }, [
    el('div', {}, [el('h1', { className: 'fl-hero-title', text: data.title }), el('p', { className: 'fl-hero-sub', text: data.desc })]),
    el('a', { className: 'fl-btn fl-btn-accent', href: data.actionHref, text: data.actionLabel })
  ]));
  const host = el('div', { className: 'fl-native-host' });
  if (data.contentWrap) host.appendChild(data.contentWrap); else renderGenericPage(host);
  if (data.menuItems.length) {
    mount.appendChild(el('div', { className: 'fl-settings-grid' }, [
      el('aside', { className: 'fl-settings-nav' }, data.menuItems.map((m) => el('a', { className: m.active ? 'is-active' : '', href: m.href, text: m.text }))),
      host
    ]));
  } else mount.appendChild(host);
}

export function renderTasksPage(mount) {
  const data = extractTasksData(document);
  mount.appendChild(el('section', { className: 'fl-hero' }, [
    el('div', {}, [el('h1', { className: 'fl-hero-title', text: '社区论坛任务' }), el('p', { className: 'fl-hero-sub', text: data.introLines[0] || '完成社区指定任务领取 SP 币奖励' })]),
    data.opsTabs.length ? el('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;' }, data.opsTabs.map((t) => el('a', { className: `fl-btn ${t.active ? 'fl-btn-accent' : ''}`, href: t.href, text: t.text }))) : null
  ]));
  if (data.tasks.length) {
    mount.appendChild(el('section', { className: 'fl-task-grid' }, data.tasks.map((t) => {
      const actionHost = el('div', { style: 'display:inline-flex;align-items:center;' });
      if (t.actionCell) while (t.actionCell.firstChild) actionHost.appendChild(t.actionCell.firstChild);
      return el('article', { className: 'fl-task-card fl-reveal', dataset: { filterText: t.filterText } }, [
        el('div', { style: 'display:flex;align-items:flex-start;gap:10px;' }, [
          el('div', { style: 'width:46px;height:46px;border-radius:8px;background:var(--fl-subtle);display:flex;align-items:center;justify-content:center;flex-shrink:0;', html: t.iconSrc ? `<img src="${escapeHtml(t.iconSrc)}" alt="" style="width:36px;height:36px;object-fit:contain;">` : icon('task') }),
          el('div', { style: 'min-width:0;' }, [
            el('strong', { text: t.title, style: 'font-size:14.5px;' }),
            el('div', { style: 'display:flex;flex-wrap:wrap;gap:5px;margin-top:4px;' }, [
              t.popularity ? el('span', { className: 'fl-badge fl-badge-neutral', text: t.popularity }) : null,
              t.validity ? el('span', { className: 'fl-badge fl-badge-primary', text: t.validity }) : null
            ])
          ])
        ]),
        t.descText ? el('div', { text: t.descText, style: 'font-size:12.5px;color:var(--fl-text-secondary);' }) : null,
        el('div', { style: 'display:flex;align-items:center;justify-content:space-between;margin-top:auto;padding-top:8px;border-top:1px solid var(--fl-stroke);' }, [
          t.rewardText ? el('span', { className: 'fl-badge fl-badge-warn', html: `${icon('coins')}<span>${escapeHtml(t.rewardText)}</span>` }) : el('span'),
          actionHost
        ])
      ]);
    })));
  } else mount.appendChild(el('div', { className: 'fl-card', text: data.emptyText || '当前分类暂无任务。' }));
}

export function renderSearchPage(mount) {
  mount.appendChild(el('section', { className: 'fl-hero' }, [el('div', {}, [el('h1', { className: 'fl-hero-title', text: '全站高级搜索' }), el('p', { className: 'fl-hero-sub', text: '也可随时按 Ctrl+K / / 聚焦顶部 AutoSuggestBox' })])]));
  const form = qs('form[name="sF"]');
  if (form) {
    const kw = new URLSearchParams(location.search).get('keyword');
    const kwInp = qs('input[name="keyword"]', form);
    if (kw && kwInp && !kwInp.value) kwInp.value = kw;
    mount.appendChild(el('section', { className: 'fl-native-host' }, [form]));
  } else renderGenericPage(mount);
}

export function renderSearchResultsPage(mount, crumbsInfo) {
  const data = extractSearchResultsData(document, crumbsInfo, SHELL_SEL);
  mount.appendChild(el('section', { className: 'fl-hero' }, [
    el('div', {}, [el('h1', { className: 'fl-hero-title', text: `${data.title} (${data.rows.length})` })]),
    el('a', { className: 'fl-btn', href: 'search.php', html: `${icon('search')}<span>高级搜索</span>` })
  ]));
  const topPag = renderPagination(data.pagination);
  if (topPag) mount.appendChild(topPag);
  if (data.rows.length) {
    mount.appendChild(el('section', { className: 'fl-list-box' }, data.rows.map((r) => el('article', { className: 'fl-thread-row', dataset: { filterText: r.filterText } }, [
      el('div', { className: `fl-thread-status is-${r.statusTone}`, html: icon(r.statusIcon) }),
      el('div', { className: 'fl-thread-main' }, [
        el('div', { className: 'fl-thread-title-line' }, [
          r.forumName ? el('a', { className: 'fl-badge fl-badge-secondary', href: r.forumHref, text: r.forumName }) : null,
          el('a', { className: 'fl-thread-title', href: r.href, target: '_blank', text: r.parsed.clean }),
          ...renderTags(r.parsed.tags.slice(0, 3))
        ]),
        el('div', { className: 'fl-thread-meta' }, [r.authorName ? el('span', { text: `作者: ${r.authorName}` }) : null, r.lastInfo ? el('span', { text: `· ${r.lastInfo}` }) : null])
      ]),
      el('div', { className: 'fl-thread-stats' }, [el('span', { className: 'fl-badge fl-badge-primary', text: `回复 ${r.replies}` }), r.views ? el('span', { className: 'fl-badge fl-badge-neutral', text: `人气 ${r.views}` }) : null])
    ]))));
  } else mount.appendChild(el('div', { className: 'fl-card', text: '未找到符合条件的主题帖。' }));
  const botPag = renderPagination(data.pagination);
  if (botPag) mount.appendChild(botPag);
  return data.pagination;
}

export function renderAuthPage(mount) {
  const { form, isRegister } = extractAuthData(document);
  const card = el('section', { className: 'fl-auth-card fl-card fl-native-host' }, [
    el('div', { style: 'display:flex;align-items:center;gap:10px;' }, [
      el('span', { html: brandLogoSvg() }),
      el('h1', { className: 'fl-hero-title', text: isRegister ? '注册 南+ South Plus' : '登录 南+ South Plus' })
    ])
  ]);
  if (form) card.appendChild(form); else renderGenericPage(card);
  mount.appendChild(card);
}

export function renderRedirectPage() {
  if (qs('#sp-fl2-redirect')) return;
  const data = extractRedirectData(document);
  Array.from(document.body.children).forEach((ch) => { if (ch.tagName !== 'SCRIPT') ch.style.display = 'none'; });
  document.body.appendChild(el('div', { id: 'sp-fl2-bloom' }, [el('div', { className: 'fl-bloom-blob fl-bloom-1' }), el('div', { className: 'fl-bloom-blob fl-bloom-2' }), el('div', { className: 'fl-bloom-blob fl-bloom-3' })]));
  document.body.appendChild(el('main', { id: 'sp-fl2-redirect', className: 'fl-status-screen' }, [
    el('div', { className: 'fl-status-card fl-card' }, [
      el('div', { style: 'width:48px;height:48px;border-radius:10px;background:var(--fl-tint);color:var(--fl-accent);display:inline-flex;align-items:center;justify-content:center;', html: icon('check') }),
      el('h1', { text: data.statusTitle, style: 'margin:0;font-size:19px;' }),
      el('p', { text: data.statusSub, style: 'margin:0;font-size:13px;color:var(--fl-text-secondary);' }),
      el('div', { style: 'display:flex;gap:8px;margin-top:8px;' }, [
        el('a', { className: 'fl-btn fl-btn-accent', href: data.targetHref, text: '立即前往 →' }),
        el('a', { className: 'fl-btn', href: 'index.php', text: '返回首页' })
      ])
    ])
  ]));
}

export function renderGenericPage(mount) {
  const legacyMain = qs('#main');
  if (!legacyMain) return;
  const host = el('section', { className: 'fl-native-host' });
  while (legacyMain.firstChild) host.appendChild(legacyMain.firstChild);
  mount.appendChild(host);
}
