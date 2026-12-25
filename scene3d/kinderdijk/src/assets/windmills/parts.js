// The parts of one mill. Everything is in meters, y = 0 at the mill's ground level.
// Body: world axes. Cap and tail: local frame, +Z is the direction the sails face, y still from the ground.
// Sails: hub frame of CONFIG.millFrame, blade 0 along +Y, lattice toward +X, front +Z.
import * as THREE from 'three';

const { PI, sin, cos, min, max, abs, pow, round } = Math;
const clamp = (x, a, b) => min(b, max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// Piecewise curve through [x, y] knots, monotone enough for these profiles (Catmull-Rom in y).
function curve(knots) {
  return (x) => {
    const n = knots.length;
    if (x <= knots[0][0]) return knots[0][1];
    if (x >= knots[n - 1][0]) return knots[n - 1][1];
    let i = 0;
    while (knots[i + 1][0] < x) i++;
    const [x0, y0] = knots[i];
    const [x1, y1] = knots[i + 1];
    const h = x1 - x0;
    const m0 = i ? (y1 - knots[i - 1][1]) / (x1 - knots[i - 1][0]) : (y1 - y0) / h;
    const m1 = i + 2 < n ? (knots[i + 2][1] - y0) / (knots[i + 2][0] - x0) : (y1 - y0) / h;
    const t = (x - x0) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * h * m0 + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * h * m1;
  };
}

export const HEM = 2.2; // lower edge of the body thatch above the ground
// Corner radius of the eight-sided body, measured from mill 1 (height for a hub at 13.89 m).
const bodyR = curve([[2.2, 5.86], [2.9, 5.55], [3.7, 5.23], [4.5, 4.95], [5.95, 4.53], [7.9, 4.07], [9.4, 3.85], [10.6, 3.72], [11.2, 3.63], [11.65, 3.48]]);

// k: body width. cap: dome (0 is the steep lopsided hood of mill 1, 1 a round dome), flat (how level the
// crown of the dome is), w and h (width and height factors), drop (eave lowered, m), droop (m the eave
// sinks per meter toward the front).
export function makeShape(m, k, { dome = 0, flat = 2.4, w = 1, h = 1, drop = 0, droop = 0 } = {}) {
  const top = m.hub - 2.24;
  const R = (y) => k * bodyR(lerp(2.2, 11.65, (y - HEM) / (top - HEM)));
  const profile = (f) => lerp(capProfile(f), 0.96 * pow(max(0, 1 - pow(f, flat)), 0.5), dome * smooth(0, 0.2, f));
  return { k, top, R, profile, capW: k * w, capH: h, eave: m.hub - 1.98 - drop, droop, hub: m.hub, apothem: (y) => R(y) * cos(PI / 8) };
}

// Distance from the axis to an eight-sided outline with soft corners. Faces look along 0, 45, 90 ... degrees.
function octagon(theta, R, soft) {
  const d = theta - round(theta / (PI / 4)) * (PI / 4);
  const flat = (R * cos(PI / 8)) / cos(d);
  const lim = R * (1 - soft);
  // Smooth minimum of the flat face and a circle that trims the corner.
  const h = clamp(0.5 + (lim - flat) / (2 * 0.022 * R), 0, 1);
  return lerp(lim, flat, h) - 0.022 * R * h * (1 - h);
}

export function buildBody(b, s, noise, { cols = 12, rows = 40, off = [0, 0], tip = [0, 0], relief = 1 }) {
  const n = cols * 8;
  const at = (th, r, y) => {
    const up = clamp((y - HEM) / (s.top - HEM), 0, 1); // an old mill is never quite plumb
    return V(off[0] + tip[0] * up + sin(th) * r, y, off[1] + tip[1] * up + cos(th) * r);
  };
  const { top, R } = s;
  // Thatch wall, then the thick hem turning in under itself.
  const hem = [[0.62, HEM + 0.3], [0.5, HEM + 0.06], [0.3, HEM - 0.03], [0.12, HEM - 0.02], [0.02, HEM + 0.06]];
  const nj = rows + hem.length;
  b.grid(n, nj, (i, j) => {
    const th = (i / n) * PI * 2;
    const q = (i % n) / n;
    let y;
    let inset = 0;
    if (j < hem.length) {
      inset = hem[j][0];
      y = hem[j][1];
    } else {
      const f = (j - hem.length) / rows;
      y = lerp(HEM + 0.16, top, f);
    }
    const c = q * 8;
    const lumps = noise(c * 2.2 + 3, y * 0.7) - 0.5;
    const fine = noise(c * 9, y * 2.6 + 40) - 0.5;
    const ragged = j < hem.length ? (noise(c * 14, 90) - 0.5) * 0.18 * relief : 0;
    const r = octagon(th, R(max(y, HEM)), 0.012) - inset + (lumps * 0.13 + fine * 0.05) * relief;
    // Soft contact darkening under the cap and at the hem; streaks where rain runs down.
    const eave = lerp(0.55, 1, smooth(0, 1.5, top - y));
    const low = j < hem.length - 1 ? 0.55 : lerp(0.85, 1, smooth(0, 0.5, y - HEM));
    const streak = 0.78 + 0.45 * (noise(c * 6 + 7, y * 0.22) - 0.5) + 0.6 * (noise(c * 1.3, y * 0.35 + 20) - 0.5);
    // Old and newer thatch: broad patches that lean plum or olive. The strands wander, so they never line up.
    const patch = noise(c * 0.9 + 60, y * 0.22 + 5) - 0.5;
    const tint = [1 + 0.7 * patch, 1, 1 + 1.1 * patch];
    const wander = 0.5 * (noise(c * 1.7 + 11, y * 0.45) - 0.5);
    return { p: at(th, r, y + ragged), u: (i / n) * 14 + wander, v: y / 2, k: min(1.1, streak) * eave * low, tint, sheltered: j < hem.length };
  }, { wrap: true });
  return at;
}

export function buildPlinth(b, s, { off = [0, 0], cols = 4 }) {
  const n = cols * 8;
  const ys = [-0.6, 0.0, 0.5, 1.3, HEM + 0.32];
  b.grid(n, ys.length - 1, (i, j) => {
    const th = (i / n) * PI * 2;
    const y = ys[j];
    const d = th - round(th / (PI / 4)) * (PI / 4);
    const r = (s.k * lerp(5.42, 5.25, clamp(y / HEM, 0, 1)) * cos(PI / 8)) / cos(d);
    return { p: V(off[0] + sin(th) * r, y, off[1] + cos(th) * r), u: (i / n) * 16, v: y / 2, k: [0.5, 0.6, 0.85, 0.95, 0.5][j] };
  }, { wrap: true });
}

// The pale curb ring the cap turns on, just under the eaves. front: the way the sails face (radians), where the
// overhanging gable keeps it dark.
export function buildCurb(b, s, { off = [0, 0], front = 0 }) {
  const n = 48;
  const ys = [s.top - 0.2, s.top - 0.14, s.top + 0.3, s.top + 0.36];
  const rs = [3.45, 3.64, 3.58, 3.0];
  b.grid(n, 3, (i, j) => {
    const th = (i / n) * PI * 2;
    const r = octagon(th, rs[j] * s.k * 1.01, 0.04);
    return { p: V(off[0] + sin(th) * r, ys[j], off[1] + cos(th) * r), u: (i / n) * 14, v: ys[j] / 1.5, k: [0.6, 1, 0.9, 0.55][j] * lerp(1, 0.3, smooth(0.9, 0.975, cos(th - front + 0.12))), sheltered: true };
  }, { wrap: true });
}

// Frame on one body face: x along the wall (viewer's right), y up the slope, z out.
export function faceFrame(s, az, off) {
  const a = (az * PI) / 180;
  const N = V(sin(a), 0, cos(a));
  const X = V(cos(a), 0, -sin(a));
  return {
    N,
    X,
    at(x, y, out = 0, wall = null) {
      const r = (wall ?? (y < HEM ? s.k * lerp(5.42, 5.25, y / HEM) * cos(PI / 8) : s.apothem(y))) + out;
      return V(off[0], y, off[1]).addScaledVector(N, r).addScaledVector(X, x);
    },
  };
}

const PAINT = [0.7, 0.68, 0.61];
const GRIMY = [0.12, 0.09, 0.06];
const DARK = [0.035, 0.034, 0.036];

function window_(paint, tar, f, x, y, w, h) {
  const lo = f.at(x, y - h / 2, 0);
  const hi = f.at(x, y + h / 2, 0);
  const wall = max(lo.clone().sub(f.at(0, y, 0, 0)).dot(f.N), hi.clone().sub(f.at(0, y, 0, 0)).dot(f.N)) + 0.06;
  const P = (px, py, o = 0) => f.at(px, py, o, wall);
  const up = V(0, 1, 0);
  // A small upright dormer box that sits in the thatch, dark glass, pale frame, one open shutter.
  tar.color = [0.055, 0.044, 0.035];
  tar.beam([P(x, y - h / 2 - 0.1, -0.3), P(x, y + h / 2 + 0.1, -0.3)], [w + 0.2, 0.62], f.X);
  paint.color = DARK;
  paint.beam([P(x, y - h / 2, 0.012), P(x, y + h / 2, 0.012)], [w, 0.03], f.X);
  paint.color = GRIMY;
  const t = 0.065;
  for (const sx of [-1, 1]) paint.beam([P(x + (sx * w) / 2, y - h / 2, 0.03), P(x + (sx * w) / 2, y + h / 2, 0.03)], [t, 0.06], f.X);
  paint.beam([P(x - w / 2 - 0.03, y + h / 2, 0.03), P(x + w / 2 + 0.03, y + h / 2, 0.03)], [t, 0.06], up);
  paint.beam([P(x - w / 2 - 0.1, y - h / 2 - 0.03, 0.06), P(x + w / 2 + 0.1, y - h / 2 - 0.03, 0.06)], [0.09, 0.14], up);
  paint.beam([P(x, y - h / 2, 0.03), P(x, y + h / 2, 0.03)], [0.035, 0.035], f.X);
  paint.beam([P(x - w / 2, y, 0.03), P(x + w / 2, y, 0.03)], [0.035, 0.035], up);
  // The one pane that catches the sky.
  paint.color = [0.78, 0.58, 0.32];
  paint.beam([P(x, y - h * 0.4, 0.05), P(x, y - h * 0.05, 0.05)], [w * 0.42, 0.02], f.X);
  tar.beam([P(x + w / 2 + 0.28, y - h / 2, 0.03), P(x + w / 2 + 0.28, y + h / 2, 0.03)], [0.42, 0.05], f.X);
  tar.color = [0.05, 0.04, 0.032];
  tar.beam([P(x - w / 2 - 0.22, y + h / 2 + 0.17, 0.06), P(x + w / 2 + 0.22, y + h / 2 + 0.17, 0.06)], [0.08, 0.34], up);
}

// Doors, windows, ladder, stage, and the odds and ends in the yard. Hero mill only.
export function buildFittings(paint, tar, wood, s, off, yard) {
  const up = V(0, 1, 0);
  paint.detail = tar.detail = wood.detail = 0.45;
  const door = (f, x, h, w) => {
    const wall = s.k * 5.4 * cos(PI / 8) + 0.03;
    const P = (px, y, o = 0) => f.at(px, y, o, wall);
    tar.color = [0.06, 0.047, 0.037];
    const np = 5;
    for (let i = 0; i < np; i++) {
      const px = x - w / 2 + ((i + 0.5) * w) / np;
      tar.beam([P(px, 0.28, 0), P(px, 0.28 + h, 0)], [w / np - 0.015, 0.06 + 0.012 * (i % 2)], f.X);
    }
    for (const y of [0.65, 0.28 + h - 0.4]) tar.beam([P(x - w / 2, y, 0.05), P(x + w / 2, y, 0.05)], [0.13, 0.05], up);
    paint.color = GRIMY;
    for (const sx of [-1, 1]) paint.beam([P(x + sx * (w / 2 + 0.05), 0.1, 0.03), P(x + sx * (w / 2 + 0.05), 0.33 + h, 0.03)], [0.1, 0.12], f.X);
    paint.beam([P(x - w / 2 - 0.12, 0.35 + h, 0.03), P(x + w / 2 + 0.12, 0.35 + h, 0.03)], [0.1, 0.13], up);
    // Stage of planks on short bearers, one step down.
    wood.color = [0.21, 0.175, 0.14];
    for (let i = 0; i < 7; i++) wood.beam([P(x - w / 2 - 0.45, 0.22, 0.14 + i * 0.2), P(x + w / 2 + 0.45, 0.22, 0.14 + i * 0.2)], [0.18, 0.05], f.N);
    for (const sx of [-1, 0, 1]) wood.beam([P(x + sx * (w / 2 + 0.2), 0.1, 0.05), P(x + sx * (w / 2 + 0.2), 0.1, 1.4)], [0.12, 0.16], f.X);
    wood.beam([P(x - w / 2 - 0.2, 0.08, 1.62), P(x + w / 2 + 0.2, 0.08, 1.62)], [0.3, 0.07], f.N);
  };
  const f = faceFrame(s, 45, off);
  door(f, 1.3, 1.85, 1.0);
  door(faceFrame(s, 225, off), 0, 1.85, 1.1);
  window_(paint, tar, f, 0.12, 3.95, 0.62, 0.68);
  window_(paint, tar, f, 0.0, 6.75, 0.55, 0.6);
  window_(paint, tar, faceFrame(s, 180, off), 0.1, 5.2, 0.55, 0.62);
  window_(paint, tar, faceFrame(s, 270, off), 0, 4.4, 0.6, 0.66);
  window_(paint, tar, faceFrame(s, 225, off), 0, 5.6, 0.6, 0.66);

  // Ladder leaning against the wall under the lower window. Only its foot still has pale paint.
  paint.detail = 0.6;
  const bare = 0.52;
  const rail = (x) => [f.at(x, 0.0, 1.0, s.k * 5.42 * cos(PI / 8)), f.at(x, 3.95, 0.12)];
  const [a0, a1] = rail(-0.4);
  const [b0, b1] = rail(0.4);
  for (const [from, to, color] of [[0, bare, [0.5, 0.48, 0.42]], [bare, 1, GRIMY]]) {
    paint.color = color;
    for (const [p, q] of [[a0, a1], [b0, b1]]) paint.beam([p.clone().lerp(q, from), p.clone().lerp(q, to)], [0.06, 0.1], f.X);
    for (let i = 1; i < 14; i++) {
      const at = i / 14;
      if (at > from && at <= to) paint.pole(a0.clone().lerp(a1, at), b0.clone().lerp(b1, at), 0.022, 0.022, 5);
    }
  }
  // A thin pole standing against the thatch.
  paint.color = [0.2, 0.17, 0.13];
  paint.pole(f.at(-1.15, 1.35, 0.75, s.k * 5.0), f.at(-0.85, 4.75, 0.14), 0.028, 0.022, 5);

  // Yard: a painted pole leaning at the left corner, a blue beam with a white end on a trestle, white marker posts.
  const { n, r } = yard; // n: toward the photo camera, r: the photo's right
  const Y = (lat, y, d) => V(0, y, 0).addScaledVector(r, lat).addScaledVector(n, d);
  paint.detail = 0.75;
  paint.color = [0.6, 0.57, 0.5];
  paint.pole(Y(-5.5, 0.2, 3.5), Y(-4.7, 3.75, 3.15), 0.075, 0.06, 7);
  paint.pole(Y(-5.65, 1.75, 3.45), Y(-5.0, 1.1, 3.4), 0.04, 0.04, 6);
  const tr = -4.35;
  for (const z of [4.9, 5.5]) paint.beam([Y(tr, -0.2, z), Y(tr, 0.5, z)], [0.2, 0.14], r);
  paint.beam([Y(tr - 0.35, 0.5, 5.2), Y(tr + 0.35, 0.5, 5.2)], [0.1, 0.8], up);
  paint.color = [0.03, 0.045, 0.1];
  paint.beam([Y(-4.0, 0.3, 5.3), Y(-3.2, 1.45, 5.2)], [0.42, 0.3], n);
  paint.color = PAINT;
  paint.beam([Y(-3.2, 1.45, 5.2), Y(-2.95, 2.0, 5.2)], [0.3, 0.24], n);
}

// Posts in a ring around the mill, where the tail is tied down. Kept behind and beside the mill.
export function buildPosts(paint, wood, s, yard, groundAt) {
  wood.detail = paint.detail = 0.7;
  const list = [];
  for (let i = 0; i < 9; i++) {
    const a = PI * 0.5 + (PI * (i + 0.5)) / 9;
    list.push([cos(a - PI / 2 + PI / 2) * 9.6, -sin(a - PI / 2) * 9.6]);
  }
  list.push([-6.35, 2.5], [-5.85, 3.2], [5.75, 2.4]);
  for (const [lat, d] of list) {
    const p = V(0, 0, 0).addScaledVector(yard.r, lat).addScaledVector(yard.n, d);
    const g = groundAt(p.x, p.z);
    wood.color = [0.2, 0.165, 0.13];
    wood.pole([p.x, g - 0.5, p.z], [p.x, g + 0.2, p.z], 0.13, 0.12, 8);
    paint.color = PAINT;
    paint.pole([p.x, g + 0.2, p.z], [p.x, g + 0.36, p.z], 0.128, 0.11, 8);
  }
}

// What gathers around the foot of a mill seen from afar: a lean-to with a sloping roof, a woodpile, a crooked
// fence with missing rails, a few posts. side: +1 or -1, the photo's right or left, where the lean-to stands.
export function buildClutter(b, yard, groundAt, side) {
  const { n, r } = yard;
  const { rnd } = b;
  const at = (lat, y, d) => {
    const p = V(0, 0, 0).addScaledVector(r, lat).addScaledVector(n, d);
    p.y = groundAt(p.x, p.z) + y;
    return p;
  };
  const up = V(0, 1, 0);
  b.detail = 0.4;
  // Lean-to: the roof falls away from the mill, its ridge sags at one end.
  const a = side * 3.6;
  const w = side * 7.8;
  b.color = [0.06, 0.045, 0.035];
  b.beam([at(a, 1.1, 2.6), at(w, 0.55, 2.6)], (t) => [lerp(3, 1.7, t), 2.4], up);
  b.color = [0.075, 0.05, 0.036];
  b.beam([at(a - side * 0.3, 2.75, 2.6), at((a + w) / 2, 1.95, 2.6), at(w + side * 0.35, 1.35, 2.7)], [2.9, 0.16], n);
  // Woodpile with uneven ends on the other side.
  for (let i = 0; i < 6; i++) {
    const lat = -side * (5.1 + i * 0.45);
    b.color = [0.1, 0.07, 0.05].map((x) => x * rnd.range(0.7, 1.2));
    b.beam([at(lat, -0.2, 3.2), at(lat + rnd.range(-0.1, 0.1), rnd.range(0.7, 1.5) * (1 - i * 0.09), 3.2)], [0.5, 0.9], r);
  }
  // Fence.
  b.color = [0.13, 0.1, 0.075];
  let last = null;
  for (let i = 0; i < 13; i++) {
    const lat = -11 + i * 1.85 + rnd.range(-0.3, 0.3);
    const h = rnd.range(0.95, 1.35);
    const d = 6.6 + rnd.range(-0.25, 0.25);
    b.beam([at(lat, -0.3, d), at(lat + rnd.range(-0.12, 0.12), h, d)], [0.14, 0.12], r);
    if (last && rnd() < 0.8) for (const y of [0.45, 0.85]) b.beam([at(last[0], y, last[1]), at(lat, y + rnd.range(-0.12, 0.08), d)], [0.09, 0.05], up);
    last = [lat, d];
  }
}

// --- Cap --------------------------------------------------------------------
const capProfile = curve([[0, 1], [0.05, 0.965], [0.16, 0.83], [0.35, 0.75], [0.5, 0.635], [0.66, 0.485], [0.82, 0.3], [0.94, 0.165], [1, 0.0]]);
const FRONT = 3.05;
// The gable leans back toward the ridge, clear of the sails.
const leanBack = (z, up) => z - 0.62 * up * up * smooth(0, FRONT, z);
const REAR = -5.45;
function capShape(s, z) {
  const back = clamp((-z - 1) / 4.45, 0, 1);
  const round_ = pow(1 - pow(back, 6), 0.5);
  const w = s.capW * lerp(3.42, 3.16, smooth(-1, FRONT, z)) * round_;
  const ridge = curve([[-5.45, 0.7], [-3.8, 1.1], [-1.9, 1.42], [0, 1.72], [1.3, 1.92], [2.2, 2.05], [3.05, 2.08]])(z) + 1.98;
  return { w, h: s.capH * ridge * pow(1 - pow(back, 7), 0.62) };
}

export function buildCap(thatch, tar, paint, s, noise, { slices = 40, across = 40, dx = 0, relief = 1, hero = true }) {
  const e = s.eave;
  const lip = (z) => e - s.droop * z; // the eave sinks toward the front
  const point = (z, q, shrink = 0) => {
    // q runs -1 (left eave) .. 0 (ridge) .. 1 (right eave).
    const { w, h } = capShape(s, z);
    const g = 1 - abs(q);
    // capProfile maps height fraction to half width; sample it so points are dense near the eave and the ridge.
    const hf = g <= 0 ? 0 : 0.5 - 0.5 * cos(PI * g);
    const x = s.profile(hf) * w * (q < 0 ? -1 : 1);
    return V(dx + x * (1 - shrink / 3), lip(z) + hf * h * (1 - shrink / 4), leanBack(z, hf));
  };
  // Outer thatch.
  // Slices are denser toward the round back.
  const zAt = (j) => {
    const t = 1 - j / slices;
    return lerp(FRONT, REAR, t * (1.6 - 0.6 * t));
  };
  thatch.detail = 0;
  const zs = [];
  for (let j = 0; j <= slices; j++) zs.push(zAt(j));
  zs[0] = REAR + 0.001;
  thatch.grid(across, slices, (i, j) => {
    const q = (i / across) * 2 - 1;
    const p = point(zs[j], q);
    const z0 = zs[j];
    const up = clamp((p.y - e) / 3.9, 0, 1);
    const l = (noise(p.z * 1.1 + 5, q * 4 + 50) - 0.5) * 0.14 + (noise(p.z * 4 + 9, q * 11 + 70) - 0.5) * 0.05;
    const c = V(dx, e + 1.2, clamp(p.z, -3, 1.5));
    const dir = p.clone().sub(c).normalize();
    p.addScaledVector(dir, l * relief);
    if (i === 0 || i === across) p.y += (noise(p.z * 5, 33) - 0.5) * 0.12 * relief;
    const streak = 0.84 + 0.3 * (noise(p.z * 3 + 2, q * 1.5 + 8) - 0.5) + 0.25 * (noise(p.z * 0.8, q * 2 + 15) - 0.5);
    // Strands run down the slope: along the sides by length, around the back by angle.
    const u = z0 > -3 ? z0 / 2 : -1.5 - (PI / 2 - Math.atan2(abs(p.x - dx) + 1e-4, -(z0 + 3))) * 1.6;
    return { p, u, v: up * 2.4, k: min(1, streak) * lerp(0.8, 1, smooth(0, 0.12, up)) };
  }, { flip: true });
  // Thick front edge of the thatch, turning in to the gable.
  thatch.grid(across, 2, (i, j) => {
    const q = (i / across) * 2 - 1;
    const p = point(FRONT, q, j === 0 ? 0 : 0.32);
    p.z += [0, 0.03, -0.45][j];
    return { p, u: q * 3, v: j * 0.15, k: [0.9, 0.7, 0.5][j], sheltered: true };
  }, { flip: true });
  // Underside, so nothing shows through from below. The rim turns in as a thick thatch edge.
  thatch.grid(1, slices, (i, j) => {
    const { w } = capShape(s, zs[j]);
    return { p: V(dx + (i ? 1 : -1) * w * 0.985, lip(zs[j]) + 0.03, zs[j]), u: i, v: zs[j] / 2, k: 0.5, sheltered: true };
  }, { flip: true });

  tar.sheltered = true;
  // Weathered board front: vertical planks cut to the gable outline.
  const planks = hero ? 13 : 5;
  const half = capShape(s, FRONT).w * 0.95;
  const h = capShape(s, FRONT).h;
  const heightAt = (x) => {
    let lo = 0;
    let hi = 1;
    const f = abs(x) / (capShape(s, FRONT).w * 0.965);
    for (let n = 0; n < 18; n++) {
      const mid = (lo + hi) / 2;
      if (s.profile(mid) > f) lo = mid;
      else hi = mid;
    }
    return lo * h * 0.985;
  };
  for (let i = 0; i < planks; i++) {
    const x0 = lerp(-half, half, i / planks);
    const x1 = lerp(-half, half, (i + 1) / planks) ;
    const z = FRONT - 0.34 + (hero ? 0.03 * (i % 2) : 0);
    const c = 0.8 + 0.2 * noise(i * 3.3, 4);
    tar.color = [0.066 * c, 0.051 * c, 0.039 * c];
    const lo = lip(FRONT) - 0.12 - 0.12 * smooth(half, half * 0.6, abs(x0 + x1) / 2);
    const a = V(dx + x0, lo, z);
    const b = V(dx + x1, lo, z);
    const slope = (hh) => leanBack(FRONT, hh / h) - FRONT;
    const C = V(dx + x1, lip(FRONT) + heightAt(x1), z + slope(heightAt(x1)));
    const D = V(dx + x0, lip(FRONT) + heightAt(x0), z + slope(heightAt(x0)));
    const u = i * 0.37;
    tar.quad(a, b, C, D, [[u, 0], [u + 0.13, 0], [u + 0.13, (C.y - lo) / 2], [u, (D.y - lo) / 2]]);
    if (hero) {
      // The board's edge, so no gap shows between overlapping planks.
      const back = V(0, 0, -0.04);
      tar.quad(b, b.clone().add(back), C.clone().add(back), C, [[0, 0], [0.02, 0], [0.02, 1], [0, 1]], 0.6);
      tar.quad(a.clone().add(back), a, D, D.clone().add(back), [[0, 0], [0.02, 0], [0.02, 1], [0, 1]], 0.6);
    }
  }
  // The beard: a dark board at the foot of the gable with a pale painted swag on either side of the sail stock.
  const blob = (cx, cy, rx, ry, out, col) => { // out: side its thin end points to
    paint.color = col;
    const N = 14;
    const c = V(dx + cx, cy, FRONT + 0.32);
    const nz = V(0, 0, 1);
    const pt = (i) => {
      const a = (i / N) * PI * 2;
      const thin = 0.62 - 0.38 * cos(a) * out;
      return V(c.x + cos(a) * rx, cy + sin(a) * ry * thin + 0.12 * cos(a) * out, c.z);
    };
    for (let i = 0; i < N; i++) for (const p of [c, pt(i), pt(i + 1)]) paint.vert(p, nz, 0, 0);
  };
  tar.color = [0.05, 0.04, 0.032];
  tar.detail = hero ? 0.3 : 0.4;
  tar.beam([V(dx - half * 0.72, e + 0.22, FRONT + 0.2), V(dx, e + 0.24, FRONT + 0.24), V(dx + half * 0.72, e + 0.22, FRONT + 0.2)], [0.75, 0.07], [0, 1, 0]);
  tar.sheltered = false;
  paint.detail = 0.4;
  if (hero) {
    blob(-0.62, e + 0.22, 0.72, 0.36, -1, [0.6, 0.55, 0.52]);
    blob(1.3, e + 0.24, 0.6, 0.34, 1, [0.55, 0.5, 0.46]);
    paint.color = [0.2, 0.15, 0.1];
    paint.beam([V(dx - half * 0.84, e + 0.02, FRONT + 0.3), V(dx + half * 0.84, e + 0.02, FRONT + 0.3)], [0.06, 0.03], [0, 1, 0]);
  }
}

// Windshaft (inside the cap frame, already tilted), cross beams, braces, tail pole and capstan wheel.
export function buildTail(wood, tar, s, { dx = 0, layout = {}, hero = true, sides = 7, fat = 1 }) {
  const o = { spruit: 7.35, spruitZ: 0.4, short: 3.85, shortZ: -3.5, foot: -8.3, ...layout };
  const e = s.eave;
  const W = [0.22, 0.18, 0.14];
  const grow = (p, q, d) => p.clone().addScaledVector(q.clone().sub(p).normalize(), -d); // extend p away from q
  wood.color = W;
  wood.detail = 0.15;
  const foot = V(dx, 0.55, o.foot);
  const yL = s.hub - 1.12;
  // Long cross beam, slightly thinner at the ends.
  wood.beam([V(dx - o.spruit, yL, o.spruitZ), V(dx, yL, o.spruitZ), V(dx + o.spruit, yL, o.spruitZ)], (t) => {
    const c = 1 - abs(t - 0.5);
    return [0.34 * fat * (0.4 + 0.6 * c), 0.36 * fat * (0.4 + 0.6 * c)];
  }, [0, 0, 1]);
  const yS = e + 0.3;
  wood.beam([V(dx - o.short, yS, o.shortZ), V(dx + o.short, yS, o.shortZ)], [0.28 * fat, 0.28 * fat], [0, 0, 1]);
  // Tail pole.
  const tailTop = V(dx, e + 0.75, REAR + 1.0);
  wood.shade = (x, y) => lerp(0.62, 1, smooth(0, 1.4, e + 0.2 - y));
  wood.pole(foot.clone().add(V(0, -0.1, -0.12)), tailTop, 0.24 * fat, 0.17 * fat, sides + 1, { segs: hero ? 4 : 1 });
  wood.shade = null;
  for (const sx of [-1, 1]) {
    wood.detail = 0.2;
    const a = V(dx + sx * (o.spruit - 0.3), yL, o.spruitZ - 0.2);
    const f1 = foot.clone().add(V(sx * 0.22, 0.05, 0.1));
    wood.pole(f1, grow(a, f1, 0.5), 0.135 * fat, 0.115 * fat, sides, { segs: hero ? 4 : 1, bend: 0.1 });
    wood.detail = 0.35;
    const c = V(dx + sx * (o.short - 0.25), yS, o.shortZ - 0.18);
    const f2 = foot.clone().lerp(tailTop, 0.09).add(V(sx * 0.2, 0, 0));
    wood.pole(f2, grow(c, f2, 0.45), 0.105 * fat, 0.09 * fat, sides, { segs: hero ? 3 : 1, bend: 0.05 });
  }
  if (!hero && !layout.wheel) return;
  // Capstan: axle across the tail, spoked wheel with hand grips, two uprights.
  wood.detail = hero ? 0.55 : 0.5;
  const c = V(dx, 1.35, o.foot - 0.35);
  const wx = 0.42;
  const seg = hero ? 16 : 8;
  wood.pole(c.clone().add(V(-0.55, 0, 0)), c.clone().add(V(0.75, 0, 0)), 0.13, 0.11, 8);
  wood.ring(c.clone().add(V(wx, 0, 0)), 0.78, 0.055, [1, 0, 0], [0, 1, 0], seg, hero ? 6 : 4);
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4 + 0.2;
    const d = V(0, cos(a), sin(a));
    wood.pole(c.clone().add(V(wx, 0, 0)), c.clone().add(V(wx, 0, 0)).addScaledVector(d, 1.08), 0.035, 0.03, 5);
  }
  for (const sx of [-0.42, 0.18]) wood.beam([V(dx + sx, 0.05, o.foot + 0.1), V(dx + sx, 1.6, o.foot - 0.4)], [0.12, 0.18], [1, 0, 0]);
  wood.beam([V(dx - 0.7, 0.12, o.foot - 0.1), V(dx + 0.7, 0.12, o.foot - 0.1)], [0.22, 0.24], [0, 0, 1]);
}

export function buildCapFittings(paint, s, dx) {
  // Lightning rod on the ridge.
  paint.detail = 0.3;
  paint.color = [0.07, 0.065, 0.06];
  paint.pole([dx, s.hub + 1.1, -1.9], [dx, s.hub + 3.2, -1.9], 0.05, 0.045, 5);
  paint.pole([dx, s.hub + 3.2, -1.9], [dx, s.hub + 4.15, -1.9], 0.028, 0.012, 5);
}

// --- Sails --------------------------------------------------------------------
// opt: bars, bar (bar width), lath (lath width), segs (length segments), detail level flags, and the outline
// across the sail as [near the hub, at the tip] pairs: lead and board are the two edges of the solid
// leading board (slim: a factor on lead for each blade, no two boards are cut alike), edge the outer edge of the lattice (m from the stock), twist in degrees.
// veil: builder for a thin panel that stands for a lattice too fine to draw, or null.
const STOCK = [0.055, 0.043, 0.034];
const BOARD = [0.05, 0.04, 0.032];
const LATH = [0.19, 0.125, 0.09]; // close to the thatch, so the lattice hanging in front of the body hardly shows
export function buildSails(wood, paint, veil, radius, opt) {
  const { bars, bar, lath, segs, r0 = 2.05, lead, board, slim = [1, 1, 1, 1], edge: outer, twist, hero, mid, rnd } = opt;
  const f = (r) => clamp((r - r0) / (radius - r0), 0, 1);
  const b1 = (r) => lerp(...board, f(r));
  const edge = (r) => lerp(...outer, f(r));
  for (let k = 0; k < 4; k++) {
    const b0 = (r) => lerp(...lead, f(r)) * slim[k];
    const q = (k * PI) / 2;
    const zOff = k % 2 ? -0.2 : 0.2; // the two stocks pass one in front of the other
    const T = (x, r, z) => {
      // The sail is twisted along its length: the trailing side lies back, most of all near the hub.
      const a = (lerp(...twist, f(r)) * PI) / 180;
      const tw = r < r0 ? a * smooth(1.0, r0, r) : a;
      const X = x * cos(tw) + z * sin(tw);
      const Z = -x * sin(tw) + z * cos(tw) + zOff;
      return V(X * cos(q) - r * sin(q), X * sin(q) + r * cos(q), Z);
    };
    const S = (r) => T(1, r, 0).sub(T(0, r, 0));
    const line = (x, z, a, b, n) => Array.from({ length: n + 1 }, (_, i) => T(x(lerp(a, b, i / n)), lerp(a, b, i / n), z));
    const sides = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => S(lerp(a, b, i / n)));
    const dirR = V(-sin(q), cos(q), 0);

    // Stock: a stout tapering beam from the hub to the tip.
    wood.detail = 0;
    wood.color = STOCK;
    const q0 = V(cos(q), sin(q), 0);
    wood.beam([0, 0.5, 1].map((t) => V(-sin(q) * t * radius, cos(q) * t * radius, zOff)), (t) => [lerp(0.46, 0.24, t), lerp(0.36, 0.17, t)], q0);

    // Leading board with the furled cloth lashed along it: planks on the front of the stock, solid from
    // just outside the hub to the tip.
    const nb = hero ? 3 : 1;
    const start = 1.85;
    for (let i = 0; i < nb; i++) {
      const at = (r) => lerp(b0(r), b1(r), (i + 0.5) / nb);
      const w = (r) => (b1(r) - b0(r)) / nb + (hero ? 0.02 : 0);
      const c = 0.8 + 0.4 * rnd();
      wood.color = BOARD.map((x) => x * c);
      const from = start + (hero ? rnd() * 0.12 : 0);
      const to = radius + (hero ? (rnd() - 0.5) * 0.12 : 0);
      wood.beam(line(at, 0.215 - 0.022 * i, from, to, segs), (t) => [w(lerp(from, to, t)), 0.045], sides(from, to, segs));
    }
    if (hero) {
      // The rolled cloth: an uneven bulge along the trailing edge of the board.
      const sag = rnd() * 6;
      const n = segs * 2;
      wood.color = BOARD.map((x) => x * 1.1);
      wood.beam(line((r) => b1(r) - 0.03 + 0.035 * sin(r * 1.7 + sag), 0.2, start + 0.5, radius - 0.35, n), (t) => [0.17 + 0.05 * sin(t * 23 + sag), 0.12], sides(start + 0.5, radius - 0.35, n));
    }

    // Long laths, never quite straight on the hero.
    wood.color = LATH;
    for (let i = bars ? 1 : 3; i <= 3; i++) {
      wood.detail = i === 3 ? 0.05 : 0.35;
      const from = r0 - 0.05 + (hero ? (i === 3 ? 0.6 : 0) + rnd() * 0.35 : 0);
      const wave = rnd() * 6;
      const bow = hero ? 0.045 : 0;
      const w = lath * (hero ? 0.85 + 0.4 * rnd() : 1);
      wood.beam(line((r) => lerp(b1(r), edge(r), i / 3) + bow * sin(r * 0.9 + wave), -0.05, from, radius + 0.02, segs), [w, w * 0.6], sides(from, radius, segs));
    }
    // Cross bars. On the hero they are hand made and worn: uneven spacing and thickness, some sprung out of
    // line, some broken off short, some mended with a second lath.
    for (let i = 0; i < bars; i++) {
      const last = i === 0 || i === bars - 1;
      const wear = hero && !last ? rnd() : 1;
      const r = lerp(r0 + 0.05, radius - 0.04, i / (bars - 1)) + (hero && !last ? (rnd() - 0.5) * 0.15 : 0);
      wood.detail = 0.2 + 0.75 * (((i * 7) % bars) / bars);
      const w = bar * (hero ? 0.65 + 0.7 * rnd() : 1);
      const tilt = hero ? (rnd() - 0.5) * 0.11 : 0;
      let over = edge(r) + (hero ? 0.02 + rnd() * 0.07 : 0.02) - (hero && i < 2 ? (2 - i) * 0.35 : 0);
      if (wear < 0.05) over = lerp(b1(r), over, 0.66);
      const sprung = wear > 0.05 && wear < 0.12 ? 0.14 * (rnd() < 0.5 ? -1 : 1) : 0;
      const half = lerp(b1(r), over, 0.5);
      const pts = sprung ? [T(0, r, 0), T(half, r + sprung, 0), T(over, r + tilt, 0)] : [T(0, r, 0), T(over, r + tilt, 0)];
      wood.beam(pts, [w, w * 0.62], dirR);
      if (wear > 0.12 && wear < 0.17) wood.beam([T(b1(r), r + 0.11, 0.03), T(lerp(b1(r), over, 0.4 + 0.5 * rnd()), r + 0.15, 0.03)], [w, w * 0.6], dirR);
      // Tatters of cloth and wider slats make the lattice of the second mill patchy.
      if (mid && rnd() < 0.3) {
        const a = lerp(b1(r), edge(r), rnd() * 0.6);
        wood.beam([T(a, r, 0.03), T(min(edge(r), a + 0.5 + 0.8 * rnd()), r, 0.03)], [bar * 1.7, bar * 0.6], dirR);
      }
    }
    if (veil) {
      veil.color = LATH;
      veil.grid(1, segs, (i, j) => {
        const r = lerp(r0, radius, j / segs);
        return { p: T(i ? edge(r) : b1(r), r, -0.02), u: i, v: j, k: 1 };
      });
    }
    // A worn paint ring where the bare stock leaves the hub, and the thin rope that holds the sailcloth.
    if (paint) {
      paint.detail = 0.5;
      paint.color = [0.3, 0.26, 0.21];
      paint.beam([dirR.clone().multiplyScalar(1.72).setZ(zOff), dirR.clone().multiplyScalar(1.8).setZ(zOff)], [0.465, 0.37], q0);
      paint.color = [0.4, 0.35, 0.29];
      paint.pole(T(b0(6) + 0.02, 6.0, 0.27), T(b1(2.6), 2.6, 0.29), 0.018, 0.018, 4);
    }
  }

  // Cast-iron head that holds the stocks, and the shaft running back into the cap.
  wood.detail = 0;
  wood.color = [0.07, 0.06, 0.052];
  wood.beam([V(0, 0, -0.55), V(0, 0, 0.46)], [0.78, 0.78], [1, 0, 0]);
  wood.color = [0.17, 0.14, 0.11];
  wood.pole([0, 0, -2.6], [0, 0, -0.5], 0.36, 0.33, hero ? 12 : 6);
  if (paint) {
    paint.detail = 0.25;
    paint.color = PAINT;
    paint.ring([0, 0, 0.5], 0.29, 0.085, [0, 0, 1], [1, 0, 0], 22, 6);
    for (let i = 0; i < 4; i++) {
      const a = (i * PI) / 2 + 0.6;
      paint.pole([cos(a) * 0.02, sin(a) * 0.02, 0.49], [cos(a + 0.5) * 0.17, sin(a + 0.5) * 0.17, 0.49], 0.04, 0.03, 5);
    }
  }
}
