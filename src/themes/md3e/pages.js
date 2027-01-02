import { el, qs, qsa, escapeHtml, htmlToLines, copyText, scrollToHashFloor, triggerFloorReply, createReplyBanner, createActionLink, createQreplyTargetBar } from '../../shared/dom.js';
import { favorThread, toggleForumShortcut, createFeedsController } from '../../shared/ajax.js';
import {
  extractIndexData,
  extractForumHeaderData,
  extractThreadListData,
  extractThreadWallData,
  extractReadData,
  extractPostData,
  extractUserSpaceData,
  extractSettingsCenterData,
  extractTasksData,
  extractSearchResultsData,
  extractAuthData,
  extractRedirectData
} from '../../shared/parsers.js';
import { store, icon, applyThemeAttrs } from './state.js';
import { showSnackbar, Lightbox, renderPagination, openPopoverNear, closeAllPopovers } from './overlays.js';

const SHELL_SEL = '#sp-md3e-shell';

function renderTags(tags = []) {
  return tags.map((t) => el('span', { className: `m3-badge m3-badge-${t.tone}`, text: t.label }));
}

function renderBoardCard(b) {
  const subs = b.subs || b.nestedSubs || [];
  return el('article', {
    className: 'm3-board-card',
    dataset: { filterText: `${b.name} ${subs.map((s) => s.name).join(' ')}`.toLowerCase() }
  }, [
    el('div', { className: 'm3-board-head' }, [
      el('div', { style: 'display:flex;align-items:flex-start;gap:12px;min-width:0;' }, [
        el('div', { className: `m3-board-icon ${b.hasNew ? 'has-new' : ''}`, html: icon(b.isLocked ? 'lock' : 'forum') }),
        el('div', { style: 'min-width:0;' }, [
          el('a', { className: 'm3-board-title', href: b.href, text: b.name }),
          b.descHtml ? el('div', { className: 'm3-board-desc', html: b.descHtml }) : null
        ])
      ]),
      b.todayCount ? el('span', { className: 'm3-badge m3-badge-primary', text: `今日 +${b.todayCount}` }) : null
    ]),
    subs.length ? el('div', { className: 'm3-subforum-wrap' }, subs.map((s) => el('a', { className: 'm3-sub-chip', href: s.href, text: s.name }))) : null,
    (b.statsText || b.lastTitle || b.authOnly) ? el('div', { className: 'm3-board-foot' }, [
      el('span', { text: b.statsText || (b.authOnly ? '认证论坛' : ''), style: 'flex-shrink:0;' }),
      b.lastTitle ? el('div', { className: 'm3-board-last', title: b.lastTitle }, [
        el('a', { href: b.lastHref, text: b.lastTitle }),
        b.lastMeta ? el('span', { text: ` · ${b.lastMeta}` }) : null
      ]) : null
    ]) : null
  ]);
}

function renderThreadItem(item) {
  return el('article', {
    className: 'm3-thread-row',
    dataset: { filterText: item.filterText }
  }, [
    el('div', { className: `m3-thread-status is-${item.statusTone}`, html: icon(item.statusIcon) }),
    el('div', { className: 'm3-thread-main' }, [
      el('div', { className: 'm3-thread-title-line' }, [
        item.typeTag ? el('span', { className: 'm3-badge m3-badge-secondary', text: item.typeTag }) : null,
        el('a', { className: 'm3-thread-title', href: item.href, text: item.cleanTitle }),
        item.isNew ? el('span', { className: 'm3-badge m3-badge-danger', text: 'NEW' }) : null,
        item.hasImg ? el('span', { className: 'm3-badge m3-badge-neutral', text: '图' }) : null,
        ...renderTags(item.tags.slice(0, 4)),
        ...item.pageLinks.slice(0, 4).map((p) => el('a', { className: 'm3-tpage-chip', href: p.href, text: p.label }))
      ]),
      el('div', { className: 'm3-thread-meta' }, [
        item.authorHref ? el('a', { href: item.authorHref, text: item.authorName }) : el('span', { text: item.authorName }),
        item.dateText ? el('span', { text: `· ${item.dateText}` }) : null,
        item.lastTime ? el('span', { text: `· 最新 ${item.lastTime}${item.lastAuthor ? ` (${item.lastAuthor})` : ''}` }) : null
      ])
    ]),
    el('div', { className: 'm3-thread-stats' }, [
      el('span', { className: 'm3-badge m3-badge-primary', text: `回复 ${item.replies}` }),
      item.views ? el('span', { className: 'm3-badge m3-badge-neutral', text: `人气 ${item.views}` }) : null
    ])
  ]);
}

export function renderIndexPage(mount, userCtx) {
  const data = extractIndexData();
  const statPills = [
    userCtx.statsToday && `今日 ${userCtx.statsToday}`,
    userCtx.statsYesterday && `昨日 ${userCtx.statsYesterday}`,
    userCtx.statsMax && `最高日 ${userCtx.statsMax}`,
    userCtx.statsTotal,
    userCtx.onlineText
  ].filter(Boolean);

  mount.appendChild(el('section', { className: 'm3-hero' }, [
    el('div', {}, [
      el('h1', { className: 'm3-hero-title', text: '南+ South Plus' }),
      el('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;' }, statPills.map((s) =>
        el('span', { className: 'm3-badge m3-badge-neutral', text: s })
      ))
    ]),
    el('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;' }, [
      el('a', { className: 'm3-btn m3-btn-sm m3-btn-filled', href: 'search2.php?orderway-postdate-asc-desc-newatc-1.html', html: `${icon('bolt')}<span>最新帖子</span>` }),
      el('a', { className: 'm3-btn m3-btn-sm m3-btn-tonal', href: 'job.php?action-sign.html', html: `${icon('check')}<span>标记已读</span>` }),
      el('a', { className: 'm3-btn m3-btn-sm m3-btn-outlined', href: 'plugin.php?H_name-tasks.html', html: `${icon('task')}<span>社区任务</span>` })
    ])
  ]));

  if (data.notices.length) {
    mount.appendChild(el('div', { className: 'm3-notice-strip' }, [
      el('span', { html: icon('campaign') }),
      el('strong', { text: '站点公告' }),
      el('div', { className: 'm3-notice-items' }, data.notices.map((n) => el('a', { href: n.href, text: n.text })))
    ]));
  }

  if (data.feeds.length) {
    const segBar = el('div', { className: 'm3-segmented' });
    const feedGrid = el('div', { className: 'm3-feeds-grid' });
    let activeTab = 'all';

    const selectTab = (id) => {
      activeTab = id;
      qsa('.m3-seg-btn', segBar).forEach((b) => b.classList.toggle('is-active', b.dataset.tabId === id));
      renderFeeds();
    };

    const feedCtrl = createFeedsController(data.feeds, () => renderFeeds());

    const renderFeeds = () => {
      feedGrid.innerHTML = '';
      const visible = activeTab === 'all' ? data.feeds : data.feeds.filter((f) => f.id === activeTab);
      visible.forEach((f) => {
        const items = feedCtrl.getItems(f.id, activeTab === 'all' ? 5 : 16);
        feedGrid.appendChild(el('div', { className: 'm3-feed-col' }, [
          el('div', { className: 'm3-feed-col-title' }, [
            el('span', { text: f.title }),
            activeTab !== 'all' ? el('a', { href: f.boardHref, text: '进入版块 →', style: 'font-size:12px;font-weight:600;' }) : null
          ]),
          ...items.map((it, idx) => el('a', { className: 'm3-feed-link', href: it.href, target: '_blank', title: it.title }, [
            el('span', { className: 'm3-feed-rank', text: String(idx + 1) }),
            el('span', { className: 'm3-feed-link-text', text: it.title })
          ])),
          activeTab === 'all' ? el('div', { className: 'm3-feed-more' }, [
            el('button', { type: 'button', className: 'm3-feed-more-btn', text: '展开更多 ›', onClick: () => selectTab(f.id) })
          ]) : null
        ]));
      });
    };

    [{ id: 'all', title: '全部看板' }, ...data.feeds].forEach((t) => {
      segBar.appendChild(el('button', {
        type: 'button',
        className: `m3-seg-btn ${t.id === 'all' ? 'is-active' : ''}`,
        dataset: { tabId: t.id },
        text: t.title,
        onClick: () => selectTab(t.id)
      }));
    });
    renderFeeds();

    mount.appendChild(el('section', { className: 'm3-card' }, [
      el('div', { className: 'm3-feeds-head' }, [
        el('strong', { text: '实时动态聚合', style: 'font-family:var(--md-font-brand);font-size:16px;font-weight:700;' }),
        segBar
      ]),
      feedGrid
    ]));
  }

  data.categories.forEach((cat) => {
    const acc = el('section', { className: 'm3-accordion' }, [
      el('button', { type: 'button', className: 'm3-accordion-head', onClick: () => acc.classList.toggle('is-collapsed') }, [
        el('span', { text: `${cat.title} (${cat.boards.length})` }),
        el('span', { className: 'm3-accordion-chev', html: icon('chevron_down') })
      ]),
      el('div', { className: 'm3-accordion-body' }, [
        el('div', { className: 'm3-cat-grid' }, cat.boards.map(renderBoardCard))
      ])
    ]);
    mount.appendChild(acc);
  });

  if (data.friendLinks.length) {
    mount.appendChild(el('section', { className: 'm3-card' }, [
      el('div', { text: '友情链接', style: 'font-weight:700;margin-bottom:8px;' }),
      el('div', { className: 'm3-subforum-wrap' }, data.friendLinks.map((f) =>
        el('a', { className: 'm3-chip', href: f.href, target: '_blank', rel: 'noopener', text: f.name })
      ))
    ]));
  }
}

function renderForumHeader(mount, crumbsInfo, isWall) {
  const hdr = extractForumHeaderData(document, crumbsInfo, isWall);
  const actions = el('div', { style: 'display:flex;flex-wrap:wrap;align-items:center;gap:8px;' });

  if (hdr.listHref && hdr.wallHref) {
    actions.appendChild(el('div', { className: 'm3-segmented' }, [
      el('a', { className: `m3-seg-btn ${!isWall ? 'is-active' : ''}`, href: hdr.listHref, html: `${icon('list')}<span>列表</span>` }),
      el('a', { className: `m3-seg-btn ${isWall ? 'is-active' : ''}`, href: hdr.wallHref, html: `${icon('grid')}<span>图墙</span>` })
    ]));
  }
  if (hdr.shortcutOrigA || hdr.shortcutFid) {
    actions.appendChild(el('button', {
      type: 'button',
      className: 'm3-btn m3-btn-sm m3-btn-tonal',
      html: `${icon('star')}<span>收藏版块</span>`,
      onClick: () => toggleForumShortcut(hdr.shortcutFid, hdr.shortcutOrigA, { onNotify: showSnackbar })
    }));
  }
  if (hdr.rssHref) {
    actions.appendChild(el('a', { className: 'm3-icon-btn is-tonal', href: hdr.rssHref, target: '_blank', title: 'RSS', html: icon('rss') }));
  }
  if (hdr.postHref) {
    actions.appendChild(el('a', { className: 'm3-btn m3-btn-sm m3-btn-filled', href: hdr.postHref, html: `${icon('edit')}<span>发布新帖</span>` }));
  }

  mount.appendChild(el('section', { className: 'm3-hero' }, [
    el('div', {}, [
      el('h1', { className: 'm3-hero-title', text: hdr.title }),
      el('p', { className: 'm3-hero-sub', text: isWall ? 'MD3E 图墙画廊视图' : 'MD3E 主题列表视图' })
    ]),
    actions
  ]));

  if (hdr.noticeEl) {
    const acc = el('section', { className: `m3-accordion ${store.get('collapseNoticeByDefault') ? 'is-collapsed' : ''}` }, [
      el('button', { type: 'button', className: 'm3-accordion-head', onClick: () => acc.classList.toggle('is-collapsed') }, [
        el('span', { style: 'display:inline-flex;align-items:center;gap:8px;', html: `${icon('campaign')}<span>版块公告与规范</span>` }),
        el('span', { className: 'm3-accordion-chev', html: icon('chevron_down') })
      ]),
      el('div', { className: 'm3-accordion-body m3-post-body' }, [hdr.noticeEl])
    ]);
    mount.appendChild(acc);
  }

  if (hdr.subForums.length) {
    const acc = el('section', { className: 'm3-accordion' }, [
      el('button', { type: 'button', className: 'm3-accordion-head', onClick: () => acc.classList.toggle('is-collapsed') }, [
        el('span', { style: 'display:inline-flex;align-items:center;gap:8px;', html: `${icon('forum')}<span>子版块 (${hdr.subForums.length})</span>` }),
        el('span', { className: 'm3-accordion-chev', html: icon('chevron_down') })
      ]),
      el('div', { className: 'm3-accordion-body' }, [
        el('div', { className: 'm3-cat-grid' }, hdr.subForums.map(renderBoardCard))
      ])
    ]);
    mount.appendChild(acc);
  }

  if (hdr.filterChips.length || hdr.sortForm) {
    const row = el('div', { className: 'm3-toolbar-row' });
    row.appendChild(el('div', { className: 'm3-chip-strip' }, hdr.filterChips.map((c) =>
      el('a', { className: `m3-chip ${c.active ? 'is-selected' : ''}`, href: c.href, text: c.text })
    )));
    if (hdr.sortForm) {
      const sortBar = el('div', { className: 'm3-sort-bar' });
      qsa('select', hdr.sortForm).forEach((origSel) => {
        const cloneSel = el('select', { className: 'm3-select', name: origSel.name });
        qsa('option', origSel).forEach((opt) => {
          const o = el('option', { value: opt.value, text: opt.textContent });
          if (opt.selected) o.selected = true;
          cloneSel.appendChild(o);
        });
        cloneSel.addEventListener('change', () => {
          origSel.value = cloneSel.value;
          hdr.sortForm.submit();
        });
        sortBar.appendChild(cloneSel);
      });
      if (hdr.readlogBtn) {
        sortBar.appendChild(el('button', {
          type: 'button',
          className: 'm3-btn m3-btn-sm m3-btn-outlined',
          html: `${icon('history')}<span>浏览记录</span>`,
          onClick: () => hdr.readlogBtn.click()
        }));
      }
      row.appendChild(sortBar);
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
    const forceExpand = data.normals.length === 0;
    const collapsed = !forceExpand && store.get('collapsePinnedByDefault');
    const acc = el('section', { className: `m3-accordion ${collapsed ? 'is-collapsed' : ''}` }, [
      el('button', { type: 'button', className: 'm3-accordion-head', onClick: () => acc.classList.toggle('is-collapsed') }, [
        el('span', { style: 'display:inline-flex;align-items:center;gap:8px;', html: `${icon('push_pin')}<span>置顶与版块公告 (${data.pinned.length})</span>` }),
        el('span', { className: 'm3-accordion-chev', html: icon('chevron_down') })
      ]),
      el('div', { className: 'm3-accordion-body' }, [
        el('div', { className: 'm3-thread-list' }, data.pinned.map(renderThreadItem))
      ])
    ]);
    mount.appendChild(acc);
  }

  if (data.normals.length) {
    mount.appendChild(el('section', { className: 'm3-thread-list' }, data.normals.map(renderThreadItem)));
  } else if (data.pinned.length > 0 && data.nextPageHref) {
    mount.appendChild(el('div', { className: 'm3-card', style: 'display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;' }, [
      el('span', { text: '当前第 1 页仅包含置顶与公告主题。' }),
      el('a', { className: 'm3-btn m3-btn-sm m3-btn-filled', href: data.nextPageHref, text: '前往第 2 页查看普通主题 →' })
    ]));
  } else if (!data.pinned.length) {
    mount.appendChild(el('div', { className: 'm3-card', text: '当前版块暂无可显示的主题帖。' }));
  }

  const botPag = renderPagination(data.pagination);
  if (botPag) mount.appendChild(botPag);
  return data.pagination;
}

export function renderThreadWallPage(mount, crumbsInfo) {
  renderForumHeader(mount, crumbsInfo, true);
  const data = extractThreadWallData(document, SHELL_SEL);

  if (data.pinned.length) {
    const acc = el('section', { className: `m3-accordion ${store.get('collapsePinnedByDefault') ? 'is-collapsed' : ''}` }, [
      el('button', { type: 'button', className: 'm3-accordion-head', onClick: () => acc.classList.toggle('is-collapsed') }, [
        el('span', { style: 'display:inline-flex;align-items:center;gap:8px;', html: `${icon('push_pin')}<span>置顶主题 (${data.pinned.length})</span>` }),
        el('span', { className: 'm3-accordion-chev', html: icon('chevron_down') })
      ]),
      el('div', { className: 'm3-accordion-body' }, [
        el('div', { className: 'm3-thread-list' }, data.pinned.map(renderThreadItem))
      ])
    ]);
    mount.appendChild(acc);
  }

  const grid = el('section', { className: `m3-wall-grid ${store.get('wallAspect') === 'contain' ? 'is-contain' : ''}` });
  const aspectSeg = el('div', { className: 'm3-segmented' });
  [{ val: 'cover', label: '裁剪填充' }, { val: 'contain', label: '完整比例' }].forEach(({ val, label }) => {
    const btn = el('button', {
      type: 'button',
      className: `m3-seg-btn ${store.get('wallAspect') === val ? 'is-active' : ''}`,
      text: label,
      onClick: () => {
        store.set('wallAspect', val);
        grid.classList.toggle('is-contain', val === 'contain');
        qsa('.m3-seg-btn', aspectSeg).forEach((b) => b.classList.toggle('is-active', b === btn));
      }
    });
    aspectSeg.appendChild(btn);
  });
  mount.appendChild(el('div', { className: 'm3-toolbar-row' }, [
    el('strong', { text: `资源图墙 (${data.cards.length})`, style: 'font-size:13.5px;color:var(--md-on-surface-variant);' }),
    aspectSeg
  ]));

  const topPag = renderPagination(data.pagination);
  if (topPag) mount.appendChild(topPag);

  data.cards.forEach((c) => {
    grid.appendChild(el('article', { className: 'm3-wall-card', dataset: { filterText: c.filterText } }, [
      el('div', { className: 'm3-wall-media' }, [
        c.isNoImg
          ? el('div', { style: 'height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:var(--md-on-surface-variant);', html: `${icon('image', 'm3-icon m3-icon-lg')}<span style="font-size:12px;">暂无封面</span>` })
          : el('a', { href: c.href, target: '_blank' }, [el('img', { src: c.imgSrc, loading: 'lazy', referrerpolicy: 'no-referrer', alt: c.parsed.clean })]),
        el('div', { className: 'm3-wall-overlay' }, [
          !c.isNoImg ? el('button', { type: 'button', className: 'm3-wall-float-btn', title: '放大预览', html: icon('zoom_in'), onClick: (e) => { e.preventDefault(); Lightbox.open(data.wallImages, c.imgIndex); } }) : null,
          c.tid ? el('button', { type: 'button', className: 'm3-wall-float-btn', title: '收藏主题', html: icon('bookmark'), onClick: (e) => { e.preventDefault(); favorThread(c.tid, { onNotify: showSnackbar }); } }) : null
        ])
      ]),
      el('div', { className: 'm3-wall-body' }, [
        c.parsed.tags.length ? el('div', { className: 'm3-wall-tags' }, renderTags(c.parsed.tags.slice(0, 4))) : null,
        el('a', { className: 'm3-wall-title', href: c.href, target: '_blank', title: c.parsed.raw, text: c.parsed.clean }),
        el('div', { className: 'm3-wall-foot' }, [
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

  const fontSeg = el('div', { className: 'm3-segmented' });
  const fontBtns = [];
  [{ k: 'small', l: '小' }, { k: 'medium', l: '中' }, { k: 'large', l: '大' }].forEach(({ k, l }) => {
    const btn = el('button', {
      type: 'button',
      className: `m3-seg-btn ${store.get('fontSize') === k ? 'is-active' : ''}`,
      dataset: { val: k },
      text: l,
      onClick: () => {
        store.set('fontSize', k);
        applyThemeAttrs();
      }
    });
    fontBtns.push(btn);
    fontSeg.appendChild(btn);
  });
  store.onChange((_, key) => {
    if (key === 'fontSize' || key === '*') {
      const cur = store.get('fontSize');
      fontBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.val === cur));
    }
  });

  mount.appendChild(el('section', { className: 'm3-thread-hero' }, [
    data.parsedTitle.tags.length ? el('div', { className: 'm3-wall-tags' }, renderTags(data.parsedTitle.tags)) : null,
    el('h1', { className: 'm3-thread-h1', text: data.rawTitle }),
    el('div', { style: 'display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;' }, [
      el('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;align-items:center;' }, [
        data.prevThreadHref ? el('a', { className: 'm3-btn m3-btn-sm m3-btn-outlined', href: data.prevThreadHref, html: `${icon('chevron_left')}<span>上一主题</span>` }) : null,
        data.nextThreadHref ? el('a', { className: 'm3-btn m3-btn-sm m3-btn-outlined', href: data.nextThreadHref, html: `<span>下一主题</span>${icon('chevron_right')}` }) : null,
        data.opOnlyHref ? el('a', { className: 'm3-btn m3-btn-sm m3-btn-tonal', href: data.opOnlyHref, html: `${icon('eye')}<span>只看楼主</span>` }) : null,
        data.tid ? el('button', { type: 'button', className: 'm3-btn m3-btn-sm m3-btn-tonal', html: `${icon('bookmark')}<span>收藏主题</span>`, onClick: () => favorThread(data.tid, { onNotify: showSnackbar }) }) : null,
        el('button', {
          type: 'button',
          className: 'm3-btn m3-btn-sm',
          html: `${icon('copy')}<span>复制链接</span>`,
          onClick: async () => {
            const ok = await copyText(location.href);
            showSnackbar(ok ? '已复制帖子链接' : '复制失败，请手动复制地址栏');
          }
        }),
        data.printHref ? el('a', { className: 'm3-icon-btn is-tonal', href: data.printHref, title: '打印 / 简版', html: icon('print') }) : null
      ]),
      el('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;align-items:center;' }, [
        fontSeg,
        data.replyPageHref ? el('a', { className: 'm3-btn m3-btn-sm m3-btn-filled', href: data.replyPageHref, html: `${icon('reply')}<span>高级回复</span>` }) : null,
        data.newPostHref ? el('a', { className: 'm3-btn m3-btn-sm m3-btn-tonal', href: data.newPostHref, html: `${icon('edit')}<span>发新帖</span>` }) : null
      ])
    ])
  ]));

  const topPag = renderPagination(data.pagination);
  if (topPag) mount.appendChild(topPag);

  const authorPop = el('div', { className: 'm3-popover', id: 'sp-md3e-author-pop' });
  document.body.appendChild(authorPop);

  const postList = el('div', { className: 'm3-post-list' });
  data.floors.forEach((f) => {
    f.floorImages.forEach(({ img, imgIdx }) => {
      img.removeAttribute('width');
      img.removeAttribute('height');
      img.removeAttribute('onload');
      img.removeAttribute('onclick');
      img.addEventListener('click', (e) => { e.preventDefault(); Lightbox.open(data.allImages, imgIdx); });
    });

    f.buyBlocks.forEach((b) => {
      if (!b.hasBuyAction) {
        b.node.replaceWith(el('div', { className: 'm3-buy-card is-unlocked' }, [
          el('div', { className: 'm3-buy-info' }, [
            el('div', { className: 'm3-buy-icon', html: icon('check') }),
            el('div', {}, [
              el('div', { text: '资源已解锁 · 已购买', style: 'font-weight:800;' }),
              el('div', { text: b.text, style: 'font-size:12.5px;opacity:.85;' })
            ])
          ]),
          el('span', { className: 'm3-badge m3-badge-primary', text: '已购买' })
        ]));
      } else {
        b.node.replaceWith(el('div', { className: 'm3-buy-card' }, [
          el('div', { className: 'm3-buy-info' }, [
            el('div', { className: 'm3-buy-icon', html: icon('lock') }),
            el('div', {}, [
              el('div', { text: '付费资源内容', style: 'font-weight:800;' }),
              el('div', { text: b.text, style: 'font-size:12.5px;opacity:.88;' })
            ])
          ]),
          el('button', {
            type: 'button',
            className: 'm3-btn m3-btn-filled',
            html: `${icon('coins')}<span>${escapeHtml(b.origBtn?.value || '购买主题')}</span>`,
            onClick: () => {
              const locM = b.onclickCode.match(/location\.href\s*=\s*['"]([^'"]+)['"]/);
              if (locM) { location.href = locM[1]; return; }
              b.origBtn?.click();
            }
          })
        ]));
      }
    });

    const avatarBtn = el('button', {
      type: 'button',
      className: 'm3-avatar-btn',
      title: '查看作者信息',
      onClick: (e) => {
        e.stopPropagation();
        authorPop.innerHTML = '';
        authorPop.appendChild(el('div', { text: f.authorName, style: 'font-weight:800;font-size:15px;margin-bottom:8px;' }));
        if (f.showFace) {
          const stats = htmlToLines(f.showFace).filter((l) => /^(UID|发帖|SP币|注册时间):/i.test(l));
          if (stats.length) {
            authorPop.appendChild(el('div', { style: 'display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;' }, stats.map((s) =>
              el('span', { className: 'm3-badge m3-badge-neutral', text: s })
            )));
          }
          qsa('.listread li a', f.showFace).forEach((actA) => {
            authorPop.appendChild(el('button', {
              type: 'button',
              className: 'm3-menu-item',
              text: actA.parentElement?.getAttribute('title') || actA.textContent.trim() || '操作',
              onClick: () => {
                closeAllPopovers();
                const h = actA.getAttribute('href');
                if (h && !h.startsWith('javascript:')) window.open(h, '_blank');
                else actA.click();
              }
            }));
          });
        } else if (f.authorHref) {
          authorPop.appendChild(el('a', { className: 'm3-menu-item', href: f.authorHref, target: '_blank', text: '访问个人主页' }));
        }
        openPopoverNear(authorPop, avatarBtn);
      }
    }, [el('img', { src: f.avatarSrc || 'images/face/none.gif', alt: f.authorName, referrerpolicy: 'no-referrer' })]);

    const footLeft = el('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;' }, [
      f.replyOrigA ? el('button', {
        type: 'button',
        className: 'm3-btn m3-btn-sm m3-btn-tonal',
        html: `${icon('reply')}<span>回复</span>`,
        onClick: () => triggerFloorReply(f, data.quickReplyForm, qs('#sp-md3e-qreply'), { onNotify: showSnackbar, onTarget: qreplyTarget.update })
      }) : null,
      createActionLink(f.quoteOrigA, 'm3-btn m3-btn-sm', `${icon('quote')}<span>引用</span>`),
      f.editHref ? el('a', { className: 'm3-btn m3-btn-sm m3-btn-outlined', href: f.editHref, html: `${icon('edit')}<span>编辑</span>` }) : null,
      ...(f.bianjiActions || []).map((act) => createActionLink(act.origA, 'm3-btn m3-btn-sm', '', act.text)),
      f.favorOrigA ? el('button', { type: 'button', className: 'm3-btn m3-btn-sm', html: `${icon('bookmark')}<span>收藏</span>`, onClick: () => favorThread(data.tid, { onNotify: showSnackbar }) }) : null
    ]);

    const footRight = el('div', { style: 'display:flex;gap:6px;align-items:center;' }, [
      f.onlyAuthorHref ? el('a', { className: 'm3-chip', href: f.onlyAuthorHref, text: '只看该作者' }) : null,
      ...f.peacemakers.map((pm) => {
        pm.classList.add('m3-chip');
        return pm;
      })
    ]);

    postList.appendChild(el('article', { className: `m3-post-card ${f.isOP ? 'is-op' : ''}`, id: `sp-floor-${f.anchorName}` }, [
      el('header', { className: 'm3-post-head' }, [
        el('div', { className: 'm3-post-author' }, [
          avatarBtn,
          el('div', { style: 'min-width:0;' }, [
            el('div', { style: 'display:flex;align-items:center;gap:6px;flex-wrap:wrap;' }, [
              f.authorHref ? el('a', { className: 'm3-author-name', href: f.authorHref, target: '_blank', text: f.authorName }) : el('span', { className: 'm3-author-name', text: f.authorName }),
              f.isOP ? el('span', { className: 'm3-badge m3-badge-primary', text: '楼主' }) : null
            ]),
            el('div', { className: 'm3-post-time', text: `${f.timeText}${f.bianjiText ? ` · ${f.bianjiText}` : ''}` })
          ])
        ]),
        el('span', { className: 'm3-badge m3-badge-secondary', text: f.floorText })
      ]),
      createReplyBanner(f.replyTarget, data.floors, 'm3-reply-banner', icon('reply')),
      el('div', { className: 'm3-post-body' }, [f.contentBox]),
      f.markEl ? el('div', { className: 'm3-marks-box' }, [f.markEl]) : null,
      f.commentEl ? el('div', { className: 'm3-marks-box' }, [f.commentEl]) : null,
      el('footer', { className: 'm3-post-foot' }, [footLeft, footRight])
    ]));
  });
  mount.appendChild(postList);

  const botPag = renderPagination(data.pagination);
  if (botPag) mount.appendChild(botPag);

  const qreplyTarget = createQreplyTargetBar(data.quickReplyForm, { barCls: 'm3-qreply-target', btnCls: 'm3-icon-btn', closeIconHtml: icon('close') });

  if (data.quickReplyForm) {
    const ta = qs('textarea', data.quickReplyForm);
    ta?.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        data.quickReplyForm.requestSubmit?.() || data.quickReplyForm.submit();
      }
    });
    mount.appendChild(el('section', { className: 'm3-qreply-card m3-native-host', id: 'sp-md3e-qreply' }, [
      el('div', { style: 'display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;' }, [
        el('h3', { text: '快速回复', style: 'margin:0;font-family:var(--md-font-brand);font-size:16px;' }),
        el('span', { className: 'm3-kbd', text: 'Ctrl/⌘ + Enter 提交' })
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
  mount.appendChild(el('section', { className: 'm3-hero' }, [
    el('div', {}, [
      el('h1', { className: 'm3-hero-title', text: data.forumName ? `${data.modeTitle} · ${data.forumName}` : data.modeTitle }),
      el('p', { className: 'm3-hero-sub', text: '原生 WindCode / 富文本编辑器已完整保留' })
    ]),
    el('a', { className: 'm3-btn m3-btn-sm m3-btn-outlined', href: data.backHref, html: `${icon('chevron_left')}<span>返回版块</span>` })
  ]));
  if (data.postRuleEl) mount.appendChild(el('div', { className: 'm3-post-rule' }, [data.postRuleEl]));
  const card = el('section', { className: 'm3-native-host' }, [data.form]);
  if (data.previewForm) card.appendChild(data.previewForm);
  mount.appendChild(card);
}

export function renderUserPage(mount, userCtx) {
  const data = extractUserSpaceData(document, userCtx);
  const honorRow = el('div', { style: 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:4px;font-size:13px;color:var(--md-on-surface-variant);' });
  if (data.honorEl) honorRow.appendChild(data.honorEl);
  if (data.setHonorEl) { data.setHonorEl.classList.add('m3-chip'); honorRow.appendChild(data.setHonorEl); }

  mount.appendChild(el('section', { className: 'm3-u-hero' }, [
    el('div', { className: 'm3-u-identity' }, [
      el('img', { className: 'm3-u-avatar', src: data.avatarSrc, alt: data.profileName, referrerpolicy: 'no-referrer' }),
      el('div', { style: 'min-width:0;' }, [
        el('h1', { className: 'm3-hero-title', text: data.profileName }),
        honorRow,
        el('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;' }, data.statLines.map((l) =>
          el('span', { className: 'm3-badge m3-badge-neutral', text: l })
        ))
      ])
    ]),
    el('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;' }, data.actions.map((a) =>
      el('a', { className: 'm3-btn m3-btn-sm m3-btn-tonal', href: a.href, text: a.text })
    ))
  ]));

  if (data.tabs.length) {
    mount.appendChild(el('nav', { className: 'm3-u-tabs' }, data.tabs.map((t) =>
      el('a', { className: `m3-chip ${t.active ? 'is-selected' : ''}`, href: t.href, text: t.text })
    )));
  }

  if (data.uMain && data.uSide) {
    mount.appendChild(el('div', { className: 'm3-u-grid' }, [
      el('div', { className: 'm3-native-host' }, [data.uMain]),
      el('div', { className: 'm3-native-host' }, [data.uSide])
    ]));
  } else if (data.uProfileMain || data.uProfileSide) {
    mount.appendChild(el('div', { className: data.uProfileSide ? 'm3-u-grid' : '' }, [
      data.uProfileMain ? el('div', { className: 'm3-native-host' }, [data.uProfileMain]) : null,
      data.uProfileSide ? el('div', { className: 'm3-native-host' }, [data.uProfileSide]) : null
    ]));
  } else if (data.uMain || data.uContent) {
    mount.appendChild(el('div', { className: 'm3-native-host' }, [data.uMain || data.uContent]));
  } else {
    renderGenericPage(mount);
  }
}

export function renderSettingsCenterPage(mount, crumbsInfo, routeType) {
  const data = extractSettingsCenterData(document, crumbsInfo, routeType);
  mount.appendChild(el('section', { className: 'm3-hero' }, [
    el('div', {}, [
      el('h1', { className: 'm3-hero-title', text: data.title }),
      el('p', { className: 'm3-hero-sub', text: data.desc })
    ]),
    el('a', { className: 'm3-btn m3-btn-sm m3-btn-filled', href: data.actionHref, text: data.actionLabel })
  ]));

  const contentHost = el('div', { className: 'm3-native-host' });
  if (data.contentWrap) contentHost.appendChild(data.contentWrap);
  else renderGenericPage(contentHost);

  if (data.menuItems.length) {
    mount.appendChild(el('div', { className: 'm3-settings-grid' }, [
      el('aside', { className: 'm3-settings-nav' }, data.menuItems.map((m) =>
        el('a', { className: m.active ? 'is-active' : '', href: m.href, text: m.text })
      )),
      contentHost
    ]));
  } else {
    mount.appendChild(contentHost);
  }
}

export function renderTasksPage(mount) {
  const data = extractTasksData(document);
  mount.appendChild(el('section', { className: 'm3-hero' }, [
    el('div', {}, [
      el('h1', { className: 'm3-hero-title', text: '社区论坛任务' }),
      el('p', { className: 'm3-hero-sub', text: data.introLines[0] || '完成指定任务即可领取 SP 币与积分奖励' })
    ]),
    data.opsTabs.length ? el('nav', { className: 'm3-segmented' }, data.opsTabs.map((t) =>
      el('a', { className: `m3-seg-btn ${t.active ? 'is-active' : ''}`, href: t.href, text: t.text })
    )) : null
  ]));

  if (data.tasks.length) {
    mount.appendChild(el('section', { className: 'm3-task-grid' }, data.tasks.map((t) => {
      const actionHost = el('div', { style: 'display:inline-flex;align-items:center;' });
      if (t.actionCell) {
        while (t.actionCell.firstChild) actionHost.appendChild(t.actionCell.firstChild);
      }
      return el('article', { className: 'm3-task-card', dataset: { filterText: t.filterText } }, [
        el('div', { style: 'display:flex;align-items:flex-start;gap:12px;' }, [
          el('div', { className: 'm3-task-icon-box', html: t.iconSrc ? `<img src="${escapeHtml(t.iconSrc)}" alt="">` : icon('task') }),
          el('div', { style: 'min-width:0;' }, [
            el('h3', { text: t.title, style: 'margin:0;font-family:var(--md-font-brand);font-size:15.5px;' }),
            el('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;' }, [
              t.popularity ? el('span', { className: 'm3-badge m3-badge-neutral', text: t.popularity }) : null,
              t.validity ? el('span', { className: 'm3-badge m3-badge-secondary', text: t.validity }) : null
            ])
          ])
        ]),
        t.descText ? el('div', { text: t.descText, style: 'font-size:13px;color:var(--md-on-surface-variant);line-height:1.6;' }) : null,
        el('div', { className: 'm3-task-foot' }, [
          t.rewardText ? el('span', { className: 'm3-badge m3-badge-accent', html: `${icon('coins')}<span>${escapeHtml(t.rewardText)}</span>` }) : el('span'),
          actionHost
        ])
      ]);
    })));
  } else {
    mount.appendChild(el('div', { className: 'm3-card', text: data.emptyText || '当前分类暂无任务。' }));
  }
}

export function renderSearchPage(mount) {
  mount.appendChild(el('section', { className: 'm3-hero' }, [
    el('div', {}, [
      el('h1', { className: 'm3-hero-title', text: '全站高级搜索' }),
      el('p', { className: 'm3-hero-sub', text: '按关键词、作者、版块与时间精准检索社区主题' })
    ])
  ]));
  const form = qs('form[name="sF"]');
  if (form) {
    const kw = new URLSearchParams(location.search).get('keyword');
    const kwInp = qs('input[name="keyword"]', form);
    if (kw && kwInp && !kwInp.value) kwInp.value = kw;
    mount.appendChild(el('section', { className: 'm3-native-host' }, [form]));
  } else {
    renderGenericPage(mount);
  }
}

export function renderSearchResultsPage(mount, crumbsInfo) {
  const data = extractSearchResultsData(document, crumbsInfo, SHELL_SEL);
  mount.appendChild(el('section', { className: 'm3-hero' }, [
    el('div', {}, [
      el('h1', { className: 'm3-hero-title', text: `${data.title} (${data.rows.length})` }),
      el('p', { className: 'm3-hero-sub', text: '可使用顶部栏实时筛选本页结果或重新检索' })
    ]),
    el('a', { className: 'm3-btn m3-btn-sm m3-btn-tonal', href: 'search.php', html: `${icon('search')}<span>高级搜索</span>` })
  ]));
  const topPag = renderPagination(data.pagination);
  if (topPag) mount.appendChild(topPag);
  if (data.rows.length) {
    mount.appendChild(el('section', { className: 'm3-thread-list' }, data.rows.map((r) => el('article', {
      className: 'm3-thread-row',
      dataset: { filterText: r.filterText }
    }, [
      el('div', { className: `m3-thread-status is-${r.statusTone}`, html: icon(r.statusIcon) }),
      el('div', { className: 'm3-thread-main' }, [
        el('div', { className: 'm3-thread-title-line' }, [
          r.forumName ? el('a', { className: 'm3-badge m3-badge-secondary', href: r.forumHref, text: r.forumName }) : null,
          el('a', { className: 'm3-thread-title', href: r.href, target: '_blank', text: r.parsed.clean }),
          ...renderTags(r.parsed.tags.slice(0, 3))
        ]),
        el('div', { className: 'm3-thread-meta' }, [
          r.authorName ? el('span', { text: `作者: ${r.authorName}` }) : null,
          r.lastInfo ? el('span', { text: `· ${r.lastInfo}` }) : null
        ])
      ]),
      el('div', { className: 'm3-thread-stats' }, [
        el('span', { className: 'm3-badge m3-badge-primary', text: `回复 ${r.replies}` }),
        r.views ? el('span', { className: 'm3-badge m3-badge-neutral', text: `人气 ${r.views}` }) : null
      ])
    ]))));
  } else {
    mount.appendChild(el('div', { className: 'm3-card', text: '未找到符合条件的主题帖。' }));
  }
  const botPag = renderPagination(data.pagination);
  if (botPag) mount.appendChild(botPag);
  return data.pagination;
}

export function renderAuthPage(mount) {
  const { form, isRegister } = extractAuthData(document);
  const card = el('section', { className: 'm3-auth-card m3-native-host' }, [
    el('h1', { className: 'm3-hero-title', text: isRegister ? '注册 南+ South Plus' : '登录 南+ South Plus' })
  ]);
  if (form) card.appendChild(form);
  else renderGenericPage(card);
  mount.appendChild(card);
}

export function renderRedirectPage() {
  if (qs('#sp-md3e-redirect')) return;
  const data = extractRedirectData(document);
  Array.from(document.body.children).forEach((ch) => { if (ch.tagName !== 'SCRIPT') ch.style.display = 'none'; });
  document.body.appendChild(el('main', { id: 'sp-md3e-redirect', className: 'm3-status-screen' }, [
    el('div', { className: 'm3-status-card' }, [
      el('div', { className: 'm3-status-icon', html: icon('check', 'm3-icon m3-icon-lg') }),
      el('h1', { text: data.statusTitle, style: 'margin:0;font-family:var(--md-font-brand);font-size:20px;' }),
      el('p', { text: data.statusSub, style: 'margin:0;font-size:13.5px;color:var(--md-on-surface-variant);' }),
      el('div', { style: 'display:flex;gap:10px;margin-top:8px;' }, [
        el('a', { className: 'm3-btn m3-btn-filled', href: data.targetHref, text: '立即前往 →' }),
        el('a', { className: 'm3-btn m3-btn-tonal', href: 'index.php', text: '返回首页' })
      ])
    ])
  ]));
}

export function renderGenericPage(mount) {
  const legacyMain = qs('#main');
  if (!legacyMain) return;
  const host = el('section', { className: 'm3-native-host' });
  while (legacyMain.firstChild) host.appendChild(legacyMain.firstChild);
  mount.appendChild(host);
}
