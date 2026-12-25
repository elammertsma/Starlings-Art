// Collapsible debug panel with one tab per area. Collapsed by default, usable by touch.
// It draws whatever the parameter registry holds, so modules never touch the DOM.
import { TABS } from './params.js';

const STORE_KEY = 'kinderdijk.panel.v1';

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
  } catch {
    return {};
  }
}
function saveState(state) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch {
    /* storage can be unavailable; the panel works without it */
  }
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const k in attrs) {
    if (k === 'class') node.className = attrs[k];
    else if (k === 'text') node.textContent = attrs[k];
    else node.setAttribute(k, attrs[k]);
  }
  for (const c of children) node.append(c);
  return node;
}

function fmt(v, step) {
  if (typeof v !== 'number') return String(v);
  const s = String(step ?? 0.01);
  const digits = s.includes('e-') ? Number(s.split('e-')[1]) : s.includes('.') ? s.split('.')[1].length : 0;
  return v.toFixed(Math.min(5, digits));
}

function toHex(c) {
  const h = (x) => Math.round(Math.min(1, Math.max(0, x)) * 255).toString(16).padStart(2, '0');
  return `#${h(c[0])}${h(c[1])}${h(c[2])}`;
}
function fromHex(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export function createPanel(root, params, opts = {}) {
  const state = loadState();
  let open = opts.open ?? false;
  let active = TABS.includes(state.tab) ? state.tab : TABS[0];
  const rows = new Map(); // id -> function that refreshes the control from the registry

  const toggle = el('button', { class: 'kd-toggle', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'kd-panel' }, [
    el('span', { class: 'kd-toggle-dot' }),
    el('span', { text: 'Debug' }),
  ]);
  const tabRow = el('div', { class: 'kd-tabs', role: 'tablist' });
  const body = el('div', { class: 'kd-body', role: 'tabpanel' });
  const status = el('span', { class: 'kd-status', 'aria-live': 'polite' });
  const btnResetTab = el('button', { type: 'button', class: 'kd-btn', text: 'Reset tab' });
  const btnResetAll = el('button', { type: 'button', class: 'kd-btn', text: 'Reset all' });
  const btnCopy = el('button', { type: 'button', class: 'kd-btn kd-btn-accent', text: 'Copy settings' });
  const footer = el('div', { class: 'kd-footer' }, [btnResetTab, btnResetAll, btnCopy, status]);
  const copyBox = el('textarea', { class: 'kd-copybox', readonly: '', rows: '4', 'aria-label': 'Settings as JSON' });
  copyBox.hidden = true;
  const panel = el('section', { class: 'kd-panel', id: 'kd-panel', 'aria-label': 'Debug panel' }, [tabRow, body, copyBox, footer]);
  panel.hidden = true;
  root.append(toggle, panel);

  const tabButtons = new Map();
  for (const name of TABS) {
    const b = el('button', { type: 'button', class: 'kd-tab', role: 'tab', text: name });
    b.addEventListener('click', () => selectTab(name));
    tabButtons.set(name, b);
    tabRow.append(b);
  }

  function setOpen(v) {
    open = v;
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.classList.toggle('is-open', open);
    if (open) {
      renderTab();
      tabButtons.get(active).scrollIntoView({ block: 'nearest', inline: 'center' });
    }
  }
  toggle.addEventListener('click', () => setOpen(!open));

  function selectTab(name) {
    active = name;
    state.tab = name;
    saveState(state);
    renderTab();
    tabButtons.get(name).scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }

  function renderTab() {
    for (const [name, b] of tabButtons) {
      b.classList.toggle('is-active', name === active);
      b.setAttribute('aria-selected', String(name === active));
    }
    rows.clear();
    body.textContent = '';
    copyBox.hidden = true;
    const defs = params.list(active).filter((d) => !d.hidden);
    if (!defs.length) {
      body.append(el('p', { class: 'kd-empty', text: 'Nothing to adjust here yet.' }));
      return;
    }
    let group = null;
    for (const d of defs) {
      if (d.group && d.group !== group) {
        group = d.group;
        body.append(el('h3', { class: 'kd-group', text: group }));
      }
      body.append(buildRow(d));
    }
  }

  function buildRow(d) {
    const id = `kd-${d.id.replace(/[^a-z0-9]/gi, '-')}`;
    if (d.type === 'button') {
      const b = el('button', { type: 'button', class: 'kd-btn kd-btn-wide', text: d.label });
      b.addEventListener('click', () => params.press(d.id));
      return el('div', { class: 'kd-row kd-row-button' }, [b]);
    }
    const label = el('label', { class: 'kd-label', for: id, text: d.label });
    if (d.type === 'readout') {
      const out = el('output', { class: 'kd-readout', id });
      rows.set(d.id, () => (out.textContent = String(params.get(d.id))));
      rows.get(d.id)();
      return el('div', { class: 'kd-row' }, [label, out]);
    }
    if (d.type === 'toggle') {
      const input = el('input', { type: 'checkbox', id, class: 'kd-check' });
      input.addEventListener('change', () => params.set(d.id, input.checked));
      rows.set(d.id, () => (input.checked = !!params.get(d.id)));
      rows.get(d.id)();
      return el('div', { class: 'kd-row kd-row-toggle' }, [label, input]);
    }
    if (d.type === 'select') {
      const input = el('select', { id, class: 'kd-select' });
      for (const o of d.options) {
        const value = typeof o === 'object' ? o.value : o;
        const text = typeof o === 'object' ? o.label : o;
        input.append(el('option', { value, text }));
      }
      input.addEventListener('change', () => params.set(d.id, input.value));
      rows.set(d.id, () => (input.value = String(params.get(d.id))));
      rows.get(d.id)();
      return el('div', { class: 'kd-row' }, [label, input]);
    }
    if (d.type === 'color') {
      const input = el('input', { type: 'color', id, class: 'kd-color' });
      const scale = d.scale ?? 1; // colors brighter than 1 are stored scaled
      input.addEventListener('input', () => params.set(d.id, fromHex(input.value).map((v) => v * scale)));
      rows.set(d.id, () => (input.value = toHex(params.get(d.id).map((v) => v / scale))));
      rows.get(d.id)();
      return el('div', { class: 'kd-row' }, [label, input]);
    }
    const input = el('input', { type: 'range', id, class: 'kd-range', min: d.min, max: d.max, step: d.step ?? 0.01 });
    const out = el('output', { class: 'kd-value', for: id });
    input.addEventListener('input', () => params.set(d.id, parseFloat(input.value)));
    rows.set(d.id, () => {
      const v = params.get(d.id);
      input.value = v;
      out.textContent = fmt(v, d.step ?? 0.01) + (d.unit ? ` ${d.unit}` : '');
    });
    rows.get(d.id)();
    return el('div', { class: 'kd-row kd-row-range' }, [label, input, out]);
  }

  params.onAny((id) => {
    const refresh = rows.get(id);
    if (refresh) refresh();
  });

  function flash(text) {
    status.textContent = text;
    clearTimeout(flash.t);
    flash.t = setTimeout(() => (status.textContent = ''), 1800);
  }

  btnResetTab.addEventListener('click', () => {
    params.reset(active);
    flash(`${active} reset`);
  });
  btnResetAll.addEventListener('click', () => {
    params.reset();
    flash('All reset');
  });
  btnCopy.addEventListener('click', async () => {
    const text = JSON.stringify(params.exportValues(), null, 2);
    try {
      await navigator.clipboard.writeText(text);
      flash('Copied');
    } catch {
      copyBox.hidden = false;
      copyBox.value = text;
      copyBox.focus();
      copyBox.select();
      flash('Select and copy');
    }
  });

  setOpen(open);
  return {
    setOpen,
    selectTab,
    refresh: renderTab,
    get isOpen() {
      return open;
    },
    get activeTab() {
      return active;
    },
    setVisible(v) {
      root.style.display = v ? '' : 'none';
    },
  };
}
