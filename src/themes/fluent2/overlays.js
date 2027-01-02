import { el, qs, qsa } from '../../shared/dom.js';
import { store, icon, FL2_ACCENTS, applyThemeAttrs } from './state.js';

let toastTimer = null;
export function showToast(msg) {
  let bar = qs('#sp-fl2-toast');
  if (!bar) {
    bar = el('div', { id: 'sp-fl2-toast', className: 'fl-toast', role: 'status' });
    document.body.appendChild(bar);
  }
  bar.textContent = msg;
  bar.classList.add('is-open');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => bar.classList.remove('is-open'), 2500);
}

const popovers = new Set();
export function closeAllPopovers() { popovers.forEach((p) => p.classList.remove('is-open')); }
export function openPopoverNear(pop, anchor) {
  closeAllPopovers();
  popovers.add(pop);
  pop.classList.add('is-open');
  const r = anchor.getBoundingClientRect();
  const pw = pop.offsetWidth || 220;
  const ph = pop.offsetHeight || 160;
  pop.style.left = `${Math.min(window.innerWidth - pw - 12, Math.max(12, r.left))}px`;
  pop.style.top = `${r.bottom + ph + 10 > window.innerHeight ? Math.max(12, r.top - ph - 8) : r.bottom + 6}px`;
}

export const Lightbox = {
  images: [], idx: 0, root: null, imgEl: null, counterEl: null, openLink: null,
  ensure() {
    if (this.root) return;
    this.imgEl = el('img', { referrerpolicy: 'no-referrer', alt: 'Preview' });
    this.imgEl.addEventListener('click', () => this.imgEl.classList.toggle('is-zoomed'));
    this.counterEl = el('span', { style: 'font-size:13px;font-weight:600;font-family:var(--fl-font-mono);color:#fff;' });
    this.openLink = el('a', { className: 'fl-icon-btn', target: '_blank', rel: 'noopener', style: 'color:#fff;', title: '打开原图', html: icon('open_new') });
    this.root = el('div', { className: 'fl-lightbox', id: 'sp-fl2-lightbox' }, [
      this.imgEl,
      el('div', { className: 'fl-lightbox-bar' }, [
        el('button', { type: 'button', className: 'fl-icon-btn', style: 'color:#fff;', html: icon('chevron_left'), onClick: () => this.step(-1) }),
        this.counterEl,
        el('button', { type: 'button', className: 'fl-icon-btn', style: 'color:#fff;', html: icon('chevron_right'), onClick: () => this.step(1) }),
        this.openLink,
        el('button', { type: 'button', className: 'fl-icon-btn', style: 'color:#fff;', html: icon('close'), onClick: () => this.close() })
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
  const nav = el('nav', { className: 'fl-pagination', 'aria-label': '分页' });
  const push = (label, href, cur = false) => {
    nav.appendChild(cur
      ? el('span', { className: 'fl-page-btn is-current', text: label })
      : el('a', { className: 'fl-page-btn', href, text: label }));
  };
  if (pag.prevHref) push('上一页', pag.prevHref);
  if (pag.currentPage > 3 && pag.buildPageUrl(1)) push('首页', pag.buildPageUrl(1));
  pag.items.forEach((it) => { if (!/^[«»<>]+$/.test(it.label)) push(it.label, it.href, it.current); });
  if (pag.totalPages > 0 && pag.currentPage < pag.totalPages - 2 && pag.buildPageUrl(pag.totalPages)) push('末页', pag.buildPageUrl(pag.totalPages));
  if (pag.nextHref) push('下一页', pag.nextHref);

  if (pag.goTemplate || pag.summary) {
    const jump = el('div', { className: 'fl-page-jump' });
    if (pag.summary) jump.appendChild(el('span', { text: pag.summary }));
    if (pag.goTemplate) {
      const inp = el('input', { type: 'number', min: '1', max: String(pag.totalPages || 9999), placeholder: '页' });
      const go = () => {
        const n = parseInt(inp.value, 10);
        if (!n || n < 1 || (pag.totalPages && n > pag.totalPages)) { showToast(`页码范围 1–${pag.totalPages || 9999}`); return; }
        location.href = pag.buildPageUrl(n);
      };
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); go(); } });
      jump.appendChild(inp);
      jump.appendChild(el('button', { type: 'button', className: 'fl-btn', text: '跳转', onClick: go }));
    }
    nav.appendChild(jump);
  }
  return nav;
}

export function createSettingsDrawer(onClose) {
  const seg = (key, opts) => {
    const wrap = el('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;' });
    const buttons = [];
    opts.forEach(({ val, label }) => {
      const btn = el('button', {
        type: 'button',
        className: `fl-btn ${store.get(key) === val ? 'fl-btn-accent' : ''}`,
        dataset: { val },
        style: 'flex:1;',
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
        buttons.forEach((b) => b.classList.toggle('fl-btn-accent', b.dataset.val === cur));
      }
    });
    return wrap;
  };

  const swatchRow = el('div', { className: 'fl-swatch-row' });
  FL2_ACCENTS.forEach((a) => {
    const btn = el('button', {
      type: 'button',
      className: `fl-swatch ${store.get('accent') === a.id ? 'is-active' : ''}`,
      title: a.name,
      style: `background:${a.swatch};`,
      html: store.get('accent') === a.id ? icon('check') : '',
      onClick: () => {
        store.set('accent', a.id);
        applyThemeAttrs();
        qsa('.fl-swatch', swatchRow).forEach((s, i) => {
          const act = FL2_ACCENTS[i].id === a.id;
          s.classList.toggle('is-active', act);
          s.innerHTML = act ? icon('check') : '';
        });
        showToast(`Bloom 强调色：${a.name}`);
      }
    });
    swatchRow.appendChild(btn);
  });

  const makeToggle = (key, label) => {
    const btn = el('button', {
      type: 'button',
      className: `fl-btn ${store.get(key) ? 'fl-btn-accent' : ''}`,
      style: 'flex:1;',
      text: label,
      onClick: () => {
        const next = !store.get(key);
        store.set(key, next);
        applyThemeAttrs();
        btn.className = `fl-btn ${next ? 'fl-btn-accent' : ''}`;
      }
    });
    return btn;
  };

  return el('aside', { className: 'fl-settings-drawer', id: 'sp-fl2-settings', 'aria-label': 'Win11 设置抽屉' }, [
    el('div', { style: 'display:flex;align-items:center;justify-content:space-between;' }, [
      el('strong', { text: 'Fluent 2 外观设置', style: 'font-size:16px;' }),
      el('button', { type: 'button', className: 'fl-icon-btn', html: icon('close'), onClick: onClose })
    ]),
    el('div', { className: 'fl-setting-card' }, [
      el('span', { text: '颜色模式', style: 'font-size:12px;font-weight:600;color:var(--fl-text-secondary);' }),
      seg('colorMode', [{ val: 'auto', label: '跟随系统' }, { val: 'light', label: '浅色' }, { val: 'dark', label: '深色' }])
    ]),
    el('div', { className: 'fl-setting-card' }, [
      el('span', { text: 'Bloom Mica 强调色', style: 'font-size:12px;font-weight:600;color:var(--fl-text-secondary);' }),
      swatchRow
    ]),
    el('div', { className: 'fl-setting-card' }, [
      el('span', { text: '界面密度', style: 'font-size:12px;font-weight:600;color:var(--fl-text-secondary);' }),
      seg('density', [{ val: 'comfortable', label: '舒适' }, { val: 'compact', label: '紧凑' }])
    ]),
    el('div', { className: 'fl-setting-card' }, [
      el('span', { text: '看帖字号', style: 'font-size:12px;font-weight:600;color:var(--fl-text-secondary);' }),
      seg('fontSize', [{ val: 'small', label: '小' }, { val: 'medium', label: '中' }, { val: 'large', label: '大' }])
    ]),
    el('div', { className: 'fl-setting-card' }, [
      el('span', { text: '布局与折叠', style: 'font-size:12px;font-weight:600;color:var(--fl-text-secondary);' }),
      el('div', { style: 'display:flex;gap:8px;' }, [
        makeToggle('wideMode', '宽屏画布'),
        makeToggle('collapseNoticeByDefault', '折叠公告'),
        makeToggle('collapsePinnedByDefault', '折叠置顶')
      ])
    ])
  ]);
}
