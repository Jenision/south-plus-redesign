import test from 'node:test';
import assert from 'node:assert/strict';

import { detectRoute } from '../src/shared/route.js';
import { migrateLegacyPrefs } from '../src/shared/store.js';
import { parseFidFromHref, parseTidFromHref, escapeHtml, isHtmlDocument, scrollToHashFloor, isJsOrHashLink, triggerFloorReply, findFloorAnchorByLabel } from '../src/shared/dom.js';
import { parseAjaxText, parseDocumentWriteFeed, classifyFavorResponse } from '../src/shared/ajax.js';
import { parseSmartTitle, extractPagination, extractReadData, parseReplyTarget } from '../src/shared/parsers.js';
import { computeSnellDeflection } from '../src/themes/liquid-glass/optics.js';

function makeMockDoc(selectors = {}, bodyText = '', title = '') {
  return {
    title,
    body: { textContent: bodyText },
    querySelector: (sel) => selectors[sel] || null,
    querySelectorAll: (sel) => selectors[sel] || []
  };
}

test('detectRoute identifies all 15 South Plus page routes accurately', () => {
  const shellDoc = makeMockDoc({ '#wrapA': {} });

  assert.equal(detectRoute(shellDoc, { pathname: '/index.php', href: 'https://south-plus.net/index.php' }).type, 'index');
  assert.equal(detectRoute(shellDoc, { pathname: '/', href: 'https://south-plus.net/' }).type, 'index');
  assert.equal(detectRoute(shellDoc, { pathname: '/thread.php', href: 'https://south-plus.net/thread.php?fid-9.html' }).type, 'thread_list');
  assert.equal(detectRoute(shellDoc, { pathname: '/thread_new.php', href: 'https://south-plus.net/thread_new.php?fid-221-page-1.html' }).type, 'thread_wall');
  assert.equal(detectRoute(shellDoc, { pathname: '/read.php', href: 'https://south-plus.net/read.php?tid-3038533.html' }).type, 'read');
  assert.equal(detectRoute(shellDoc, { pathname: '/post.php', href: 'https://south-plus.net/post.php?fid-9.html' }).type, 'post');
  assert.equal(detectRoute(shellDoc, { pathname: '/u.php', href: 'https://south-plus.net/u.php?action-topic-uid-1.html' }).type, 'user');
  assert.equal(detectRoute(shellDoc, { pathname: '/message.php', href: 'https://south-plus.net/message.php' }).type, 'message');
  assert.equal(detectRoute(shellDoc, { pathname: '/profile.php', href: 'https://south-plus.net/profile.php?action-modify.html' }).type, 'profile');
  assert.equal(detectRoute(shellDoc, { pathname: '/userpay.php', href: 'https://south-plus.net/userpay.php' }).type, 'userpay');
  assert.equal(detectRoute(shellDoc, { pathname: '/plugin.php', href: 'https://south-plus.net/plugin.php?H_name-tasks.html' }).type, 'tasks');
  assert.equal(detectRoute(shellDoc, { pathname: '/search.php', href: 'https://south-plus.net/search.php' }).type, 'search');
  assert.equal(detectRoute(shellDoc, { pathname: '/search2.php', href: 'https://south-plus.net/search2.php?orderway-postdate.html' }).type, 'search_results');
  assert.equal(detectRoute(shellDoc, { pathname: '/login.php', href: 'https://south-plus.net/login.php' }).type, 'login');
  assert.equal(detectRoute(shellDoc, { pathname: '/register.php', href: 'https://south-plus.net/register.php' }).type, 'register');

  const redirectDoc = makeMockDoc({ 'meta[http-equiv="refresh"]': {} }, '提示信息 操作成功');
  assert.equal(detectRoute(redirectDoc, { pathname: '/post.php', href: 'https://south-plus.net/post.php' }).type, 'redirect');
});

test('parseSmartTitle extracts semantic tags and cleans redundant brackets', () => {
  const res = parseSmartTitle('【新汉化作品】[自购][AI汉化][百度][2.4GB] 某部测试作品 RJ01234567');
  assert.equal(res.clean, '某部测试作品 RJ01234567');
  assert.deepEqual(
    res.tags.map((t) => t.label),
    ['新汉化', '自购', 'AI汉化', '百度', '2.4GB', 'RJ01234567']
  );
});

test('migrateLegacyPrefs merges legacy values safely without dropping defaults', () => {
  const defaults = { colorMode: 'auto', palette: 'sakura', density: 'comfortable', cleanAds: true };
  const merged = migrateLegacyPrefs({ colorMode: 'dark', cleanAds: false, staleKey: 123 }, defaults);
  assert.deepEqual(merged, { colorMode: 'dark', palette: 'sakura', density: 'comfortable', cleanAds: false });
  assert.deepEqual(migrateLegacyPrefs(null, defaults), defaults);
});

test('DOM and AJAX helpers extract IDs, escape HTML, and unwrap PHPWind CDATA', () => {
  assert.equal(parseFidFromHref('thread.php?fid-221-page-2.html'), '221');
  assert.equal(parseFidFromHref('thread.php?fid=170'), '170');
  assert.equal(parseTidFromHref('read.php?tid-3038533-fpage-0.html'), '3038533');
  assert.equal(parseTidFromHref('read.php?tid=2493471'), '2493471');
  assert.equal(escapeHtml('<a href="x">&</a>'), '&lt;a href=&quot;x&quot;&gt;&amp;&lt;/a&gt;');
  assert.equal(
    parseAjaxText('<?xml version="1.0"?><ajax><![CDATA[收藏<b>成功</b>！]]></ajax>'),
    '收藏 成功 ！'
  );
});

test('extractPagination filters prev/next thread links and parses real multi-page boxes', () => {
  const makeLink = (label, href) => ({
    tagName: 'A',
    textContent: label,
    classList: { contains: () => false },
    getAttribute: (k) => (k === 'href' ? href : null),
    closest: () => null,
    querySelector: () => null,
    querySelectorAll: () => []
  });

  const makeLi = (child, isBold = false) => ({
    tagName: 'LI',
    textContent: child.textContent,
    classList: { contains: () => false },
    children: [child],
    querySelector: (sel) => {
      if (isBold && sel.includes('b')) return child;
      if (!isBold && sel === 'a') return child;
      return null;
    },
    querySelectorAll: () => []
  });

  const prevNextOnlyBox = {
    tagName: 'SPAN',
    textContent: '上一主题 下一主题',
    classList: { contains: (c) => c === 'pages' },
    children: [
      makeLink('上一主题', 'job.php?action-previous-fid-9-tid-100-goto-previous.html'),
      makeLink('下一主题', 'job.php?action-previous-fid-9-tid-100-goto-next.html')
    ],
    closest: () => null,
    querySelector: () => null,
    querySelectorAll: () => []
  };

  const p1 = makeLi({ tagName: 'B', textContent: '1' }, true);
  const p2 = makeLi(makeLink('2', 'read.php?tid-2038640-page-2.html'));
  const p3 = makeLi(makeLink('3', 'read.php?tid-2038640-page-3.html'));
  const ul = {
    tagName: 'UL',
    children: [p1, p2, p3],
    querySelectorAll: (sel) => (sel === ':scope > li' ? [p1, p2, p3] : [])
  };
  const realBox = {
    tagName: 'DIV',
    textContent: '« 1 2 3 » Pages: 1/18 Go',
    classList: { contains: (c) => c === 'pages' },
    children: [ul],
    closest: () => null,
    querySelector: (sel) => (sel === 'ul' ? ul : null),
    querySelectorAll: () => []
  };

  const fakeRoot = {
    querySelectorAll: (sel) => {
      if (sel.includes('.pages')) return [prevNextOnlyBox, realBox];
      return [];
    }
  };

  const result = extractPagination(fakeRoot);
  assert.ok(result);
  assert.equal(result.currentPage, 1);
  assert.equal(result.totalPages, 18);
  assert.equal(result.summary, '1/18');
  assert.equal(result.nextHref, 'read.php?tid-2038640-page-2.html');
  assert.equal(result.buildPageUrl(9), 'read.php?tid-2038640-page-9.html');

  // Thread with only prev/next thread links (single-page thread) must return null
  const singlePageRoot = {
    querySelectorAll: (sel) => (sel.includes('.pages') ? [prevNextOnlyBox] : [])
  };
  assert.equal(extractPagination(singlePageRoot), null);
});

test('computeSnellDeflection produces smooth monotonic bezel refraction profile', () => {
  const edge = computeSnellDeflection(0, 20, 1.50);
  const mid = computeSnellDeflection(10, 20, 1.50);
  const inner = computeSnellDeflection(20, 20, 1.50);
  assert.ok(edge > mid && mid > inner, `Expected edge(${edge}) > mid(${mid}) > inner(${inner})`);
  assert.equal(inner, 0);
  assert.ok(edge <= 1.001 && edge >= 0.99);
});

test('extractPagination ignores breadcrumb and post-body containers on single-page threads', () => {
  const fakeLink = {
    tagName: 'A',
    textContent: '南+ South Plus',
    getAttribute: (k) => (k === 'href' ? 'read.php?tid-1-page-1.html' : null),
    closest: (sel) => (sel.includes('#breadcrumbs') ? {} : null)
  };
  const fakeRoot = {
    querySelectorAll: (sel) => (sel === 'a[href]' ? [fakeLink] : [])
  };
  assert.equal(extractPagination(fakeRoot), null);
});

test('parseDocumentWriteFeed extracts full untruncated feed links from new.php output', () => {
  const sample = [
    `document.write("● <a href='//south-plus.net/read.php?tid=3038569' target='_blank'>完整标题测试一</a> <br>");`,
    `document.write("• <a href=read.php?tid-3038566.html target=_blank>无引号链接标题二</a><br>");`,
    `document.write("• <a href=\\"read.php?tid-3038560.html\\" target=\\"_blank\\">转义引号标题三</a><br>");`
  ].join('\n');
  const items = parseDocumentWriteFeed(sample);
  assert.equal(items.length, 3);
  assert.equal(items[0].title, '完整标题测试一');
  assert.equal(items[1].href, 'read.php?tid-3038566.html');
  assert.equal(items[2].title, '转义引号标题三');
});

test('extractReadData preserves clickable editHref from .tiptop .bianji', () => {
  const editA = {
    textContent: '编辑',
    getAttribute: (k) => (k === 'href' ? 'post.php?action-modify-fid-9-tid-3023443-pid-tpc-article-0.html' : null)
  };
  const bianjiEl = {
    textContent: '| 编辑',
    cloneNode: () => ({ textContent: '| ', querySelectorAll: () => [] }),
    querySelectorAll: (sel) => (sel === 'a[href]' ? [editA] : [])
  };
  const contentBox = { querySelectorAll: () => [] };
  const tpcContent = { id: 'read_tpc', parentElement: contentBox };
  const tbl = {
    parentElement: null,
    querySelector: (sel) => {
      if (sel.includes('[id^="read_"]')) return tpcContent;
      if (sel.includes('action-modify')) return editA;
      if (sel === '.tiptop .bianji') return bianjiEl;
      if (sel === '#td_tpc .tpc_content') return contentBox;
      return null;
    },
    querySelectorAll: () => []
  };
  const fakeDoc = {
    title: '测试帖子 - 南+',
    querySelector: (sel) => (sel === '#subject_tpc' ? { textContent: '测试帖子' } : null),
    querySelectorAll: (sel) => (sel === 'table.js-post' ? [tbl] : [])
  };
  const res = extractReadData(fakeDoc);
  assert.equal(res.floors.length, 1);
  assert.equal(res.floors[0].editHref, 'post.php?action-modify-fid-9-tid-3023443-pid-tpc-article-0.html');
  assert.equal(res.floors[0].bianjiText, '');
});

test('detectRoute prevents message/profile and guest-login misdetection', () => {
  // message.php sharing #set-menu link to profile.php?action-modify must stay message
  const msgDoc = makeMockDoc({
    '#set-wrap': {},
    '#set-menu a[href*="profile.php?action-modify"]': {}
  });
  assert.equal(detectRoute(msgDoc, { pathname: '/message.php', href: 'https://south-plus.net/message.php' }).type, 'message');

  // Guest homepage with embedded mini login form must stay index
  const guestIndexDoc = makeMockDoc({
    '#wrapA': {},
    'form[name="login"]': {},
    'tbody[id^="cate_"] tr[id^="fid_"]': {}
  });
  assert.equal(detectRoute(guestIndexDoc, { pathname: '/index.php', href: 'https://south-plus.net/index.php' }).type, 'index');
  assert.equal(detectRoute(guestIndexDoc, { pathname: '/custom-rewrite', href: 'https://south-plus.net/custom-rewrite' }).type, 'index');

  // search.php returning POST results table must resolve to search_results
  const searchResultsDoc = makeMockDoc({
    '#wrapA': {},
    '#main .t table': {
      textContent: '主题列表 测试结果',
      querySelector: (sel) => (sel === 'tr.tr2' ? { textContent: '状态 标题 版块 作者' } : null)
    }
  });
  assert.equal(detectRoute(searchResultsDoc, { pathname: '/search.php', href: 'https://south-plus.net/search.php' }).type, 'search_results');
});

test('classifyFavorResponse rejects HTTP 200 error messages and accepts real success/duplicate', () => {
  assert.equal(classifyFavorResponse('您还没有登录，无法执行此操作', true).ok, false);
  assert.equal(classifyFavorResponse('非法请求，收藏失败', true).ok, false);
  assert.equal(classifyFavorResponse('', true).ok, false);

  const dup = classifyFavorResponse('该主题已经收藏过了', true);
  assert.equal(dup.ok, true);
  assert.equal(dup.duplicate, true);

  const ok = classifyFavorResponse('收藏成功！', true);
  assert.equal(ok.ok, true);
  assert.equal(ok.duplicate, false);
});

test('isHtmlDocument, escapeHtml, and scrollToHashFloor handle edge cases safely', () => {
  assert.equal(isHtmlDocument({ contentType: 'text/html' }), true);
  assert.equal(isHtmlDocument({ contentType: 'application/xhtml+xml' }), true);
  assert.equal(isHtmlDocument({ contentType: '' }), true);
  assert.equal(isHtmlDocument({ contentType: 'application/xml' }), false);
  assert.equal(isHtmlDocument({ contentType: 'image/png' }), false);

  assert.equal(escapeHtml(`'test' & "ok"`), '&#39;test&#39; &amp; &quot;ok&quot;');

  let scrolledId = '';
  const floor1 = { id: 'sp-floor-12345', scrollIntoView: () => { scrolledId = 'sp-floor-12345'; } };
  const floorLast = { id: 'sp-floor-99999', scrollIntoView: () => { scrolledId = 'sp-floor-99999'; } };
  const fakeDoc = {
    getElementById: (id) => (id === 'sp-floor-12345' ? floor1 : null),
    querySelectorAll: (sel) => (sel === '[id^="sp-floor-"]' ? [floor1, floorLast] : [])
  };
  assert.equal(scrollToHashFloor(fakeDoc, { hash: '#12345' }), true);
  assert.equal(scrolledId, 'sp-floor-12345');
  assert.equal(scrollToHashFloor(fakeDoc, { hash: '#a' }), true);
  assert.equal(scrolledId, 'sp-floor-99999');
  assert.equal(scrollToHashFloor(fakeDoc, { hash: '' }), false);
});

test('parseDocumentWriteFeed strips embedded HTML tags safely', () => {
  const sample = `document.write("<a href='read.php?tid-42.html'><img src=x onerror=alert(1)>安全标题</a>");`;
  const items = parseDocumentWriteFeed(sample);
  assert.equal(items.length, 1);
  assert.equal(items[0].title, '安全标题');
});

test('parseReplyTarget extracts floor reply targets and ignores redundant Re:threadTitle', () => {
  const r1 = parseReplyTarget('Re:回 2楼(张三) 的帖子', '测试主帖');
  assert.deepEqual(r1, { isReplyToFloor: true, floor: '2楼', author: '张三', raw: '回 2楼(张三) 的帖子' });

  const r2 = parseReplyTarget('回 楼主(李四) 的帖子', '测试主帖');
  assert.deepEqual(r2, { isReplyToFloor: true, floor: '楼主', author: '李四', raw: '回 楼主(李四) 的帖子' });

  assert.equal(parseReplyTarget('Re:测试主帖', '测试主帖'), null);

  const custom = parseReplyTarget('补充解压密码', '测试主帖');
  assert.deepEqual(custom, { isReplyToFloor: false, floor: '', author: '', raw: '补充解压密码' });
});

test('extractReadData extracts per-floor #subject_${pid} replyTarget including on page 2+', () => {
  const contentBox = { querySelectorAll: () => [] };
  const replyContent = { id: 'read_88888', parentElement: contentBox };
  const tbl = {
    parentElement: null,
    querySelector: (sel) => {
      if (sel.includes('[id^="read_"]')) return replyContent;
      if (sel === '#subject_88888') return { textContent: 'Re:回 1楼(测试楼主) 的帖子' };
      if (sel === '#td_88888 .tpc_content') return contentBox;
      return null;
    },
    querySelectorAll: () => []
  };
  const fakeDoc = {
    title: '测试帖子 - 南+',
    querySelector: (sel) => (sel === '#subject_tpc' ? { textContent: '测试帖子' } : null),
    querySelectorAll: (sel) => (sel === 'table.js-post' ? [tbl] : [])
  };
  const res = extractReadData(fakeDoc);
  assert.equal(res.floors.length, 1);
  assert.equal(res.floors[0].isOP, false);
  assert.deepEqual(res.floors[0].replyTarget, {
    isReplyToFloor: true,
    floor: '1楼',
    author: '测试楼主',
    raw: '回 1楼(测试楼主) 的帖子'
  });
});

test('triggerFloorReply prevents default href="###" navigation and populates atc_title', () => {
  let prevented = false;
  let nativeClicked = false;
  let listeners = [];
  const origA = {
    getAttribute: (k) => (k === 'href' ? '###' : k === 'onclick' ? "postreply('回 2楼(张三) 的帖子');" : null),
    addEventListener: (_type, fn) => listeners.push(fn),
    removeEventListener: (_type, fn) => { listeners = listeners.filter((f) => f !== fn); },
    click: () => {
      nativeClicked = true;
      const ev = { preventDefault: () => { prevented = true; } };
      listeners.forEach((fn) => fn(ev));
    }
  };
  assert.equal(isJsOrHashLink(origA), true);

  let focused = false;
  let scrolled = false;
  const titleInput = { value: '' };
  const textarea = {
    focus: () => { focused = true; },
    scrollIntoView: () => { scrolled = true; }
  };
  const form = {
    querySelector: (sel) => (sel === 'input[name="atc_title"]' ? titleInput : sel === 'textarea' ? textarea : null)
  };
  let notified = '';
  let targetShown = '';

  triggerFloorReply(
    { replyOrigA: origA, floorText: '2楼', authorName: '张三' },
    form,
    null,
    {
      onNotify: (msg) => { notified = msg; },
      onTarget: (t) => { targetShown = t; }
    }
  );

  assert.equal(nativeClicked, true);
  assert.equal(prevented, true);
  assert.equal(titleInput.value, 'Re:回 2楼(张三) 的帖子');
  assert.equal(targetShown, 'Re:回 2楼(张三) 的帖子');
  assert.equal(focused, true);
  assert.equal(scrolled, true);
  assert.match(notified, /2楼/);

  const floors = [
    { isOP: true, floorText: 'GF', anchorName: 'tpc' },
    { isOP: false, floorText: 'B2F', anchorName: '1002' }
  ];
  assert.equal(findFloorAnchorByLabel(floors, '楼主'), 'tpc');
  assert.equal(findFloorAnchorByLabel(floors, '2楼'), '1002');
});



