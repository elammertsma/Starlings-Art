// Parameter registry. Modules define their debug parameters here; the panel draws them.
//
// define({ id, tab, label, type, value, default, min, max, step, options, group, order, note, onChange })
//   type: 'range' (default) | 'color' | 'select' | 'toggle' | 'button' | 'readout'
//   id:   '<module>.<name>', unique. tab: one of TABS.
//   order: place within the tab (lower first; equal ones stay in the order they were defined), for
//          a tab that several modules add to.
//   default: what Reset goes back to, where that is not the value it starts at.
//   note: a line of explanation under the control.
//   curve: a range whose slider moves finely at the low end: its place is the value's curve-th root.
//   show: (value) => text, what a range says beside its slider in place of the number.
// get(id) / set(id, value) / on(id, fn) / onAny(fn) / reset(tab?) / exportValues()
// setDefault(id, value): what Reset goes back to (the Quality tab's controls follow the quality level).

// Birds is the host's tab: the scene has no settings of its own for it (host.settings, embed.js).
export const TABS = ['Birds', 'Sky', 'Lighting', 'Water', 'Terrain', 'Foliage', 'Windmills', 'Camera', 'Quality', 'Tools'];

export function createParams() {
  const defs = new Map();
  const listeners = new Map();
  const anyListeners = new Set();

  function define(def) {
    if (defs.has(def.id)) throw new Error(`Parameter defined twice: ${def.id}`);
    if (!TABS.includes(def.tab)) throw new Error(`Unknown tab "${def.tab}" for ${def.id}`);
    const d = { type: 'range', ...def };
    d.default = clone(def.default !== undefined ? def.default : d.value);
    defs.set(d.id, d);
    if (d.onChange) on(d.id, d.onChange);
    return d;
  }

  function get(id) {
    const d = defs.get(id);
    if (!d) throw new Error(`Unknown parameter: ${id}`);
    return d.value;
  }

  function set(id, value, opts = {}) {
    const d = defs.get(id);
    if (!d) return false;
    if (d.type === 'range') {
      value = Number(value);
      if (!Number.isFinite(value)) return false;
      if (!opts.unclamped) value = Math.min(d.max, Math.max(d.min, value));
    }
    d.value = value;
    if (!opts.silent) emit(id, value);
    return true;
  }

  function emit(id, value) {
    const ls = listeners.get(id);
    if (ls) for (const fn of ls) fn(value, id);
    for (const fn of anyListeners) fn(id, value);
  }

  function on(id, fn) {
    if (!listeners.has(id)) listeners.set(id, new Set());
    listeners.get(id).add(fn);
    return () => listeners.get(id).delete(fn);
  }

  function onAny(fn) {
    anyListeners.add(fn);
    return () => anyListeners.delete(fn);
  }

  function press(id) {
    const d = defs.get(id);
    if (d && d.type === 'button') emit(id, true);
  }

  function reset(tab) {
    for (const d of defs.values()) {
      if (tab && d.tab !== tab) continue;
      if (d.type === 'button' || d.type === 'readout' || d.noReset) continue;
      set(d.id, clone(d.default));
    }
  }

  function exportValues(changedOnly = false) {
    const out = {};
    for (const d of defs.values()) {
      if (d.type === 'button' || d.type === 'readout' || d.noExport) continue;
      if (changedOnly && JSON.stringify(d.value) === JSON.stringify(d.default)) continue;
      out[d.id] = d.value;
    }
    return out;
  }

  function importValues(obj) {
    for (const id in obj) if (defs.has(id)) set(id, obj[id]);
  }

  function list(tab) {
    const all = [...defs.values()].filter((d) => !tab || d.tab === tab);
    return tab ? all.sort((a, b) => (a.order || 0) - (b.order || 0)) : all;
  }

  function setDefault(id, value) {
    const d = defs.get(id);
    if (d) d.default = clone(value);
  }

  return { define, get, set, on, onAny, press, reset, exportValues, importValues, list, setDefault, has: (id) => defs.has(id) };
}

function clone(v) {
  return typeof v === 'object' && v !== null ? JSON.parse(JSON.stringify(v)) : v;
}
