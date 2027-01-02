export function detectRoute(doc = document, loc = typeof location !== 'undefined' ? location : { pathname: '/', href: '', search: '' }) {
  const q = (sel) => (doc && typeof doc.querySelector === 'function' ? doc.querySelector(sel) : null);
  const pathname = String(loc?.pathname || '/');
  const href = String(loc?.href || pathname);
  const file = (pathname.split('/').pop() || '').toLowerCase();

  const hasShell = Boolean(q('#wrapA') || q('#main') || q('#u-wrap') || q('#set-wrap'));
  const bodyText = doc?.body?.textContent || '';

  let type = 'other';

  if (!hasShell && (q('meta[http-equiv="refresh"]') || /提示信息/.test(bodyText))) {
    type = 'redirect';
  } else if (file === 'login.php') {
    type = 'login';
  } else if (file === 'register.php') {
    type = 'register';
  } else if (file === 'post.php') {
    type = 'post';
  } else if (file === 'read.php') {
    type = 'read';
  } else if (file === 'thread_new.php') {
    type = 'thread_wall';
  } else if (file === 'thread.php') {
    type = 'thread_list';
  } else if (file === 'u.php') {
    type = 'user';
  } else if (file === 'userpay.php') {
    type = 'userpay';
  } else if (file === 'profile.php') {
    type = 'profile';
  } else if (file === 'message.php') {
    type = 'message';
  } else if (/H_name[-=]tasks/i.test(href)) {
    type = 'tasks';
  } else if (file === 'search2.php') {
    type = 'search_results';
  } else if (file === 'search.php') {
    const searchTable = q('#main .t table');
    const searchHeader = searchTable ? (searchTable.querySelector('tr.tr2')?.textContent || '') : '';
    const isSearchResults = Boolean(
      searchTable
      && /主题列表/.test(searchTable.textContent || '')
      && /状态/.test(searchHeader)
      && /标题/.test(searchHeader)
    );
    type = isSearchResults ? 'search_results' : 'search';
  } else if (file === '' || file === 'index.php') {
    type = 'index';
  } else {
    const isKnownContent = Boolean(
      q('tbody[id^="cate_"] tr[id^="fid_"]')
      || q('#ajaxtable')
      || q('#wall .stream li.dcsns-li')
      || q('table.js-post')
      || q('#read_tpc')
    );
    const searchTable = q('#main .t table');
    const searchHeader = searchTable ? (searchTable.querySelector('tr.tr2')?.textContent || '') : '';
    const isSearchResults = Boolean(
      searchTable
      && /主题列表/.test(searchTable.textContent || '')
      && /状态/.test(searchHeader)
      && /标题/.test(searchHeader)
    );
    if (!isKnownContent && q('form[name="login"]')) {
      type = 'login';
    } else if (!isKnownContent && q('form[name="register"]')) {
      type = 'register';
    } else if (q('form[name="FORM"] #editor-content')) {
      type = 'post';
    } else if (q('table.js-post') || q('#read_tpc')) {
      type = 'read';
    } else if (q('#wall .stream li.dcsns-li')) {
      type = 'thread_wall';
    } else if (q('#ajaxtable') && !q('#wall')) {
      type = 'thread_list';
    } else if (q('#u-wrap')) {
      type = 'user';
    } else if (q('#pay_begin') || q('#set-menu li.current a[href*="userpay.php"]')) {
      type = 'userpay';
    } else if (q('#set-wrap #infolist') || q('#set-wrap #msg_receivebox') || q('#set-menu li.current a[href*="message.php"]')) {
      type = 'message';
    } else if (q('#pro_modify') || q('#set-menu li.current a[href*="profile.php"]')) {
      type = 'profile';
    } else if (q('#main a[href*="H_name-tasks"]') && /任务/.test(doc?.title || '')) {
      type = 'tasks';
    } else if (isSearchResults) {
      type = 'search_results';
    } else if (q('form[name="sF"]')) {
      type = 'search';
    } else if (q('tbody[id^="cate_"] tr[id^="fid_"]')) {
      type = 'index';
    }
  }

  let group = 'other';
  if (type === 'index') group = 'index';
  else if (type === 'thread_list' || type === 'thread_wall') group = 'forum';
  else if (type === 'read') group = 'read';
  else if (type === 'post') group = 'post';
  else if (type === 'user') group = 'user';
  else if (type === 'message' || type === 'profile' || type === 'userpay') group = 'settings';
  else if (type === 'tasks') group = 'tasks';
  else if (type === 'search' || type === 'search_results') group = 'search';
  else if (type === 'login' || type === 'register') group = 'auth';
  else if (type === 'redirect') group = 'redirect';

  return {
    type,
    group,
    isForum: group === 'forum',
    isWall: type === 'thread_wall',
    isSettingsCenter: group === 'settings',
    isAuth: group === 'auth'
  };
}
