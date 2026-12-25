import { qs, qsa, parseTidFromHref, isAdElement } from './dom.js';

export function getVerifyHash(doc = document) {
  const inp = qs('input[name="verify"]', doc);
  if (inp?.value) return inp.value.trim();
  const a = qs('a[href*="verify-"], a[href*="verify="]', doc);
  const href = a?.getAttribute('href') || '';
  const m = href.match(/verify[-=]([a-z0-9]+)/i);
  if (m) return m[1];
  const html = doc?.documentElement?.innerHTML || '';
  const hm = html.match(/verifyhash\s*=\s*['"]([a-z0-9]+)['"]/i);
  return hm ? hm[1] : '';
}

export function parseAjaxText(raw) {
  if (!raw) return '';
  const cdata = raw.match(/<!\[CDATA\[([\s\S]*?)\]\]>/i);
  const body = cdata ? cdata[1] : raw;
  return body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

export async function favorThread(tid, { onNotify, onDone } = {}) {
  if (!tid) return false;
  const verify = getVerifyHash();
  const url = `pw_ajax.php?action=favor&tid=${encodeURIComponent(tid)}${verify ? `&verify=${encodeURIComponent(verify)}` : ''}&nowtime=${Date.now()}`;
  try {
    const res = await fetch(url, { credentials: 'include' });
    const txt = parseAjaxText(await res.text());
    if (/已收藏|已经收藏|重复/.test(txt)) {
      onDone?.(true);
      onNotify?.(txt || '该主题已在收藏夹中');
      return true;
    }
    if (/成功|收藏/.test(txt) || res.ok) {
      onDone?.(true);
      onNotify?.(txt || '已加入个人收藏');
      return true;
    }
    onNotify?.(txt || '收藏请求未生效，请先登录');
    return false;
  } catch (_) {
    onNotify?.('网络异常，收藏失败');
    return false;
  }
}

export async function toggleForumShortcut(fid, origAnchor, { onNotify, onDone } = {}) {
  if (origAnchor && typeof origAnchor.onclick === 'function') {
    try {
      origAnchor.click();
      onDone?.(true);
      onNotify?.('已触发版块收藏切换');
      return true;
    } catch (_) {
      /* fallback to fetch */
    }
  }
  if (!fid) return false;
  const verify = getVerifyHash();
  const url = `pw_ajax.php?action=shortcut&fid=${encodeURIComponent(fid)}${verify ? `&verify=${encodeURIComponent(verify)}` : ''}&nowtime=${Date.now()}`;
  try {
    const res = await fetch(url, { credentials: 'include' });
    const txt = parseAjaxText(await res.text());
    onDone?.(true);
    onNotify?.(txt || '已更新常用版块');
    return true;
  } catch (_) {
    onNotify?.('版块收藏操作失败');
    return false;
  }
}

function cleanFeedTitle(txt) {
  return String(txt || '').replace(/^[\s●•·]+/, '').trim();
}

export async function loadExpandedFeedItems(feedState, maxCount = 16) {
  const merged = [];
  const byKey = new Map();
  const upsert = (item) => {
    if (!item?.title) return;
    const key = parseTidFromHref(item.href) || item.href;
    const existing = byKey.get(key);
    if (!existing) {
      const entry = { title: item.title, href: item.href, meta: item.meta || '' };
      byKey.set(key, entry);
      merged.push(entry);
    } else {
      if (/\.\.$/.test(existing.title) && item.title.length > existing.title.length && !/\.\.$/.test(item.title)) {
        existing.title = item.title;
      }
      if (!existing.meta && item.meta) existing.meta = item.meta;
    }
  };

  (feedState.initialItems || []).forEach(upsert);

  try {
    if (feedState.scriptSrc) {
      const expandedSrc = feedState.scriptSrc
        .replace(/num=\d+/i, `num=${maxCount}`)
        .replace(/length=\d+/i, 'length=96');
      const res = await fetch(expandedSrc, { credentials: 'include' });
      if (res.ok) {
        const text = await res.text();
        const tmp = document.createElement('div');
        for (const m of text.matchAll(/<a\s+[^>]*href=['"]([^'"]+)['"][^>]*>([\s\S]*?)<\/a>/gi)) {
          tmp.innerHTML = m[2];
          const t = cleanFeedTitle(tmp.textContent);
          if (t) upsert({ title: t, href: m[1], meta: '' });
        }
      }
    }
  } catch (_) {
    /* ignore */
  }

  try {
    if (merged.length < maxCount && feedState.boardHref) {
      const res = await fetch(feedState.boardHref, { credentials: 'include' });
      if (res.ok) {
        const html = await res.text();
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const rows = qsa('#ajaxtable tr', doc);
        let inNormal = !rows.some((r) => r.classList.contains('tr2') && /普通主题/.test(r.textContent));
        for (const tr of rows) {
          if (tr.classList.contains('tr2')) {
            if (/普通主题/.test(tr.textContent)) inNormal = true;
            continue;
          }
          if (!tr.classList.contains('tr3') || !inNormal || isAdElement(tr)) continue;
          const cells = qsa(':scope > td, :scope > th', tr);
          if (cells.length < 4) continue;
          const titleA = qs('h3 a', cells[1]) || qs('a', cells[1]);
          if (!titleA) continue;
          const author = qs('a', cells[2])?.textContent.trim() || '';
          const stat = cells[3]?.textContent.replace(/\s+/g, ' ').trim() || '';
          upsert({
            title: cleanFeedTitle(titleA.textContent),
            href: titleA.getAttribute('href') || '#',
            meta: [author, stat].filter(Boolean).join(' · ')
          });
          if (merged.length >= maxCount) break;
        }
      }
    }
  } catch (_) {
    /* ignore */
  }

  return merged.slice(0, maxCount);
}
