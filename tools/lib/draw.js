/**
 * Orthographic figure drawing: project posed triangles, flat-shade them, lay them out in
 * a labelled grid, write an SVG, and rasterize it with headless Chrome.
 *
 * Deliberately not a renderer. It exists to make a claim about geometry checkable by eye,
 * so it is painter's-algorithm and flat-shaded on purpose - no perspective, no lighting
 * model to disagree with the sim's.
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const F = 'ui-sans-serif,Inter,Segoe UI,Helvetica,Arial,sans-serif';
const rad = d => d * Math.PI / 180;
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = v => { const l = Math.hypot(...v); return l ? v.map(x => x / l) : [0, 0, 0]; };
const LIGHT = norm([-0.35, 0.85, 0.4]);

/** Bird axes: +x right wing, +y up, +z forward (nose). */
const VIEWS = {
  front: { label: 'FRONTAL', note: 'head on',    proj: v => [v[0], -v[1]],  depth: v => v[2] },
  top:   { label: 'TOP',     note: 'nose up',    proj: v => [v[0], -v[2]],  depth: v => v[1] },
  side:  { label: 'SIDE',    note: 'nose right', proj: v => [v[2], -v[1]],  depth: v => v[0] },
  angled: {
    label: 'ANGLED', note: '3/4 from front-above',
    proj: v => {
      const cy = Math.cos(rad(35)), sy = Math.sin(rad(35));
      const cp = Math.cos(rad(18)), sp = Math.sin(rad(18));
      const x = v[0] * cy - v[2] * sy, z = v[0] * sy + v[2] * cy;
      return [x, -(v[1] * cp - z * sp)];
    },
    depth: v => {
      const cy = Math.cos(rad(35)), sy = Math.sin(rad(35));
      const cp = Math.cos(rad(18)), sp = Math.sin(rad(18));
      const z = v[0] * sy + v[2] * cy;
      return v[1] * sp + z * cp;
    },
  },
};

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** One posed bird, painted into a panel centred at (ox, oy) at `px` pixels per sim unit. */
function panel(tris, viewName, ox, oy, px, { cx = 0, cy = 0 } = {}) {
  const V = VIEWS[viewName];
  if (!V) throw new Error(`Unknown view "${viewName}". Use: ${Object.keys(VIEWS).join(', ')}`);
  return tris
    .map(t => ({ t, d: (V.depth(t[0]) + V.depth(t[1]) + V.depth(t[2])) / 3 }))
    .sort((a, b) => a.d - b.d)
    .map(({ t }) => {
      const n = norm(cross(sub(t[1], t[0]), sub(t[2], t[0])));
      const sh = 0.28 + 0.72 * Math.abs(dot(n, LIGHT));
      const r = Math.round(26 + 165 * sh), g = Math.round(33 + 167 * sh), b = Math.round(40 + 170 * sh);
      const pts = t.map(v => {
        const p = V.proj(v);
        return `${(ox + (p[0] - cx) * px).toFixed(1)},${(oy + (p[1] - cy) * px).toFixed(1)}`;
      }).join(' ');
      return `<polygon points="${pts}" fill="rgb(${r},${g},${b})" stroke="rgba(255,255,255,.18)" stroke-width=".5"/>`;
    }).join('');
}

/**
 * A grid figure: one column per case, one row per view.
 *   cases: [{ title, note, detail, tris }]
 *   views: ['front', 'angled']
 */
function grid({ cases, views, title, subtitle, panelW = 420, panelH = 300, px = 42 }) {
  const M = { l: 90, t: 150, g: 14 };
  const W = M.l + cases.length * panelW + (cases.length - 1) * M.g + 24;
  const H = M.t + views.length * (panelH + M.g) + 60;
  let s = `<rect width="${W}" height="${H}" fill="#0d1015"/>`;
  s += `<text x="${M.l}" y="40" fill="#f3f6f9" font-family="${F}" font-size="24" font-weight="650">${esc(title)}</text>`;
  if (subtitle) s += `<text x="${M.l}" y="66" fill="#8a96a5" font-family="${F}" font-size="13">${esc(subtitle)}</text>`;
  views.forEach((vn, ri) => {
    const yMid = M.t + ri * (panelH + M.g) + panelH / 2;
    s += `<text x="24" y="${yMid}" fill="#667382" font-family="${F}" font-size="13" font-weight="700" letter-spacing="1.5" transform="rotate(-90 24 ${yMid})" text-anchor="middle">${VIEWS[vn].label}</text>`;
  });
  cases.forEach((c, ci) => {
    const ox = M.l + ci * (panelW + M.g);
    s += `<text x="${ox + panelW / 2}" y="${M.t - 50}" fill="#74d3a4" font-family="${F}" font-size="14" font-weight="700" text-anchor="middle">${esc(c.title)}</text>`;
    if (c.note) s += `<text x="${ox + panelW / 2}" y="${M.t - 33}" fill="#7d8896" font-family="${F}" font-size="11.5" text-anchor="middle">${esc(c.note)}</text>`;
    if (c.detail) s += `<text x="${ox + panelW / 2}" y="${M.t - 18}" fill="#8ab8f0" font-family="${F}" font-size="11.5" text-anchor="middle">${esc(c.detail)}</text>`;
    views.forEach((vn, ri) => {
      const oy = M.t + ri * (panelH + M.g);
      s += `<rect x="${ox}" y="${oy}" width="${panelW}" height="${panelH}" rx="6" fill="#131822" stroke="#242b37"/>`;
      s += `<g>${panel(c.tris, vn, ox + panelW / 2, oy + panelH / 2, px)}</g>`;
    });
  });
  return { svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`, width: W, height: H };
}

/** Chrome, for rasterizing and for the live tools. Override with CHROME_PATH. */
function chromePath() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  try {
    const bin = path.join(__dirname, '..', '..', 'node_modules', '.bin',
      process.platform === 'win32' ? 'print-chrome-path.cmd' : 'print-chrome-path');
    if (fs.existsSync(bin)) {
      const p = execFileSync(bin, { encoding: 'utf8' }).trim().split(/\r?\n/).pop();
      if (p && fs.existsSync(p)) return p;
    }
  } catch { /* fall through to the well-known locations */ }
  const guesses = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome', '/usr/bin/chromium',
  ];
  const hit = guesses.find(p => fs.existsSync(p));
  if (!hit) throw new Error('Chrome not found. Set CHROME_PATH to the executable.');
  return hit;
}

/** Writes the SVG, then renders it to PNG with headless Chrome. */
function writeFigure(svgOut, { svg, width, height }, { png, scale = 1.2 } = {}) {
  fs.mkdirSync(path.dirname(svgOut), { recursive: true });
  fs.writeFileSync(svgOut, svg);
  if (png) {
    execFileSync(chromePath(), [
      '--headless', '--disable-gpu', '--hide-scrollbars',
      `--force-device-scale-factor=${scale}`,
      `--screenshot=${path.resolve(png)}`,
      `--window-size=${width},${height}`,
      'file:///' + path.resolve(svgOut).replace(/\\/g, '/'),
    ], { stdio: 'pipe' });
  }
  return { svgOut, png };
}

module.exports = { VIEWS, panel, grid, writeFigure, chromePath, F };
