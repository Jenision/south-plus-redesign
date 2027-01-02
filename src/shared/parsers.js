import {
  qs,
  qsa,
  escapeHtml,
  htmlToLines,
  parseFidFromHref,
  parseTidFromHref,
  isAdElement
} from './dom.js';

const SMART_TAG_RULES = [
  { re: /【新汉化作品】/g, label: '新汉化', tone: 'danger' },
  { re: /\[(自购|自购自扫|自压|自抓)\]/gi, label: '$1', tone: 'primary' },
  { re: /\[(原创|首发|独家)\]/gi, label: '$1', tone: 'primary' },
  { re: /\[(无码|无修正|步兵|流出)\]/gi, label: '$1', tone: 'warn' },
  { re: /\[(合集|全集|打包|系列)\]/gi, label: '$1', tone: 'secondary' },
  { re: /\[(AI汉化|机翻|精翻|汉化|中文|官中|繁中|简中)\]/gi, label: '$1', tone: 'accent' },
  { re: /\[(百度|度盘|夸克|PikPak|MEGA|秒传|微云|蓝奏|115|OD|GD|网盘|直连)\]/gi, label: '$1', tone: 'neutral' },
  { re: /\[(\d+(?:\.\d+)?\s*(?:GB|MB|G|M|KB|TB))\]/gi, label: '$1', tone: 'neutral' },
  { re: /\b((?:RJ|VJ|BJ)\d{5,8})\b/gi, label: '$1', tone: 'accent', keepInTitle: true }
];

export function parseSmartTitle(raw) {
  const text = String(raw || '').replace(/\s+/g, ' ').trim();
  const tags = [];
  const seen = new Set();
  let clean = text;

  for (const rule of SMART_TAG_RULES) {
    rule.re.lastIndex = 0;
    let m;
    while ((m = rule.re.exec(text)) !== null) {
      const label = rule.label.startsWith('$') ? (m[1] || m[0]).trim() : rule.label;
      const key = label.toLowerCase();
      if (label && !seen.has(key)) {
        seen.add(key);
        tags.push({ label, tone: rule.tone });
      }
    }
    if (!rule.keepInTitle) {
      clean = clean.replace(rule.re, ' ');
    }
  }

  clean = clean.replace(/\s+/g, ' ').replace(/^[\s\-/|·]+/, '').trim() || text;
  return { raw: text, clean, tags };
}

export function extractUserContext(doc = document, cacheBox = null) {
  const loginEl = qs('#user-login', doc);
  const infoBox = qs('#infobox', doc);
  const ctx = {
    loggedIn: false,
    username: '游客',
    userHref: 'login.php',
    hasUnreadMsg: false,
    avatar: '',
    uid: '',
    hp: '',
    sp: '',
    po: '',
    lastLogin: '',
    levelText: '',
    honorText: '',
    shortcuts: [],
    statsToday: '',
    statsYesterday: '',
    statsMax: '',
    statsTotal: '',
    onlineText: '',
    quitHref: '',
    myTopicHref: 'u.php?action-topic.html',
    myPostHref: 'u.php?action-post.html'
  };

  if (loginEl) {
    const links = qsa('a', loginEl);
    const userLink = links.find((a) => /u\.php/i.test(a.getAttribute('href') || ''));
    if (userLink) {
      ctx.loggedIn = true;
      ctx.username = userLink.textContent.trim() || '用户';
      ctx.userHref = userLink.getAttribute('href') || 'u.php';
    }
    const quitLink = links.find((a) => /action-quit/i.test(a.getAttribute('href') || ''));
    if (quitLink) ctx.quitHref = quitLink.getAttribute('href') || '';
    const msgImg = qs('#td_msg img', loginEl) || qs('a[href*="message.php"] img', loginEl);
    if (msgImg) {
      ctx.hasUnreadMsg = !/no-shortmail/i.test(msgImg.getAttribute('src') || '');
    }
  }

  if (infoBox) {
    const avatarImg = qs('#user_info img', infoBox);
    if (avatarImg) ctx.avatar = avatarImg.getAttribute('src') || '';
    const showFace = qs('#showface', infoBox);
    if (showFace) {
      for (const line of htmlToLines(showFace)) {
        let m;
        if ((m = line.match(/^UID:\s*(\d+)/i))) ctx.uid = m[1].trim();
        else if ((m = line.match(/^HP:\s*(.+)$/i))) ctx.hp = m[1].trim();
        else if ((m = line.match(/^SP币:\s*(.+)$/i))) ctx.sp = m[1].trim();
        else if ((m = line.match(/^魄:\s*(.+)$/i))) ctx.po = m[1].trim();
        else if ((m = line.match(/^最后登录:\s*(.+)$/i))) ctx.lastLogin = m[1].trim();
      }
    }
    const honorEl = qs('#honor', infoBox);
    if (honorEl) ctx.honorText = honorEl.textContent.trim();
    const levelSpan = qs('#user_info .gray2 > span.fl', infoBox);
    if (levelSpan) {
      ctx.levelText = levelSpan.textContent.replace(/我的主题.*$/, '').trim().replace(/,\s*$/, '');
    }
    qsa('#shortcutforum li a', infoBox).forEach((a) => {
      const name = a.textContent.trim();
      if (name) ctx.shortcuts.push({ name, href: a.getAttribute('href') || '#' });
    });

    const rightBox = qs('.fr.tar', infoBox) || qs('td:last-child', infoBox);
    if (rightBox && !qs('#shortcutforum', rightBox)) {
      const statText = rightBox.textContent.replace(/\s+/g, ' ').trim();
      const tM = statText.match(/今日[:：]\s*(\d+)/);
      const yM = statText.match(/昨日[:：]\s*(\d+)/);
      const mM = statText.match(/最高日[:：]\s*(\d+)/);
      const thM = statText.match(/主题[:：]\s*(\d+)/);
      const poM = statText.match(/帖子[:：]\s*(\d+)/);
      const memM = statText.match(/会员[:：]\s*(\d+)/);
      if (tM) ctx.statsToday = tM[1];
      if (yM) ctx.statsYesterday = yM[1];
      if (mM) ctx.statsMax = mM[1];
      if (thM) ctx.statsTopics = thM[1];
      if (poM) ctx.statsPosts = poM[1];
      if (memM) ctx.statsMembers = memM[1];
      if (thM && poM && memM) ctx.statsTotal = `主题 ${thM[1]} · 帖子 ${poM[1]} · 会员 ${memM[1]}`;
    }
  }

  const onlineTd = qs('#cate_info .tr2 td', doc) || qs('#cate_info', doc);
  if (onlineTd) {
    const om = onlineTd.textContent.match(/共\s*\d+\s*人在线/);
    if (om) ctx.onlineText = om[0].replace(/\s+/g, ' ');
  }

  if (ctx.loggedIn && cacheBox) {
    if (ctx.uid || ctx.sp) {
      cacheBox.set({
        username: ctx.username,
        avatar: ctx.avatar,
        uid: ctx.uid,
        hp: ctx.hp,
        sp: ctx.sp,
        po: ctx.po,
        lastLogin: ctx.lastLogin,
        levelText: ctx.levelText,
        honorText: ctx.honorText
      });
    } else {
      const cached = cacheBox.get(null);
      if (cached && cached.username === ctx.username) {
        ctx.avatar = ctx.avatar || cached.avatar || '';
        ctx.uid = ctx.uid || cached.uid || '';
        ctx.hp = ctx.hp || cached.hp || '';
        ctx.sp = ctx.sp || cached.sp || '';
        ctx.po = ctx.po || cached.po || '';
        ctx.lastLogin = ctx.lastLogin || cached.lastLogin || '';
        ctx.levelText = ctx.levelText || cached.levelText || '';
        if (!ctx.honorText && cached.honorText) ctx.honorText = cached.honorText;
      }
    }
  }

  return ctx;
}

export function extractForumTree(doc = document, cacheBox = null) {
  const prevTree = cacheBox ? (cacheBox.get([]) || []) : [];
  const prevSubsByFid = {};
  for (const cat of prevTree) {
    for (const b of (cat.boards || [])) {
      const fid = b.fid || parseFidFromHref(b.href);
      if (fid && Array.isArray(b.subs) && b.subs.length) prevSubsByFid[fid] = b.subs;
    }
  }

  const categories = [];
  const indexBoxes = qsa('.contentwrap .t', doc).filter((box) => qs('tr[id^="fid_"]', box));
  if (indexBoxes.length) {
    for (const box of indexBoxes) {
      const h2a = qs('th.h h2 a', box);
      if (!h2a) continue;
      const boards = qsa('tr[id^="fid_"]', box).map((tr) => {
        const fid = tr.id.replace('fid_', '');
        const link = qs(`#fn_${fid}`, tr) || qs('h3 a', tr);
        if (!link) return null;
        const subs = qsa('th > div a[href*="fid-"]', tr)
          .map((sa) => {
            const href = sa.getAttribute('href') || '#';
            return { name: sa.textContent.trim(), href, fid: parseFidFromHref(href) };
          })
          .filter((s) => s.name && s.fid !== fid);
        return {
          fid,
          name: link.textContent.trim(),
          href: link.getAttribute('href') || '#',
          subs
        };
      }).filter(Boolean);
      categories.push({
        title: h2a.textContent.trim(),
        href: h2a.getAttribute('href') || '#',
        boards
      });
    }
  } else {
    const menuCate = qs('#menu_cate', doc);
    if (menuCate) {
      qsa('ul.ul3', menuCate).forEach((ul) => {
        const h2a = qs('h2 a', ul);
        if (!h2a) return;
        const boards = qsa('li a', ul).map((a) => {
          const href = a.getAttribute('href') || '#';
          const fid = parseFidFromHref(href);
          return {
            fid,
            name: a.textContent.trim(),
            href,
            subs: prevSubsByFid[fid] || []
          };
        }).filter((b) => b.name);
        categories.push({
          title: h2a.textContent.trim(),
          href: h2a.getAttribute('href') || '#',
          boards
        });
      });
    }
  }

  if (categories.length > 0) {
    cacheBox?.set(categories);
    return categories;
  }
  return prevTree;
}

export function extractBreadcrumbs(doc = document) {
  const main = qs('#main', doc);
  const first = (main && qs('#breadcrumbs', main)) || qs('#breadcrumbs', doc);
  const info = {
    crumbs: [],
    rssHref: '',
    shortcutNode: null,
    modeLink: null,
    rawEl: first
  };
  if (!first) return info;

  const crumbItems = qsa('.crumbs-item', first);
  if (crumbItems.length) {
    crumbItems.forEach((item) => {
      if (qs('#td_cate', item)) return;
      if (item.tagName === 'A') {
        info.crumbs.push({
          text: item.textContent.trim(),
          href: item.getAttribute('href') || '#',
          isCurrent: item.classList.contains('current')
        });
      } else {
        const strongA = qs('strong a', item) || qs('a', item);
        if (strongA) {
          info.crumbs.push({
            text: strongA.textContent.trim(),
            href: strongA.getAttribute('href') || '#',
            isCurrent: true
          });
        }
        const rssA = qs('a[href*="rss.php"]', item);
        if (rssA) info.rssHref = rssA.getAttribute('href') || '';
        const sc = qs('#shortcut', item);
        if (sc) info.shortcutNode = sc;
      }
    });
  } else {
    qsa('a[href]', first).forEach((a) => {
      const href = a.getAttribute('href') || '#';
      if (/rss\.php/i.test(href)) {
        info.rssHref = href;
        return;
      }
      const text = a.textContent.trim();
      if (text) info.crumbs.push({ text, href, isCurrent: false });
    });
  }

  const modeA = qs('span.fr a[href*="thread"]', first) || qs('span.fr a', first);
  if (modeA) {
    info.modeLink = {
      text: modeA.textContent.trim(),
      href: modeA.getAttribute('href') || '#'
    };
  }

  return info;
}

export function extractPagination(root = document, ignoreSelector = '') {
  const isIgnored = (node) => Boolean(ignoreSelector && node?.closest?.(ignoreSelector));
  const candidateSet = new Set();

  qsa('.t3 .pages, .pages, .page, [class*="pages"], .pagination, .pager, .pg', root).forEach((node) => {
    if (!isIgnored(node) && !node.closest?.('#breadcrumbs, .tpc_content, table.js-post')) candidateSet.add(node);
  });

  qsa('a[href]', root).forEach((a) => {
    if (isIgnored(a) || a.closest?.('#breadcrumbs, .tpc_content, table.js-post, #ajaxtable')) return;
    const href = (a.getAttribute('href') || '').trim();
    if (!/(?:-|&|\?)page[-=]\d+/i.test(href)) return;
    if (/action-previous|goto-(?:previous|next)/i.test(href)) return;
    const box = a.closest('.pages, .page, .pagination, .pager, .pg, ul');
    if (box && !isIgnored(box) && !box.closest?.('#breadcrumbs, .tpc_content, table.js-post')) candidateSet.add(box);
  });

  const candidates = Array.from(candidateSet);
  if (!candidates.length) return null;

  const parseJumpTemplate = (inp) => {
    if (!inp) return null;
    const attrs = [
      inp.getAttribute('onkeydown') || '',
      inp.getAttribute('onkeypress') || '',
      inp.getAttribute('onchange') || ''
    ].join(' ');
    const m = attrs.match(/(?:window\.)?location(?:\.href)?\s*=\s*['"]([^'"]+)['"](?:\s*\+\s*[^+;'"]+(?:\s*\+\s*['"]([^'"]*)['"])?)?/i);
    return m ? { prefix: m[1], suffix: m[2] || '' } : null;
  };

  const deriveTemplateFromHref = (href) => {
    if (!href || href === '#' || /^javascript:/i.test(href)) return null;
    let m = href.match(/^(.*?(?:-|&|\?)page-)(\d+)(.*)$/i);
    if (m) return { prefix: m[1], suffix: m[3] || '' };
    m = href.match(/^(.*?[?&]page=)(\d+)(.*)$/i);
    if (m) return { prefix: m[1], suffix: m[3] || '' };
    return null;
  };

  const isPaginationLinkLabel = (label, href) => {
    if (/^\d+$/.test(label)) return true;
    if (/^(?:[«»<>]+|首页|末页|上一页|下一页|上页|下页|\.\.\.)$/.test(label)) return true;
    return /(?:-|&|\?)page[-=]\d+/i.test(href);
  };

  const parseSingleBox = (pagesBox) => {
    if (pagesBox.querySelector?.('#breadcrumbs, table.js-post, #ajaxtable')) return null;
    const items = [];
    let summary = '';
    let currentPage = 0;
    let totalPages = 0;
    let goTemplate = null;

    const text = pagesBox.textContent || '';
    const textSummary = text.match(/Pages:\s*(\d+)\s*\/\s*(\d+)/i) || text.match(/(\d+)\s*\/\s*(\d+)\s*页/);
    if (textSummary) {
      currentPage = parseInt(textSummary[1], 10) || 0;
      totalPages = parseInt(textSummary[2], 10) || 0;
      summary = `${currentPage}/${totalPages}`;
    }

    const jumpInput = qs('input[type="text"], input[type="number"], input:not([type])', pagesBox);
    if (jumpInput) goTemplate = parseJumpTemplate(jumpInput);

    const ul = pagesBox.tagName === 'UL' ? pagesBox : qs('ul', pagesBox);
    const nodes = ul ? qsa(':scope > li', ul) : Array.from(pagesBox.children || []);

    const pushLink = (a) => {
      const href = (a.getAttribute('href') || '').trim();
      const label = a.textContent.trim();
      if (!label || !href || /^javascript:/i.test(href)) return;
      if (/action-previous|goto-(?:previous|next)/i.test(href)) return;
      if (!isPaginationLinkLabel(label, href)) return;
      if (!goTemplate) {
        const derived = deriveTemplateFromHref(href);
        if (derived) goTemplate = derived;
      }
      items.push({ label, href, current: false });
    };

    const pushCurrent = (label) => {
      const clean = String(label || '').trim();
      if (!clean) return;
      const n = parseInt(clean, 10);
      if (n > 0 && !currentPage) currentPage = n;
      items.push({ label: clean, href: '', current: true });
    };

    for (const node of nodes) {
      if (node.classList?.contains('pagesone')) {
        const inp = qs('input', node);
        if (inp && !goTemplate) goTemplate = parseJumpTemplate(inp);
        continue;
      }
      const tag = node.tagName;
      if (tag === 'LI') {
        const b = qs('b, strong', node);
        if (b && !qs('a', node)) {
          pushCurrent(b.textContent);
          continue;
        }
        const a = qs('a', node);
        if (a) {
          pushLink(a);
          continue;
        }
        if (node.classList?.contains('current') || /^\d+$/.test(node.textContent.trim())) {
          pushCurrent(node.textContent);
        }
      } else if (tag === 'A') {
        pushLink(node);
      } else if (tag === 'B' || tag === 'STRONG') {
        pushCurrent(node.textContent);
      } else if (tag === 'SPAN') {
        const innerA = qs('a', node);
        const innerB = qs('b, strong', node);
        if (innerA) pushLink(innerA);
        else if (innerB) pushCurrent(innerB.textContent);
        else if (/^\d+$/.test(node.textContent.trim())) pushCurrent(node.textContent);
      }
    }

    if (!items.length) {
      qsa('a, b, strong', pagesBox).forEach((elNode) => {
        if (elNode.closest?.('.pagesone')) return;
        if (elNode.tagName === 'A') pushLink(elNode);
        else if (/^\d+$/.test(elNode.textContent.trim())) pushCurrent(elNode.textContent);
      });
    }
    if (!items.length) return null;

    const numPages = items
      .map((it) => (/^\d+$/.test(it.label) ? parseInt(it.label, 10) : 0))
      .filter((n) => n > 0);
    if (!totalPages && numPages.length) totalPages = Math.max(...numPages);
    if (!currentPage) {
      const curItem = items.find((it) => it.current && /^\d+$/.test(it.label));
      if (curItem) currentPage = parseInt(curItem.label, 10);
    }

    let hasPageLink = false;
    for (const it of items) {
      if (!it.href) continue;
      const pm = it.href.match(/(?:-|&|\?)page[-=](\d+)/i);
      if (pm) {
        hasPageLink = true;
        const n = parseInt(pm[1], 10);
        if (n > totalPages) totalPages = n;
      }
    }
    if (currentPage && totalPages) summary = `${currentPage}/${totalPages}`;

    const isPagination = totalPages > 1 || Boolean(goTemplate) || hasPageLink || numPages.length > 1;
    if (!isPagination) return null;

    const buildPageUrl = (page) => (goTemplate ? `${goTemplate.prefix}${page}${goTemplate.suffix}` : '');
    const findNumHref = (n) => items.find((it) => it.label === String(n) && it.href)?.href || buildPageUrl(n);

    const prevHref = currentPage > 1 ? findNumHref(currentPage - 1) : '';
    const nextHref = totalPages > 0 && currentPage < totalPages ? findNumHref(currentPage + 1) : '';

    return { items, summary, currentPage, totalPages, goTemplate, prevHref, nextHref, buildPageUrl };
  };

  let best = null;
  for (const box of candidates) {
    const parsed = parseSingleBox(box);
    if (!parsed) continue;
    if (parsed.totalPages > 1 || parsed.items.length > 1 || parsed.items.some((i) => !i.current)) {
      if (!best || (parsed.goTemplate && !best.goTemplate) || parsed.items.length > best.items.length) {
        best = parsed;
      }
    }
  }
  return best;
}

export function extractIndexData(doc = document) {
  const notices = qsa('#notice0 ul li a', doc).map((a) => ({
    text: a.textContent.trim(),
    href: a.getAttribute('href') || 'notice.php'
  })).filter((n) => n.text);

  // Top 4-column Bento feeds (#main > .t containing new.php?action=article)
  const feeds = [];
  const mainTs = qsa('#main > .t', doc);
  const feedBox = mainTs.find((box) => !box.closest('.contentwrap') && qs('tr.tr2 td', box) && qs('tr.tr3 td', box));
  if (feedBox) {
    const titles = qsa('tr.tr2 td', feedBox).map((td) => td.textContent.trim());
    const cells = qsa('tr.tr3 td', feedBox);
    titles.forEach((title, idx) => {
      const cell = cells[idx];
      if (!title || !cell) return;
      const scriptSrc = qs('script[src*="new.php"]', cell)?.getAttribute('src') || '';
      const seen = new Set();
      const initialItems = [];
      qsa('a[href]', cell).forEach((a) => {
        const href = a.getAttribute('href') || '#';
        const t = (a.getAttribute('title') || a.textContent || '').replace(/^[\s●•·]+/, '').trim();
        if (!t) return;
        const key = parseTidFromHref(href) || href;
        if (seen.has(key)) return;
        seen.add(key);
        initialItems.push({ title: t, href, meta: '' });
      });
      let boardHref = 'search2.php?orderway-postdate-asc-desc-newatc-1.html';
      if (/fidin=221/i.test(scriptSrc) || /GALGAME/i.test(title)) boardHref = 'thread.php?fid-221.html';
      else if (/fidin=48/i.test(scriptSrc) || /求物/.test(title)) boardHref = 'thread.php?fid-48.html';
      else if (/order=1/.test(scriptSrc) || /最新回复/.test(title)) boardHref = 'thread.php?fid-9.html';
      feeds.push({ id: String(idx), title, scriptSrc, boardHref, initialItems });
    });
  }

  // Categories and board cards
  const categories = [];
  qsa('.contentwrap .t', doc).forEach((box) => {
    const rows = qsa('tr[id^="fid_"]', box);
    if (!rows.length) return;
    const h2a = qs('th.h h2 a', box);
    const title = h2a ? h2a.textContent.trim() : (qs('th.h', box)?.textContent.trim() || '论坛分区');
    const href = h2a ? (h2a.getAttribute('href') || '#') : '#';

    const boards = rows.map((tr) => {
      const fid = tr.id.replace('fid_', '');
      const titleA = qs(`#fn_${fid}`, tr) || qs('h3 a', tr);
      if (!titleA) return null;

      const iconSrc = qs('td.icon img', tr)?.getAttribute('src') || '';
      const hasNew = /new\.gif/i.test(iconSrc);
      const isLocked = /lock\.gif/i.test(iconSrc);
      const todayRaw = qs('span.s3', tr)?.textContent || '';
      const todayCount = todayRaw.replace(/[()\s]/g, '');
      const descEl = qs(`#desc_${fid}`, tr);
      const descHtml = descEl ? descEl.innerHTML.trim() : '';

      const subs = qsa('th > div a[href*="fid-"]', tr)
        .map((sa) => ({
          name: sa.textContent.trim(),
          href: sa.getAttribute('href') || '#',
          fid: parseFidFromHref(sa.getAttribute('href') || '')
        }))
        .filter((s) => s.name && s.fid !== fid);

      const cells = qsa(':scope > td, :scope > th', tr);
      const statsText = (cells[2]?.textContent || '').replace(/\s+/g, ' ').trim();
      const lastCell = cells[3];
      const lastA = lastCell ? qs('a[href*="read.php"], a.a2', lastCell) : null;
      const lastMeta = lastCell ? (qs('span.gray2, span.f10', lastCell)?.textContent.trim() || '') : '';
      const authOnly = !lastA && /认证论坛/.test(lastCell?.textContent || '');

      return {
        fid,
        name: titleA.textContent.trim(),
        href: titleA.getAttribute('href') || '#',
        hasNew,
        isLocked,
        todayCount: todayCount && todayCount !== '0' ? todayCount : '',
        descHtml,
        subs,
        statsText,
        lastTitle: lastA ? lastA.textContent.trim() : '',
        lastHref: lastA ? (lastA.getAttribute('href') || '#') : '',
        lastMeta,
        authOnly
      };
    }).filter(Boolean);

    categories.push({ title, href, boards });
  });

  // Friend links
  const friendLinks = [];
  const friendBox = mainTs.find((b) => /友情链接/.test(b.textContent || ''));
  if (friendBox) {
    qsa('a[href]', friendBox).forEach((a) => {
      const name = a.textContent.trim();
      const href = a.getAttribute('href') || '';
      if (name && href && !/^javascript:/i.test(href)) {
        friendLinks.push({ name, href });
      }
    });
  }

  return { notices, feeds, categories, friendLinks };
}

export function extractSubForums(doc = document) {
  const childTbody = qs('#cate_children', doc);
  if (!childTbody) return [];

  const subCards = [];
  const seenFids = new Set();

  const parseScope = (scopeEl, isCellMode) => {
    const titleA = qs('h2 a, h3 a', scopeEl);
    if (!titleA) return null;
    const href = titleA.getAttribute('href') || '#';
    const fid = parseFidFromHref(href) || titleA.textContent.trim();
    if (seenFids.has(fid)) return null;
    seenFids.add(fid);

    const iconSrc = qs('td.icon img, img[src*="new.gif"], img[src*="old.gif"], img[src*="lock.gif"]', scopeEl)?.getAttribute('src') || '';
    const hasNew = /new\.gif/i.test(iconSrc);
    const isLocked = /lock\.gif/i.test(iconSrc);
    const todayRaw = qs('span.s3', scopeEl)?.textContent.replace(/[()\s]/g, '') || '';

    const titleCell = titleA.closest('th, td') || scopeEl;
    const descEl = qs('.smalltxt, [id^="desc_"], p, span.gray', titleCell);
    let descHtml = descEl && descEl.innerHTML.trim() ? descEl.innerHTML.trim() : '';
    if (!descHtml) {
      const clone = titleCell.cloneNode(true);
      qsa('h2, h3, span.s3, .smalltxt, a[href*="fid"]', clone).forEach((n) => n.remove());
      const plain = clone.textContent.replace(/子版块\s*[:：]?/g, '').replace(/\s+/g, ' ').trim();
      if (plain.length > 1) descHtml = escapeHtml(plain);
    }

    const nestedSubs = qsa('a[href*="thread.php?fid-"], a[href*="thread_new.php?fid-"]', titleCell)
      .filter((a) => a !== titleA && a.textContent.trim())
      .map((a) => ({ name: a.textContent.trim(), href: a.getAttribute('href') || '#' }));

    let statsText = '';
    let lastA = null;
    let lastMeta = '';
    if (!isCellMode) {
      const statsTd = qs('td.f10, td.y-style.f10', scopeEl);
      if (statsTd) statsText = statsTd.textContent.replace(/\s+/g, ' ').trim();
      lastA = qsa('a[href*="read.php"], a.a2', scopeEl).find((a) => a !== titleA) || null;
      if (lastA) {
        const lastCell = lastA.closest('th, td');
        lastMeta = lastCell ? (qs('span.gray2, span.f10', lastCell)?.textContent.trim() || '') : '';
      }
    } else {
      const statsSpan = qs('.f10, .gray', scopeEl);
      if (statsSpan && statsSpan !== descEl && /\d/.test(statsSpan.textContent)) {
        statsText = statsSpan.textContent.replace(/\s+/g, ' ').trim();
      }
      lastA = qs('a[href*="read.php"], a.a2', scopeEl);
    }

    return {
      fid,
      name: titleA.textContent.trim(),
      href,
      hasNew,
      isLocked,
      todayCount: todayRaw && todayRaw !== '0' ? todayRaw : '',
      descHtml,
      nestedSubs,
      statsText,
      lastTitle: lastA ? lastA.textContent.trim() : '',
      lastHref: lastA ? (lastA.getAttribute('href') || '#') : '',
      lastMeta
    };
  };

  const rows = qsa('tr.tr3', childTbody);
  (rows.length ? rows : qsa('tr', childTbody)).forEach((tr) => {
    const directCells = qsa(':scope > td, :scope > th', tr);
    const h2Cells = directCells.filter((c) => qs('h2 a', c));
    if (h2Cells.length >= 2) {
      h2Cells.forEach((cell) => {
        const item = parseScope(cell, true);
        if (item) subCards.push(item);
      });
    } else {
      const item = parseScope(tr, false);
      if (item) subCards.push(item);
    }
  });

  return subCards;
}

export function extractForumHeaderData(doc = document, crumbsInfo = null, isWall = false) {
  const crumbs = crumbsInfo || extractBreadcrumbs(doc);
  const forumCrumb = crumbs.crumbs[crumbs.crumbs.length - 1];
  const title = forumCrumb ? forumCrumb.text : (doc.title || '').split('-')[0].trim();
  const postBtnA = qs('#td_post', doc)?.closest('a') || qs('a[href^="post.php?fid-"]', doc);

  let listHref = '';
  let wallHref = '';
  if (crumbs.modeLink) {
    if (isWall) {
      wallHref = typeof location !== 'undefined' ? location.href : '#';
      listHref = crumbs.modeLink.href;
    } else {
      listHref = typeof location !== 'undefined' ? location.href : '#';
      wallHref = crumbs.modeLink.href;
    }
  }

  let shortcutFid = '';
  let shortcutOrigA = null;
  if (crumbs.shortcutNode) {
    shortcutOrigA = qs('a', crumbs.shortcutNode);
    const onclickAttr = shortcutOrigA?.getAttribute('onclick') || '';
    shortcutFid = (onclickAttr.match(/fid=(\d+)/i) || [])[1] || parseFidFromHref(typeof location !== 'undefined' ? location.href : '');
  }

  const noticeEl = qs('#cate_thread #tab_1', doc) || qs('#tab_1', doc) || qs('div.gonggao', doc);
  const subForums = extractSubForums(doc);

  const filterChips = qsa('.threadlist li', doc).map((li) => {
    const a = qs('a', li);
    if (!a) return null;
    return {
      text: a.textContent.trim(),
      href: a.getAttribute('href') || '#',
      active: li.classList.contains('current')
    };
  }).filter(Boolean);

  const sortForm = qs('form[action*="thread.php"]', doc);
  const readlogBtn = qs('#readlog', doc);

  return {
    title,
    isWall,
    postHref: postBtnA ? (postBtnA.getAttribute('href') || '') : '',
    listHref,
    wallHref,
    shortcutFid,
    shortcutOrigA,
    rssHref: crumbs.rssHref,
    noticeEl: noticeEl && noticeEl.textContent.trim() ? noticeEl : null,
    subForums,
    filterChips,
    sortForm,
    readlogBtn
  };
}

export function parseThreadRow(tr) {
  if (!tr || isAdElement(tr)) return null;
  const cells = qsa(':scope > td, :scope > th', tr);
  if (cells.length < 4) return null;

  const iconCell = cells[0];
  const titleCell = cells[1];
  const authorCell = cells[2];
  const statCell = cells[3];
  const lastCell = cells[4] || null;

  const titleA = qs('h3 a[href*="read.php"]', titleCell)
    || qs('a[id^="a_ajax_"]', titleCell)
    || qs('h3 a', titleCell)
    || qs('a[href*="read.php"]', titleCell)
    || qs('a[href*="notice.php"]', titleCell);
  if (!titleA) return null;

  const href = titleA.getAttribute('href') || '#';
  const tid = parseTidFromHref(href);
  const rawTitle = titleA.textContent.replace(/\s+/g, ' ').trim();
  if (!rawTitle) return null;

  const parsed = parseSmartTitle(rawTitle);
  const iconSrc = (qs('img', iconCell)?.getAttribute('src') || '').toLowerCase();
  const isNotice = /anc\.gif/.test(iconSrc) || /notice\.php/i.test(href) || /论坛公告/.test(titleCell.textContent);
  const isSticky = /headtopic|topichd|top\./.test(iconSrc);
  const isLocked = /lock/.test(iconSrc);
  const isDigest = /digest/.test(iconSrc) || !!qs('img[src*="digest"]', titleCell);
  const isHot = /hot/.test(iconSrc);

  const typeA = qsa('a.s8, a[href*="-type-"]', titleCell).find((a) => a !== titleA);
  const typeTag = typeA ? typeA.textContent.replace(/^\[|\]$/g, '').trim() : '';

  const hasImg = !!qs('img[src*="img.gif"]', titleCell);
  const hasAtt = !!qs('img[src*="file.gif"], img[src*="att"]', titleCell);
  const isNew = !!qs('img[src*="new.gif"]', titleCell);
  const pageLinks = qsa('.tpage a', titleCell).map((a) => ({
    label: a.textContent.trim(),
    href: a.getAttribute('href') || '#'
  }));

  const authorA = qs('a', authorCell);
  const authorName = authorA ? authorA.textContent.trim() : authorCell.textContent.replace(/\s+/g, ' ').trim();
  const authorHref = authorA ? (authorA.getAttribute('href') || '') : '';
  const dateText = qs('.f10, .gray2, div', authorCell)?.textContent.trim() || '';

  const statRaw = (statCell?.textContent || '').replace(/\s+/g, ' ').trim();
  const statM = statRaw.match(/(\d+)\s*\/\s*(\d+)/);
  const replies = statM ? parseInt(statM[1], 10) : (parseInt(statRaw, 10) || 0);
  const views = statM ? parseInt(statM[2], 10) : 0;

  let lastTime = '';
  let lastHref = '';
  let lastAuthor = '';
  if (lastCell) {
    const la = qs('a', lastCell);
    if (la) {
      lastTime = la.textContent.trim();
      lastHref = la.getAttribute('href') || '';
    }
    const byM = lastCell.textContent.match(/by[:：]\s*(.+)$/i);
    if (byM) lastAuthor = byM[1].trim();
  }

  let statusTone = 'normal';
  let statusIcon = 'forum';
  if (isNotice) { statusTone = 'notice'; statusIcon = 'campaign'; }
  else if (isSticky) { statusTone = 'pin'; statusIcon = 'push_pin'; }
  else if (isLocked) { statusTone = 'lock'; statusIcon = 'lock'; }
  else if (isDigest) { statusTone = 'digest'; statusIcon = 'star'; }
  else if (isHot || replies >= 30) { statusTone = 'hot'; statusIcon = 'bolt'; }

  return {
    tid,
    href,
    rawTitle,
    cleanTitle: parsed.clean,
    tags: parsed.tags,
    typeTag,
    isNotice,
    isSticky,
    isPinned: isNotice || isSticky,
    isLocked,
    isDigest,
    isHot,
    hasImg,
    hasAtt,
    isNew,
    pageLinks,
    authorName,
    authorHref,
    dateText,
    replies,
    views,
    lastTime,
    lastHref,
    lastAuthor,
    statusTone,
    statusIcon,
    filterText: `${rawTitle} ${typeTag} ${authorName} ${lastAuthor}`.toLowerCase()
  };
}

export function extractThreadListData(doc = document, ignoreSelector = '') {
  const table = qs('#ajaxtable', doc);
  const pinned = [];
  const normals = [];
  const pag = extractPagination(doc, ignoreSelector);

  if (table) {
    const rows = qsa('tr', table);
    const hasDivider = rows.some((r) => r.classList.contains('tr2') && /普通主题/.test(r.textContent || ''));
    let inNormal = !hasDivider;

    for (const tr of rows) {
      if (tr.classList.contains('tr2')) {
        if (/普通主题/.test(tr.textContent || '')) inNormal = true;
        continue;
      }
      if (!tr.classList.contains('tr3')) continue;
      const item = parseThreadRow(tr);
      if (!item) continue;
      if (!inNormal || item.isPinned) pinned.push(item);
      else normals.push(item);
    }
  }

  return {
    pinned,
    normals,
    pagination: pag,
    nextPageHref: pag?.nextHref || ''
  };
}

export function extractThreadWallData(doc = document, ignoreSelector = '') {
  const pinned = [];
  qsa('#ajaxtable tr.tr3', doc).forEach((tr) => {
    const item = parseThreadRow(tr);
    if (item) pinned.push(item);
  });

  const wallImages = [];
  const cards = [];
  qsa('#wall .stream li.dcsns-li', doc).forEach((li) => {
    const titleA = qs('.section-title a', li);
    if (!titleA) return;
    const href = titleA.getAttribute('href') || '#';
    const tid = parseTidFromHref(href);
    const imgSrc = qs('.section-text img', li)?.getAttribute('src') || '';
    const isNoImg = !imgSrc || /noimageavailble/i.test(imgSrc);
    let imgIndex = -1;
    if (!isNoImg) {
      imgIndex = wallImages.length;
      wallImages.push(imgSrc);
    }
    const parsed = parseSmartTitle(titleA.textContent);
    const textWrap = qs('.section-text', li);
    const statsM = textWrap ? textWrap.textContent.match(/回复\/人气[:：]\s*([\d]+\s*\/\s*[\d]+)/) : null;
    const authorA = qs('.section-intro a', li);
    const dateTd = qsa('.section-intro td', li)[1];

    cards.push({
      tid,
      href,
      imgSrc,
      isNoImg,
      imgIndex,
      parsed,
      statsStr: statsM ? statsM[1].replace(/\s+/g, '') : '',
      authorName: authorA ? authorA.textContent.trim() : '',
      authorHref: authorA ? (authorA.getAttribute('href') || '#') : '',
      dateStr: dateTd ? dateTd.textContent.trim() : '',
      filterText: `${parsed.raw} ${authorA ? authorA.textContent : ''}`.toLowerCase()
    });
  });

  return {
    pinned,
    cards,
    wallImages,
    pagination: extractPagination(doc, ignoreSelector)
  };
}

export function parseReplyTarget(subjectText, threadTitle = '') {
  const raw = String(subjectText || '').replace(/\s+/g, ' ').trim();
  if (!raw) return null;

  const cleanThread = String(threadTitle || '').replace(/\s+/g, ' ').trim();
  const withoutRe = raw.replace(/^Re:\s*/i, '').trim();
  if (!withoutRe || (cleanThread && withoutRe === cleanThread)) return null;

  const floorReply = withoutRe.match(/^回\s*([^\s(（]+)\s*[（(]([^)）]+)[)）]\s*(?:的帖子|的贴子)?$/i)
    || withoutRe.match(/^回\s*([^\s(（]+)\s*[（(]([^)）]+)[)）]/i);
  if (floorReply) {
    return {
      isReplyToFloor: true,
      floor: floorReply[1].trim(),
      author: floorReply[2].trim(),
      raw: withoutRe
    };
  }

  const simpleFloorReply = withoutRe.match(/^回(?:复)?\s*(\d+\s*楼|B\d+F?|GF|楼主)\s*(?:的帖子|的贴子)?$/i);
  if (simpleFloorReply) {
    return {
      isReplyToFloor: true,
      floor: simpleFloorReply[1].replace(/\s+/g, ''),
      author: '',
      raw: withoutRe
    };
  }

  return {
    isReplyToFloor: false,
    floor: '',
    author: '',
    raw: withoutRe
  };
}

export function extractReadData(doc = document, ignoreSelector = '') {
  const subjectH1 = qs('#subject_tpc', doc);
  const rawTitle = subjectH1 ? subjectH1.textContent.trim() : (doc.title || '').split('|')[0].split('-')[0].trim();
  const parsedTitle = parseSmartTitle(rawTitle);

  const prevThreadHref = qs('a[href*="goto-previous"]', doc)?.getAttribute('href') || '';
  const nextThreadHref = qs('a[href*="goto-next"]', doc)?.getAttribute('href') || '';
  const newPostHref = (qs('#td_post', doc)?.closest('a') || qs('a[href^="post.php?fid-"]', doc))?.getAttribute('href') || '';
  const replyPageHref = qs('a[href*="post.php?action-reply"]', doc)?.getAttribute('href') || '';
  const printHref = qs('.h2 a[href*="/simple/"]', doc)?.getAttribute('href') || '';
  const opOnlyHref = qs('.tiptop a[href*="read.php?tid-"][href*="-uid-"]', doc)?.getAttribute('href') || '';
  const tid = parseTidFromHref(typeof location !== 'undefined' ? location.href : '') || qs('input[name="tid"]', doc)?.value || '';

  const allImages = [];
  const floors = [];
  let opAuthorName = '';

  qsa('table.js-post', doc).forEach((tbl, idx) => {
    const tpcContent = qs('.tpc_content [id^="read_"]', tbl);
    if (!tpcContent) return;
    const pid = tpcContent.id.replace('read_', '');
    const isOP = pid === 'tpc';

    const prevAnchor = tbl.parentElement?.previousElementSibling;
    const anchorName = (prevAnchor && prevAnchor.tagName === 'A' && prevAnchor.getAttribute('name')) || pid;

    const authorLink = qs('th.r_two div[align="center"] a', tbl) || qs('th.r_two strong a', tbl) || qs('th.r_two a[href*="u.php"]', tbl);
    const authorName = authorLink ? authorLink.textContent.trim() : '匿名用户';
    const authorHref = authorLink ? (authorLink.getAttribute('href') || '') : '';
    if (isOP) opAuthorName = authorName;

    const avatarSrc = qs('.user-pic img', tbl)?.getAttribute('src') || '';
    const showFace = qs('[id^="showface_"]', tbl);
    const floorText = qs('.tiptop a.s3', tbl)?.textContent.trim() || (isOP ? 'GF' : `B${idx}F`);
    const timeText = qs('.tiptop span.fl.gray', tbl)?.textContent.trim() || '';
    const bianjiEl = qs('.tiptop .bianji', tbl);
    const editOrigA = qs('.tiptop .bianji a[href*="action-modify"], .tiptop a[id^="modify_"], a[href*="post.php?action-modify"]', tbl);
    const editHref = editOrigA ? (editOrigA.getAttribute('href') || '') : '';
    const bianjiActions = bianjiEl
      ? qsa('a[href]', bianjiEl)
        .filter((a) => a !== editOrigA)
        .map((a) => ({ text: a.textContent.trim(), href: a.getAttribute('href') || '#', origA: a }))
        .filter((a) => a.text)
      : [];
    let bianjiText = '';
    if (bianjiEl) {
      const clone = bianjiEl.cloneNode(true);
      qsa('a', clone).forEach((a) => a.remove());
      bianjiText = clone.textContent.replace(/[\s|｜]+/g, ' ').trim();
    }
    const onlyAuthorHref = qs('.tiptop .fr a[href*="-uid-"]', tbl)?.getAttribute('href') || '';
    const peacemakers = qsa('.apeacemaker', tbl);

    const tdEl = qs(`#td_${pid}`, tbl);
    const floorSubjectEl = qs(`#subject_${pid}`, tbl)
      || (pid !== 'tpc' ? qs('[id^="subject_"]', tbl) : null)
      || (tdEl ? qsa('h1, .h1, .tpc_title', tdEl).find((n) => !n.closest?.('.tpc_content')) : null);
    const floorSubject = floorSubjectEl ? floorSubjectEl.textContent.replace(/\s+/g, ' ').trim() : '';
    const replyTarget = !isOP ? parseReplyTarget(floorSubject, rawTitle) : null;

    const contentBox = qs(`#td_${pid} .tpc_content`, tbl) || tpcContent.parentElement;
    const floorImages = [];
    if (contentBox) {
      qsa('img', contentBox).forEach((img) => {
        const src = img.getAttribute('data-original-src') || img.getAttribute('src') || '';
        if (!src || /smile\//i.test(src)) return;
        const imgIdx = allImages.length;
        allImages.push(src);
        floorImages.push({ img, src, imgIdx });
      });
    }

    const buyBlocks = contentBox ? qsa('h6.quote.jumbotron', contentBox).map((hq) => {
      const text = qs('span', hq)?.textContent.trim() || hq.textContent.trim();
      const origBtn = qs('input[type="button"], button', hq);
      const onclickCode = origBtn?.getAttribute('onclick') || '';
      const hasBuyAction = Boolean(origBtn || /location\.href\s*=/.test(hq.innerHTML));
      return { node: hq, text, origBtn, onclickCode, hasBuyAction };
    }) : [];

    const markEl = qs(`#mark_${pid}`, tbl) || qs('div.tips.tal', tbl);
    const commentEl = qs(`#comment_${pid}`, tbl);

    floors.push({
      pid,
      idx,
      isOP,
      isSameAuthorAsOP: Boolean(opAuthorName && authorName === opAuthorName),
      anchorName,
      authorName,
      authorHref,
      avatarSrc,
      showFace,
      floorText,
      timeText,
      bianjiText,
      editHref,
      editOrigA,
      bianjiActions,
      onlyAuthorHref,
      peacemakers,
      floorSubject,
      replyTarget,
      contentBox,
      floorImages,
      buyBlocks,
      markEl: markEl && markEl.textContent.trim() ? markEl : null,
      commentEl: commentEl && commentEl.textContent.trim() ? commentEl : null,
      replyOrigA: qs('.readbot .huifu a', tbl),
      quoteOrigA: qs('.readbot .yinyong a', tbl),
      favorOrigA: qs('.readbot .shou a', tbl),
      shareOrigA: qs(`#recommend_${pid}`, doc)
    });
  });

  const quickReplyForm = qs('form[name="FORM"]', doc);

  return {
    rawTitle,
    parsedTitle,
    tid,
    prevThreadHref,
    nextThreadHref,
    newPostHref,
    replyPageHref,
    printHref,
    opOnlyHref,
    pagination: extractPagination(doc, ignoreSelector),
    allImages,
    floors,
    quickReplyForm
  };
}

export function extractPostData(doc = document, crumbsInfo = null) {
  const form = qs('form[name="FORM"]', doc);
  const crumbs = crumbsInfo || extractBreadcrumbs(doc);
  const actionVal = qs('input[name="action"]', form)?.value || 'new';
  const modeTitle = actionVal === 'reply' ? '发表回复' : actionVal === 'modify' ? '编辑帖子' : '发表新主题';
  const forumCrumb = crumbs.crumbs[crumbs.crumbs.length - 1];
  return {
    form,
    actionVal,
    modeTitle,
    forumName: forumCrumb ? forumCrumb.text : '',
    backHref: forumCrumb ? forumCrumb.href : 'index.php',
    postRuleEl: qs('#postrule', form || doc),
    previewForm: qs('form[name="preview"]', doc)
  };
}

export function extractUserSpaceData(doc = document, userCtx = {}) {
  const profileName = (qs('#u-top h1.u-h1, h1.u-h1', doc)?.textContent || '').replace(/\s+/g, ' ').trim() || userCtx.username || '个人中心';
  const avatarSrc = qs('#u-portrait img.pic, #u-portrait img', doc)?.getAttribute('src') || userCtx.avatar || 'images/face/none.gif';
  const honorEl = qs('#honor', doc);
  const setHonorEl = qs('#sethonor', doc);

  const actions = [];
  const seen = new Set();
  qsa('#u-sidebar a[href]', doc).forEach((a) => {
    const text = a.textContent.replace(/\s+/g, ' ').trim();
    const href = a.getAttribute('href') || '#';
    if (!text || seen.has(href) || /u\.php$/i.test(href)) return;
    seen.add(href);
    actions.push({ text, href });
  });

  const statLines = htmlToLines(qs('#u-sidebar', doc))
    .filter((l) => /(UID|等级|级别|发帖|威望|SP币|HP|注册|最后登录)/i.test(l))
    .slice(0, 6);

  const tabs = qsa('#u-top-nav ul li a', doc).map((a) => {
    const li = a.closest('li');
    return {
      text: a.textContent.trim(),
      href: a.getAttribute('href') || '#',
      active: Boolean(li && (li.classList.contains('current') || li.id === 'current'))
    };
  });

  return {
    profileName,
    avatarSrc,
    honorEl,
    setHonorEl,
    actions,
    statLines,
    tabs,
    uMain: qs('#u-contentmain', doc),
    uSide: qs('#u-contentside', doc),
    uProfileMain: qs('#u-profile, .u-content-66', doc),
    uProfileSide: qs('#u-profile-s, .u-content-33', doc),
    uContent: qs('#u-content', doc)
  };
}

export function extractSettingsCenterData(doc = document, crumbsInfo = null, routeType = 'profile') {
  const crumbs = crumbsInfo || extractBreadcrumbs(doc);
  const search = typeof location !== 'undefined' ? (location.search || '') : '';
  const menuItems = qsa('#set-menu a[href]', doc).map((a) => {
    const li = a.closest('li');
    const href = a.getAttribute('href') || '#';
    const active = Boolean(
      (li && li.classList.contains('current'))
      || a.classList.contains('current')
      || (search && href.includes(search))
    );
    return { text: a.textContent.trim(), href, active };
  });

  const contentWrap = qs('#set-content-wrap', doc) || qs('#set-content', doc);
  const currentNav = qs('#set-menu li.current a', doc)?.textContent.trim() || '';
  const crumbTitle = crumbs.crumbs[crumbs.crumbs.length - 1]?.text || '';
  const writeHref = qs('#set-menu a[href*="write"], #set-menu a[href*="post"]', doc)?.getAttribute('href') || 'message.php?action-write.html';

  const metaByRoute = {
    message: { title: '短消息中心', desc: '收发站内私信、系统通知与消息管理', icon: 'mail', actionLabel: '发送短消息', actionHref: writeHref },
    userpay: { title: '积分与钱包管理', desc: '查看 SP币 / HP / 魄 余额、充值转账与积分日志', icon: 'coins', actionLabel: '返回设置中心', actionHref: 'profile.php' },
    profile: { title: currentNav || (crumbTitle && crumbTitle !== '设置首页' ? crumbTitle : '账号与设置中心'), desc: '管理个人资料、签名头像、论坛偏好、权限与积分转换', icon: 'settings', actionLabel: '个人中心', actionHref: 'u.php' }
  };

  return {
    ...(metaByRoute[routeType] || metaByRoute.profile),
    menuItems,
    contentWrap,
    hasSplit: Boolean(contentWrap && qs('.set-content-left', contentWrap) && qs('.set-content-right', contentWrap))
  };
}

export function extractTasksData(doc = document) {
  const outerTable = qs('#main table', doc);
  const sideBoxes = outerTable ? qsa('td[width="20%"] .t', outerTable) : [];
  const introBox = sideBoxes.find((b) => /功能简介/.test(b.textContent || ''));
  const opsBox = sideBoxes.find((b) => /操作/.test(b.textContent || ''));
  const copyBox = sideBoxes.find((b) => /版权/.test(b.textContent || ''));

  const introLines = introBox
    ? htmlToLines(qs('tr:last-child, .f_one', introBox) || introBox).filter((l) => !/功能简介/.test(l))
    : [];

  const curHref = typeof location !== 'undefined' ? location.href : '';
  const opsTabs = opsBox ? qsa('a[href]', opsBox).map((a) => {
    const href = a.getAttribute('href') || '#';
    const cleanHref = href.replace(/\.html\.html$/i, '.html');
    const isBold = Boolean(qs('b, strong', a) || a.closest('b, strong'));
    return {
      text: a.textContent.trim(),
      href: cleanHref,
      active: isBold || (curHref && curHref.includes(cleanHref))
    };
  }) : [];

  const rightTd = outerTable
    ? qsa(':scope > tbody > tr > td, :scope > tr > td', outerTable).find((td) => td.getAttribute('width') !== '20%')
    : null;
  const taskBox = rightTd ? qs('.t', rightTd) : null;
  const taskRows = taskBox ? qsa('tr.f_one, tr.tr3', taskBox) : [];
  const tasks = [];

  for (let i = 0; i < taskRows.length; i++) {
    const row = taskRows[i];
    if (qs('td.li', row)) continue;
    const cells = qsa(':scope > td, :scope > th', row);
    if (cells.length < 3) continue;

    const iconSrc = qs('img', cells[0])?.getAttribute('src') || '';
    const infoCell = cells[1];
    const rewardCell = cells[2];
    const actionCell = cells[3] || cells[cells.length - 1];

    const rawInfo = infoCell.textContent.replace(/\s+/g, ' ').trim();
    const title = qs('b, strong, a', infoCell)?.textContent.trim() || rawInfo.split(/\s+/)[0] || '';
    if (!title) continue;

    const popMatch = rawInfo.match(/人气\s*[:：]\s*(\d+)/);
    const validText = qs('font', infoCell)?.textContent.trim() || '';
    let descText = '';

    const nextRow = taskRows[i + 1];
    if (nextRow && !qs('td.li', nextRow)) {
      const nextCells = qsa(':scope > td, :scope > th', nextRow);
      if (nextCells.length <= 2) {
        descText = nextRow.textContent.replace(/\s+/g, ' ').trim();
        i++;
      }
    }

    const rewardText = rewardCell ? rewardCell.textContent.replace(/\s+/g, ' ').trim() : '';
    // Preserve native actionCell children (e.g. <span id="p_14"><a onclick="startjob('14')">) intact!
    tasks.push({
      title,
      iconSrc,
      popularity: popMatch ? `人气 ${popMatch[1]}` : '',
      validity: validText,
      descText,
      rewardText,
      actionCell,
      filterText: `${title} ${descText} ${rewardText}`.toLowerCase()
    });
  }

  const copyLines = copyBox ? htmlToLines(copyBox).filter((l) => l !== '版权') : [];
  return {
    introLines,
    opsTabs,
    tasks,
    emptyText: !tasks.length && rightTd ? rightTd.textContent.replace(/\s+/g, ' ').trim() : '',
    copyLines
  };
}

export function extractSearchResultsData(doc = document, crumbsInfo = null, ignoreSelector = '') {
  const table = qs('#main .t table', doc) || qs('#main table', doc);
  const rows = [];
  if (table) {
    qsa('tr', table).forEach((tr) => {
      if (tr.classList.contains('tr2') || tr.classList.contains('h') || qs('th.h', tr) || isAdElement(tr)) return;
      const cells = qsa(':scope > td, :scope > th', tr);
      if (cells.length < 5) return;

      const statusSrc = (qs('img', cells[0])?.getAttribute('src') || '').toLowerCase();
      const titleA = qs('a[href*="read.php"]', cells[1]) || qs('h3 a', cells[1]) || qs('a', cells[1]);
      if (!titleA) return;
      const rawTitle = titleA.textContent.replace(/\s+/g, ' ').trim();
      const parsed = parseSmartTitle(rawTitle);
      const forumA = qs('a', cells[2]);
      const forumName = forumA ? forumA.textContent.trim() : cells[2].textContent.trim();
      const forumHref = forumA ? (forumA.getAttribute('href') || '#') : '';
      const authorA = qs('a', cells[3]);
      const authorName = authorA ? authorA.textContent.trim() : cells[3].textContent.replace(/\s+/g, ' ').trim();
      const replies = parseInt(cells[4]?.textContent.trim() || '0', 10) || 0;
      const views = cells[5] ? (parseInt(cells[5].textContent.trim(), 10) || 0) : 0;
      const lastInfo = cells[6]
        ? cells[6].textContent.replace(/\s+/g, ' ').replace(/\s*by\s*[:：]\s*/i, ' · by ').trim()
        : '';

      let statusTone = 'normal';
      let statusIcon = 'forum';
      if (/lock/.test(statusSrc)) { statusTone = 'lock'; statusIcon = 'lock'; }
      else if (/top|head/.test(statusSrc)) { statusTone = 'pin'; statusIcon = 'push_pin'; }
      else if (/digest/.test(statusSrc)) { statusTone = 'digest'; statusIcon = 'star'; }
      else if (/hot/.test(statusSrc) || replies >= 20) { statusTone = 'hot'; statusIcon = 'bolt'; }

      rows.push({
        href: titleA.getAttribute('href') || '#',
        rawTitle,
        parsed,
        forumName,
        forumHref,
        authorName,
        replies,
        views,
        lastInfo,
        statusTone,
        statusIcon,
        filterText: `${rawTitle} ${forumName} ${authorName}`.toLowerCase()
      });
    });
  }

  const crumbs = crumbsInfo || extractBreadcrumbs(doc);
  return {
    title: crumbs.crumbs[crumbs.crumbs.length - 1]?.text || '搜索结果',
    rows,
    pagination: extractPagination(doc, ignoreSelector)
  };
}

export function extractAuthData(doc = document) {
  const form = qs('form[name="login"]', doc) || qs('form[name="register"]', doc) || qs('#main > form', doc);
  const isRegister = Boolean(form && form.getAttribute('name') === 'register');
  return { form, isRegister };
}

export function extractRedirectData(doc = document) {
  const refreshMeta = qs('meta[http-equiv="refresh"]', doc)?.getAttribute('content') || '';
  const metaUrlMatch = refreshMeta.match(/url\s*=\s*([^;\s'"]+)/i);
  const links = qsa('a[href]', doc);
  const targetLink = links.find((a) => /跳转|点击这里|返回/.test(a.textContent || ''))
    || links.find((a) => /(?:read|thread|u|message|profile|userpay|plugin)\.php/i.test(a.getAttribute('href') || ''))
    || links.find((a) => {
      const h = a.getAttribute('href') || '';
      return h && !/^index\.php$/i.test(h) && !/^javascript:/i.test(h);
    });
  const targetHref = (metaUrlMatch && metaUrlMatch[1]) || targetLink?.getAttribute('href') || 'index.php';
  const rawBox = qs('center div', doc) || qs('center', doc) || doc.body;
  const lines = htmlToLines(rawBox).filter((l) => l && !/提示信息/.test(l) && !/如果您的浏览器/.test(l));
  return {
    targetHref,
    statusTitle: lines[0] || '操作已完成',
    statusSub: lines.slice(1).join(' · ') || '正在为您跳转到目标页面...'
  };
}
