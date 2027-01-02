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

export function toSameOriginUrl(relOrAbs) {
  if (!relOrAbs) return '';
  try {
    const hasHttpLoc = typeof location !== 'undefined' && /^https?:$/i.test(location.protocol);
    const base = hasHttpLoc
      ? `${location.origin}${location.pathname.replace(/[^/]*$/, '')}`
      : 'https://south-plus.net/';
    const u = new URL(relOrAbs, base);
    if (hasHttpLoc && u.origin !== location.origin) {
      return `${location.origin}${u.pathname}${u.search}${u.hash}`;
    }
    return u.href;
  } catch (_) {
    return relOrAbs;
  }
}

export function classifyFavorResponse(txt, httpOk = true) {
  const clean = String(txt || '').trim();
  if (/未登录|没有登录|请先登录|请登录|失败|错误|非法|无权|没有权限|不存在|无法|不能/.test(clean)) {
    return { ok: false, message: clean || '收藏请求未生效，请先登录' };
  }
  if (/已收藏|已经收藏|重复/.test(clean)) {
    return { ok: true, duplicate: true, message: clean || '该主题已在收藏夹中' };
  }
  if (/成功|收藏/.test(clean)) {
    return { ok: true, duplicate: false, message: clean || '已加入个人收藏' };
  }
  return { ok: false, message: clean || (httpOk ? '收藏请求未生效，请先登录' : '收藏请求失败') };
}

export async function favorThread(tid, { onNotify, onDone } = {}) {
  if (!tid) return false;
  const verify = getVerifyHash();
  const url = toSameOriginUrl(`pw_ajax.php?action=favor&tid=${encodeURIComponent(tid)}${verify ? `&verify=${encodeURIComponent(verify)}` : ''}&nowtime=${Date.now()}`);
  try {
    const res = await fetch(url, { credentials: 'include' });
    const txt = parseAjaxText(await res.text());
    const result = classifyFavorResponse(txt, res.ok);
    if (result.ok) {
      onDone?.(true);
      onNotify?.(result.message);
      return true;
    }
    onNotify?.(result.message);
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
  const url = toSameOriginUrl(`pw_ajax.php?action=shortcut&fid=${encodeURIComponent(fid)}${verify ? `&verify=${encodeURIComponent(verify)}` : ''}&nowtime=${Date.now()}`);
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

export function parseDocumentWriteFeed(scriptText) {
  const items = [];
  const seen = new Set();
  const normalized = String(scriptText || '').replace(/\\(["'])/g, '$1');
  const tmp = typeof document !== 'undefined' ? document.createElement('textarea') : null;
  for (const m of normalized.matchAll(/<a\s+[^>]*href=(?:['"]([^'"]+)['"]|([^\s>]+))[^>]*>([\s\S]*?)<\/a>/gi)) {
    const href = m[1] || m[2] || '';
    const raw = m[3] || '';
    const stripped = raw.replace(/<[^>]+>/g, '');
    const title = cleanFeedTitle(tmp ? ((tmp.innerHTML = stripped), tmp.value) : stripped);
    if (!title || !href) continue;
    const key = parseTidFromHref(href) || href;
    if (seen.has(key)) continue;
    seen.add(key);
    items.push({ title, href, meta: '' });
  }
  return items;
}

const FEEDS_CACHE_KEY = 'sp_shared_feeds_v2';

function writeFeedsSessionCache(mapObj) {
  try {
    sessionStorage.setItem(FEEDS_CACHE_KEY, JSON.stringify({ ts: Date.now(), data: mapObj }));
  } catch (_) {
    /* ignore */
  }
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
    } else if (/\.\.$/.test(existing.title) && item.title.length > existing.title.length && !/\.\.$/.test(item.title)) {
      existing.title = item.title;
    }
  };

  try {
    if (feedState.scriptSrc) {
      const expandedSrc = toSameOriginUrl(
        feedState.scriptSrc
          .replace(/num=\d+/i, `num=${maxCount}`)
          .replace(/length=\d+/i, 'length=96')
      );
      const res = await fetch(expandedSrc, { credentials: 'include' });
      if (res.ok) {
        parseDocumentWriteFeed(await res.text()).forEach(upsert);
      }
    }
  } catch (_) {
    /* ignore */
  }

  // Only merge initial truncated items for entries not already fetched in full
  (feedState.initialItems || []).forEach(upsert);

  if (merged.length < 8 && feedState.boardHref) {
    try {
      const res = await fetch(toSameOriginUrl(feedState.boardHref), { credentials: 'include' });
      if (res.ok) {
        const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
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
    } catch (_) {
      /* ignore */
    }
  }

  return merged.slice(0, maxCount);
}

/**
 * Hydrates all 4 homepage feeds from sessionStorage immediately and prefetches
 * all expanded new.php endpoints in parallel on mount so tab switches never jump.
 */
const FEEDS_CACHE_TTL = 5 * 60 * 1000;
const FEEDS_REVALIDATE_MS = 30 * 1000;

export function createFeedsController(feeds, onChange) {
  let cachedTs = 0;
  let cached = {};
  try {
    const raw = sessionStorage.getItem(FEEDS_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && (Date.now() - parsed.ts) < FEEDS_CACHE_TTL && parsed.data) {
        cachedTs = parsed.ts;
        cached = parsed.data;
      }
    }
  } catch (_) {
    /* ignore */
  }

  const itemsById = new Map();
  const readyIds = new Set();

  feeds.forEach((f) => {
    if (Array.isArray(cached[f.id]) && cached[f.id].length >= 6) {
      itemsById.set(f.id, cached[f.id]);
      readyIds.add(f.id);
    } else {
      itemsById.set(f.id, f.initialItems || []);
    }
  });

  const prefetchTargets = (targets) => {
    if (!targets.length) return;
    Promise.all(targets.map(async (f) => {
      const full = await loadExpandedFeedItems(f, 16);
      if (full.length) {
        itemsById.set(f.id, full);
        readyIds.add(f.id);
      }
    })).then(() => {
      const snap = {};
      itemsById.forEach((val, key) => { if (readyIds.has(key)) snap[key] = val; });
      if (Object.keys(snap).length) writeFeedsSessionCache(snap);
      onChange?.();
    }).catch(() => {});
  };

  const coldTargets = feeds.filter((f) => !readyIds.has(f.id) && f.scriptSrc);
  if (coldTargets.length) {
    prefetchTargets(coldTargets);
  } else if (Date.now() - cachedTs > FEEDS_REVALIDATE_MS) {
    // Stale-while-revalidate: keep full cached items visible immediately, refresh silently
    prefetchTargets(feeds.filter((f) => f.scriptSrc));
  }

  return {
    getItems(feedId, overviewLimit = 5) {
      const list = itemsById.get(feedId) || [];
      return overviewLimit > 0 ? list.slice(0, overviewLimit) : list;
    },
    isReady(feedId) {
      return readyIds.has(feedId);
    }
  };
}
