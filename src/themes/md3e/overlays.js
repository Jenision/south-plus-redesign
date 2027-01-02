import { el, qs, qsa } from '../../shared/dom.js';
import { store, icon, MD3E_PALETTES, applyThemeAttrs } from './state.js';

let snackTimer = null;
export function showSnackbar(msg) {
  let bar = qs('#sp-md3e-snackbar');
  if (!bar) {
    bar = el('div', { id: 'sp-md3e-snackbar', className: 'm3-snackbar', role: 'status' });
    document.body.appendChild(bar);
  }
  bar.textContent = msg;
  bar.classList.add('is-open');
  clearTimeout(snackTimer);
  snackTimer = setTimeout(() => bar.classList.remove('is-open'), 2600);
}

const activePopovers = new Set();
export function closeAllPopovers() {
  activePopovers.forEach((p) => p.classList.remove('is-open'));
}
export function openPopoverNear(pop, anchor) {
  closeAllPopovers();
  activePopovers.add(pop);
  pop.classList.add('is-open');
  const r = anchor.getBoundingClientRect();
  const pw = pop.offsetWidth || 240;
  const ph = pop.offsetHeight || 180;
  const left = Math.min(window.innerWidth - pw - 12, Math.max(12, r.left));
  const top = r.bottom + ph + 10 > window.innerHeight ? Math.max(12, r.top - ph - 8) : r.bottom + 8;
  pop.style.left = `${left}px`;
  pop.style.top = `${top}px`;
}

export const Lightbox = {
  images: [],
  idx: 0,
  root: null,
  imgEl: null,
  counterEl: null,
  openLink: null,
  ensure() {
    if (this.root) return;
    this.imgEl = el('img', { referrerpolicy: 'no-referrer', alt: 'Preview' });
    this.imgEl.addEventListener('click', () => this.imgEl.classList.toggle('is-zoomed'));
    this.counterEl = el('span', { style: 'font-size:13px;font-weight:700;font-family:var(--md-font-mono);' });
    this.openLink = el('a', { className: 'm3-icon-btn', target: '_blank', rel: 'noopener', title: '新标签打开原图', style: 'color:#fff;', html: icon('open_new') });
    this.root = el('div', { className: 'm3-lightbox', id: 'sp-md3e-lightbox' }, [
      this.imgEl,
      el('div', { className: 'm3-lightbox-bar' }, [
        el('button', { type: 'button', className: 'm3-icon-btn', style: 'color:#fff;', html: icon('chevron_left'), onClick: () => this.step(-1) }),
        this.counterEl,
        el('button', { type: 'button', className: 'm3-icon-btn', style: 'color:#fff;', html: icon('chevron_right'), onClick: () => this.step(1) }),
        this.openLink,
        el('button', { type: 'button', className: 'm3-icon-btn', style: 'color:#fff;', html: icon('close'), onClick: () => this.close() })
      ])
    ]);
    this.root.addEventListener('click', (e) => { if (e.target === this.root) this.close(); });
    document.body.appendChild(this.root);
  },
  open(list, index = 0) {
    if (!list?.length) return;
    this.ensure();
    this.images = list;
    this.idx = Math.max(0, Math.min(index, list.length - 1));
    this.sync();
    this.root.classList.add('is-open');
  },
  step(d) {
    if (!this.images.length) return;
    this.idx = (this.idx + d + this.images.length) % this.images.length;
    this.sync();
  },
  sync() {
    const src = this.images[this.idx];
    this.imgEl.classList.remove('is-zoomed');
    this.imgEl.src = src;
    this.openLink.href = src;
    this.counterEl.textContent = `${this.idx + 1} / ${this.images.length}`;
  },
  close() {
    this.root?.classList.remove('is-open');
  },
  isOpen() {
    return Boolean(this.root?.classList.contains('is-open'));
  }
};

export function renderPagination(pag) {
  if (!pag) return null;
  const nav = el('nav', { className: 'm3-pagination', 'aria-label': '分页导航' });
  const pushPage = (label, href, isCurrent = false) => {
    if (isCurrent) {
      nav.appendChild(el('span', { className: 'm3-page-btn is-current', text: label }));
    } else if (href) {
      nav.appendChild(el('a', { className: 'm3-page-btn', href, text: label }));
    }
  };

  if (pag.prevHref) pushPage('上一页', pag.prevHref);
  if (pag.currentPage > 3 && pag.buildPageUrl(1)) pushPage('首页', pag.buildPageUrl(1));
  pag.items.forEach((it) => {
    if (/^[«»<>]+$/.test(it.label)) return;
    pushPage(it.label, it.href, it.current);
  });
  if (pag.totalPages > 0 && pag.currentPage < pag.totalPages - 2 && pag.buildPageUrl(pag.totalPages)) {
    pushPage('末页', pag.buildPageUrl(pag.totalPages));
  }
  if (pag.nextHref) pushPage('下一页', pag.nextHref);

  if (pag.goTemplate || pag.summary) {
    const jumpWrap = el('div', { className: 'm3-page-jump' });
    if (pag.summary) jumpWrap.appendChild(el('span', { text: `第 ${pag.summary} 页` }));
    if (pag.goTemplate) {
      const inp = el('input', { type: 'number', min: '1', max: String(pag.totalPages || 9999), placeholder: '页码' });
      const go = () => {
        const n = parseInt(inp.value, 10);
        if (!n || n < 1 || (pag.totalPages && n > pag.totalPages)) {
          showSnackbar(`请输入 1–${pag.totalPages || 9999} 之间的页码`);
          return;
        }
        location.href = pag.buildPageUrl(n);
      };
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); go(); } });
      jumpWrap.appendChild(inp);
      jumpWrap.appendChild(el('button', { type: 'button', className: 'm3-btn m3-btn-sm m3-btn-tonal', text: '跳转', onClick: go }));
    }
    nav.appendChild(jumpWrap);
  }
  return nav;
}

export function createForumDrawer(forumTree, userCtx, onClose) {
  const searchInp = el('input', {
    type: 'search',
    placeholder: '搜索主版块或子版块（如 茶馆、免空、GALGAME）...',
    style: 'width:100%;height:40px;padding:0 14px;border-radius:999px;border:1px solid var(--md-outline-variant);background:var(--md-surface-container-high);color:var(--md-on-surface);outline:none;font-size:13px;'
  });
  const body = el('div', { className: 'm3-drawer-body' });

  const renderList = (kw = '') => {
    body.innerHTML = '';
    const q = kw.trim().toLowerCase();
    if (userCtx.shortcuts?.length && !q) {
      body.appendChild(el('div', {}, [
        el('div', { text: '常用 / 收藏版块', style: 'font-size:12px;font-weight:700;color:var(--md-primary);margin-bottom:8px;' }),
        el('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;' }, userCtx.shortcuts.map((s) =>
          el('a', { className: 'm3-chip', href: s.href, text: s.name })
        ))
      ]));
    }
    if (!forumTree.length) {
      body.appendChild(el('div', { className: 'm3-card', text: '请先访问首页以缓存全站版块目录。' }));
      return;
    }
    let matched = 0;
    forumTree.forEach((cat) => {
      const catHit = q && cat.title.toLowerCase().includes(q);
      const entries = [];
      (cat.boards || []).forEach((b) => {
        const subs = b.subs || [];
        const bHit = !q || catHit || b.name.toLowerCase().includes(q);
        const sHits = q ? subs.filter((s) => bHit || s.name.toLowerCase().includes(q)) : subs;
        if (bHit || sHits.length) entries.push({ board: b, subs: sHits });
      });
      if (!entries.length) return;
      matched += entries.length;
      const section = el('div', { style: 'display:flex;flex-direction:column;gap:8px;' }, [
        el('a', { href: cat.href, text: cat.title, style: 'font-size:12.5px;font-weight:800;color:var(--md-on-surface-variant);' })
      ]);
      entries.forEach(({ board, subs }) => {
        section.appendChild(el('a', { className: 'm3-chip', href: board.href, text: board.name, style: 'align-self:flex-start;font-weight:700;' }));
        if (subs.length) {
          const wrap = el('div', { className: 'm3-drawer-subwrap' });
          const limit = q ? subs.length : 8;
          subs.forEach((s, idx) => {
            wrap.appendChild(el('a', { className: 'm3-drawer-subchip', href: s.href, text: s.name, style: idx >= limit ? 'display:none;' : '' }));
          });
          if (!q && subs.length > limit) {
            const moreBtn = el('button', {
              type: 'button',
              className: 'm3-drawer-subchip',
              text: `+${subs.length - limit} 展开`,
              onClick: () => {
                qsa('a', wrap).forEach((a) => { a.style.display = ''; });
                moreBtn.remove();
              }
            });
            wrap.appendChild(moreBtn);
          }
          section.appendChild(wrap);
        }
      });
      body.appendChild(section);
    });
    if (!matched) body.appendChild(el('div', { className: 'm3-card', text: '未匹配到相关版块。' }));
  };

  searchInp.addEventListener('input', () => renderList(searchInp.value));
  renderList();

  const drawer = el('aside', { className: 'm3-drawer', id: 'sp-md3e-drawer', 'aria-label': '全站版块目录' }, [
    el('div', { className: 'm3-drawer-head' }, [
      el('strong', { text: '全部版块目录', style: 'font-family:var(--md-font-brand);font-size:16px;' }),
      el('button', { type: 'button', className: 'm3-icon-btn', html: icon('close'), onClick: onClose })
    ]),
    el('div', { style: 'padding:12px 18px 4px;' }, [searchInp]),
    body
  ]);
  return { drawer, focusSearch: () => setTimeout(() => searchInp.focus(), 60) };
}

export function createSettingsDialog(onClose) {
  const seg = (key, opts) => {
    const wrap = el('div', { className: 'm3-segmented' });
    const buttons = [];
    opts.forEach(({ val, label }) => {
      const btn = el('button', {
        type: 'button',
        className: `m3-seg-btn ${store.get(key) === val ? 'is-active' : ''}`,
        dataset: { val },
        text: label,
        onClick: () => {
          store.set(key, val);
          applyThemeAttrs();
        }
      });
      buttons.push(btn);
      wrap.appendChild(btn);
    });
    store.onChange((_, changedKey) => {
      if (changedKey === key || changedKey === '*') {
        const cur = store.get(key);
        buttons.forEach((b) => b.classList.toggle('is-active', b.dataset.val === cur));
      }
    });
    return wrap;
  };

  const swatchRow = el('div', { className: 'm3-swatch-row' });
  MD3E_PALETTES.forEach((p) => {
    const btn = el('button', {
      type: 'button',
      className: `m3-swatch ${store.get('palette') === p.id ? 'is-active' : ''}`,
      title: p.name,
      style: `background:${p.swatch};`,
      html: store.get('palette') === p.id ? icon('check') : '',
      onClick: () => {
        store.set('palette', p.id);
        applyThemeAttrs();
        qsa('.m3-swatch', swatchRow).forEach((s, i) => {
          const active = MD3E_PALETTES[i].id === p.id;
          s.classList.toggle('is-active', active);
          s.innerHTML = active ? icon('check') : '';
        });
        showSnackbar(`已切换至「${p.name}」动态色板`);
      }
    });
    swatchRow.appendChild(btn);
  });

  const toggleBtn = (key, onLabel = '已开启', offLabel = '已关闭') => {
    const btn = el('button', {
      type: 'button',
      className: `m3-btn m3-btn-sm ${store.get(key) ? 'm3-btn-tonal' : 'm3-btn-outlined'}`,
      text: store.get(key) ? onLabel : offLabel,
      onClick: () => {
        const next = !store.get(key);
        store.set(key, next);
        applyThemeAttrs();
        btn.className = `m3-btn m3-btn-sm ${next ? 'm3-btn-tonal' : 'm3-btn-outlined'}`;
        btn.textContent = next ? onLabel : offLabel;
      }
    });
    return btn;
  };

  return el('section', { className: 'm3-dialog', id: 'sp-md3e-settings', role: 'dialog', 'aria-label': 'MD3E 外观设置' }, [
    el('div', { style: 'display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;' }, [
      el('h2', { text: 'MD3E 外观与偏好设置', style: 'margin:0;font-family:var(--md-font-brand);font-size:18px;' }),
      el('button', { type: 'button', className: 'm3-icon-btn', html: icon('close'), onClick: onClose })
    ]),
    el('div', { className: 'm3-setting-row' }, [
      el('span', { text: '外观模式', style: 'font-weight:600;' }),
      seg('colorMode', [{ val: 'auto', label: '跟随系统' }, { val: 'light', label: '浅色' }, { val: 'dark', label: '深色' }])
    ]),
    el('div', { className: 'm3-setting-row' }, [
      el('span', { text: 'Expressive 动态色板', style: 'font-weight:600;' }),
      swatchRow
    ]),
    el('div', { className: 'm3-setting-row' }, [
      el('span', { text: '信息密度', style: 'font-weight:600;' }),
      seg('density', [{ val: 'comfortable', label: '舒适' }, { val: 'compact', label: '紧凑' }])
    ]),
    el('div', { className: 'm3-setting-row' }, [
      el('span', { text: '看帖字号', style: 'font-weight:600;' }),
      seg('fontSize', [{ val: 'small', label: '小' }, { val: 'medium', label: '中' }, { val: 'large', label: '大' }])
    ]),
    el('div', { className: 'm3-setting-row' }, [
      el('span', { text: '宽屏画布', style: 'font-weight:600;' }),
      toggleBtn('wideMode', '宽屏', '标准')
    ]),
    el('div', { className: 'm3-setting-row' }, [
      el('span', { text: '默认折叠版块公告', style: 'font-weight:600;' }),
      toggleBtn('collapseNoticeByDefault')
    ]),
    el('div', { className: 'm3-setting-row' }, [
      el('span', { text: '默认折叠置顶/公告帖', style: 'font-weight:600;' }),
      toggleBtn('collapsePinnedByDefault')
    ])
  ]);
}
