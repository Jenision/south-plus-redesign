import { el, qs, qsa } from '../../shared/dom.js';
import { store, icon, optics, LG_ACCENTS, applyThemeAttrs } from './state.js';

let toastTimer = null;
export function showToast(msg) {
  let bar = qs('#sp-lg-toast');
  if (!bar) {
    bar = el('div', { id: 'sp-lg-toast', className: 'lg-toast lg-overlay-glass', role: 'status' });
    document.body.appendChild(bar);
  }
  bar.textContent = msg;
  bar.classList.add('is-open');
  optics.refresh(bar);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => bar.classList.remove('is-open'), 2500);
}

const openPopovers = new Set();
export function closeAllPopovers() {
  openPopovers.forEach((p) => p.classList.remove('is-open'));
}
export function openPopoverNear(pop, anchor) {
  closeAllPopovers();
  openPopovers.add(pop);
  pop.classList.add('is-open');
  const r = anchor.getBoundingClientRect();
  const pw = pop.offsetWidth || 240;
  const ph = pop.offsetHeight || 180;
  pop.style.left = `${Math.min(window.innerWidth - pw - 12, Math.max(12, r.left))}px`;
  pop.style.top = `${r.bottom + ph + 10 > window.innerHeight ? Math.max(12, r.top - ph - 8) : r.bottom + 8}px`;
  optics.refresh(pop);
}

export const Lightbox = {
  images: [], idx: 0, root: null, imgEl: null, counterEl: null, openLink: null,
  ensure() {
    if (this.root) return;
    this.imgEl = el('img', { referrerpolicy: 'no-referrer', alt: 'Preview' });
    this.imgEl.addEventListener('click', () => this.imgEl.classList.toggle('is-zoomed'));
    this.counterEl = el('span', { style: 'font-size:13px;font-weight:700;font-family:var(--lg-font-mono);color:#fff;' });
    this.openLink = el('a', { className: 'lg-icon-btn', target: '_blank', rel: 'noopener', style: 'color:#fff;', title: '打开原图', html: icon('open_new') });
    this.root = el('div', { className: 'lg-lightbox', id: 'sp-lg-lightbox' }, [
      this.imgEl,
      el('div', { className: 'lg-lightbox-bar' }, [
        el('button', { type: 'button', className: 'lg-icon-btn', style: 'color:#fff;', html: icon('chevron_left'), onClick: () => this.step(-1) }),
        this.counterEl,
        el('button', { type: 'button', className: 'lg-icon-btn', style: 'color:#fff;', html: icon('chevron_right'), onClick: () => this.step(1) }),
        this.openLink,
        el('button', { type: 'button', className: 'lg-icon-btn', style: 'color:#fff;', html: icon('close'), onClick: () => this.close() })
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
  step(d) { if (!this.images.length) return; this.idx = (this.idx + d + this.images.length) % this.images.length; this.sync(); },
  sync() {
    const src = this.images[this.idx];
    this.imgEl.classList.remove('is-zoomed');
    this.imgEl.src = src;
    this.openLink.href = src;
    this.counterEl.textContent = `${this.idx + 1} / ${this.images.length}`;
  },
  close() { this.root?.classList.remove('is-open'); },
  isOpen() { return Boolean(this.root?.classList.contains('is-open')); }
};

export function renderPagination(pag) {
  if (!pag) return null;
  const nav = el('nav', { className: 'lg-pagination', 'aria-label': '分页' });
  const push = (label, href, cur = false) => {
    nav.appendChild(cur
      ? el('span', { className: 'lg-page-btn is-current', text: label })
      : el('a', { className: 'lg-page-btn', href, text: label }));
  };
  if (pag.prevHref) push('上一页', pag.prevHref);
  if (pag.currentPage > 3 && pag.buildPageUrl(1)) push('首页', pag.buildPageUrl(1));
  pag.items.forEach((it) => { if (!/^[«»<>]+$/.test(it.label)) push(it.label, it.href, it.current); });
  if (pag.totalPages > 0 && pag.currentPage < pag.totalPages - 2 && pag.buildPageUrl(pag.totalPages)) push('末页', pag.buildPageUrl(pag.totalPages));
  if (pag.nextHref) push('下一页', pag.nextHref);

  if (pag.goTemplate || pag.summary) {
    const jump = el('div', { className: 'lg-page-jump' });
    if (pag.summary) jump.appendChild(el('span', { text: `${pag.summary}` }));
    if (pag.goTemplate) {
      const inp = el('input', { type: 'number', min: '1', max: String(pag.totalPages || 9999), placeholder: '页' });
      const go = () => {
        const n = parseInt(inp.value, 10);
        if (!n || n < 1 || (pag.totalPages && n > pag.totalPages)) { showToast(`页码范围 1–${pag.totalPages || 9999}`); return; }
        location.href = pag.buildPageUrl(n);
      };
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); go(); } });
      jump.appendChild(inp);
      jump.appendChild(el('button', { type: 'button', className: 'lg-btn lg-btn-sm lg-btn-tinted', text: '跳转', onClick: go }));
    }
    nav.appendChild(jump);
  }
  return nav;
}

export function createControlCenter(onClose) {
  const seg = (key, opts, refreshOptics = false) => {
    const wrap = el('div', { className: 'lg-segmented', style: 'width:100%;justify-content:space-between;' });
    const buttons = [];
    opts.forEach(({ val, label }) => {
      const btn = el('button', {
        type: 'button',
        className: `lg-seg-btn ${store.get(key) === val ? 'is-active' : ''}`,
        dataset: { val },
        style: 'flex:1;',
        text: label,
        onClick: () => {
          store.set(key, val);
          applyThemeAttrs();
          if (refreshOptics) optics.onConfigChange();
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

  const swatchRow = el('div', { className: 'lg-swatch-row' });
  LG_ACCENTS.forEach((a) => {
    const btn = el('button', {
      type: 'button',
      className: `lg-swatch ${store.get('accent') === a.id ? 'is-active' : ''}`,
      title: a.name,
      style: `background:${a.swatch};`,
      html: store.get('accent') === a.id ? icon('check') : '',
      onClick: () => {
        store.set('accent', a.id);
        applyThemeAttrs();
        qsa('.lg-swatch', swatchRow).forEach((s, i) => {
          const act = LG_ACCENTS[i].id === a.id;
          s.classList.toggle('is-active', act);
          s.innerHTML = act ? icon('check') : '';
        });
        showToast(`强调色：${a.name}`);
      }
    });
    swatchRow.appendChild(btn);
  });

  const makeToggle = (key, label) => {
    const btn = el('button', {
      type: 'button',
      className: `lg-btn lg-btn-sm ${store.get(key) ? 'lg-btn-primary' : ''}`,
      style: 'flex:1;',
      text: label,
      onClick: () => {
        const next = !store.get(key);
        store.set(key, next);
        applyThemeAttrs();
        btn.className = `lg-btn lg-btn-sm ${next ? 'lg-btn-primary' : ''}`;
      }
    });
    return btn;
  };

  return el('section', { className: 'lg-control-center lg-overlay-glass', id: 'sp-lg-control-center', 'aria-label': '控制中心' }, [
    el('div', { style: 'display:flex;align-items:center;justify-content:space-between;' }, [
      el('strong', { text: 'Liquid Glass 控制中心', style: 'font-size:15px;' }),
      el('button', { type: 'button', className: 'lg-icon-btn', html: icon('close'), onClick: onClose })
    ]),
    el('div', { className: 'lg-cc-tile' }, [
      el('span', { className: 'lg-cc-label', text: '外观模式' }),
      seg('colorMode', [{ val: 'auto', label: '自动' }, { val: 'light', label: '浅色' }, { val: 'dark', label: '深色' }], true)
    ]),
    el('div', { className: 'lg-cc-tile' }, [
      el('span', { className: 'lg-cc-label', text: '玻璃通透度' }),
      seg('glassStyle', [{ val: 'clear', label: '水晶高透' }, { val: 'standard', label: '标准玻璃' }, { val: 'tinted', label: '高对比磨砂' }], true)
    ]),
    el('div', { className: 'lg-cc-tile' }, [
      el('span', { className: 'lg-cc-label', text: '光学折射与棱镜色散' }),
      seg('refractionStrength', [{ val: 'subtle', label: '柔和' }, { val: 'standard', label: '标准折射' }, { val: 'strong', label: 'RGB 棱镜' }], true)
    ]),
    el('div', { className: 'lg-cc-tile' }, [
      el('span', { className: 'lg-cc-label', text: '环境强调色' }),
      swatchRow
    ]),
    el('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;' }, [
      makeToggle('wideMode', '宽屏画布'),
      makeToggle('collapseNoticeByDefault', '折叠公告'),
      makeToggle('collapsePinnedByDefault', '折叠置顶')
    ]),
    el('div', { className: 'lg-cc-tile' }, [
      el('span', { className: 'lg-cc-label', text: '密度与阅读字号' }),
      el('div', { style: 'display:flex;gap:8px;' }, [
        seg('density', [{ val: 'comfortable', label: '舒适' }, { val: 'compact', label: '紧凑' }]),
        seg('fontSize', [{ val: 'small', label: '小' }, { val: 'medium', label: '中' }, { val: 'large', label: '大' }])
      ])
    ])
  ]);
}

export function createSpotlight(forumTree, userCtx, onClose) {
  const inp = el('input', { type: 'search', placeholder: 'Spotlight 搜索版块、子版块、快捷命令或按 Enter 全站搜索...' });
  const list = el('div', { className: 'lg-spot-list' });

  const quickCommands = [
    { label: '返回论坛首页', sub: 'index.php', href: 'index.php' },
    { label: '最新帖子动态', sub: 'search2.php', href: 'search2.php?orderway-postdate-asc-desc-newatc-1.html' },
    { label: '社区论坛任务', sub: '领取 SP 币', href: 'plugin.php?H_name-tasks.html' },
    { label: '短消息中心', sub: 'message.php', href: 'message.php' },
    { label: '账号与设置中心', sub: 'profile.php', href: 'profile.php' },
    { label: '积分与钱包', sub: 'userpay.php', href: 'userpay.php' },
    { label: '个人空间', sub: userCtx.username, href: userCtx.userHref }
  ];

  const flatBoards = [];
  forumTree.forEach((cat) => {
    (cat.boards || []).forEach((b) => {
      flatBoards.push({ label: b.name, sub: cat.title, href: b.href });
      (b.subs || []).forEach((s) => flatBoards.push({ label: `${b.name} › ${s.name}`, sub: cat.title, href: s.href }));
    });
  });

  const render = (kw = '') => {
    list.innerHTML = '';
    const q = kw.trim().toLowerCase();
    const pool = [...quickCommands, ...flatBoards];
    const hits = q ? pool.filter((it) => `${it.label} ${it.sub}`.toLowerCase().includes(q)).slice(0, 18) : pool.slice(0, 14);
    if (q) {
      list.appendChild(el('a', {
        className: 'lg-spot-item',
        href: `search.php?keyword=${encodeURIComponent(kw.trim())}`
      }, [
        el('span', { text: `全站搜索「${kw.trim()}」` }),
        el('span', { className: 'lg-kbd', text: 'Enter' })
      ]));
    }
    hits.forEach((h) => {
      list.appendChild(el('a', { className: 'lg-spot-item', href: h.href }, [
        el('span', { text: h.label }),
        el('span', { style: 'font-size:12px;color:var(--lg-text-secondary);', text: h.sub })
      ]));
    });
  };

  inp.addEventListener('input', () => render(inp.value));
  inp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && inp.value.trim()) {
      const first = qs('a.lg-spot-item', list);
      if (first) location.href = first.href;
    }
  });
  render();

  const root = el('section', { className: 'lg-spotlight lg-overlay-glass', id: 'sp-lg-spotlight', role: 'dialog', 'aria-label': 'Spotlight' }, [
    el('div', { className: 'lg-spot-input-wrap' }, [
      el('span', { html: icon('search'), style: 'color:var(--lg-accent);display:inline-flex;' }),
      inp,
      el('button', { type: 'button', className: 'lg-icon-btn', html: icon('close'), onClick: onClose })
    ]),
    list
  ]);
  return { root, focus: () => { inp.value = ''; render(); setTimeout(() => inp.focus(), 40); } };
}

export function createForumDrawer(forumTree, onClose) {
  const body = el('div', { style: 'flex:1;overflow-y:auto;padding:12px 16px 20px;display:flex;flex-direction:column;gap:12px;' });
  if (!forumTree.length) {
    body.appendChild(el('div', { className: 'lg-card', text: '访问首页后将自动缓存全站版块目录。' }));
  } else {
    forumTree.forEach((cat) => {
      const group = el('div', { style: 'display:flex;flex-direction:column;gap:6px;' }, [
        el('div', { className: 'lg-side-section', text: cat.title })
      ]);
      (cat.boards || []).forEach((b) => {
        group.appendChild(el('a', { className: 'lg-side-item', href: b.href, text: b.name }));
        if (b.subs?.length) {
          group.appendChild(el('div', { style: 'display:flex;flex-wrap:wrap;gap:5px;padding-left:14px;' }, b.subs.slice(0, 10).map((s) =>
            el('a', { className: 'lg-sub-chip', href: s.href, text: s.name })
          )));
        }
      });
      body.appendChild(group);
    });
  }
  return el('aside', { className: 'lg-drawer lg-overlay-glass', id: 'sp-lg-drawer' }, [
    el('div', { style: 'padding:16px 18px 10px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--lg-sep);' }, [
      el('strong', { text: '全部版块', style: 'font-size:15.5px;' }),
      el('button', { type: 'button', className: 'lg-icon-btn', html: icon('close'), onClick: onClose })
    ]),
    body
  ]);
}
