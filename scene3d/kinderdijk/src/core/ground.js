// The shape of the land and the water beds, as one function of (x, z).
// Terrain meshes follow it, plants are rooted on it, the water reads its depth from it.
// Heights are meters above the water surface: positive is land, negative is under water.
// Deterministic and CPU only.
import { LAYOUT, LEVELS } from '../config.js';

function fract(x) {
  return x - Math.floor(x);
}
function hash(x, y) {
  let a = fract(x * 0.1031);
  let b = fract(y * 0.1031);
  let c = fract(x * 0.1031);
  const d = a * (b + 33.33) + b * (c + 33.33) + c * (a + 33.33);
  a += d;
  b += d;
  c += d;
  return fract((a + b) * c);
}
// Smooth value noise, 0..1.
export function noise2(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash(ix, iy);
  const b = hash(ix + 1, iy);
  const c = hash(ix, iy + 1);
  const d = hash(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}
function smoothstep(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

const FAR = 9000;
// Mill land as a closed polygon: the measured shoreline, closed far to the west and north.
const MILL_POLY = (() => {
  const p = LAYOUT.millShore.map((q) => [q[0], q[1]]);
  p[0] = [p[0][0], -FAR];
  p[p.length - 1] = [-FAR, p[p.length - 1][1]];
  p.push([-FAR, -FAR]);
  return p;
})();

// Signed distance to a polygon in the XZ plane: positive inside.
function sdPolygon(x, z, poly) {
  let best = Infinity;
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const ax = poly[j][0], az = poly[j][1];
    const bx = poly[i][0], bz = poly[i][1];
    const ex = bx - ax, ez = bz - az;
    const wx = x - ax, wz = z - az;
    const t = Math.min(1, Math.max(0, (wx * ex + wz * ez) / (ex * ex + ez * ez)));
    const dx = wx - ex * t, dz = wz - ez * t;
    best = Math.min(best, dx * dx + dz * dz);
    if (az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax) inside = !inside;
  }
  const d = Math.sqrt(best);
  return inside ? d : -d;
}

// Height as a function of signed distance from a waterline (d > 0 is inland).
// Land rises to `level` within about three times `run` meters. Under water a shallow shelf, then the deep bed.
function shore(d, level, run = 1.1) {
  if (d >= 0) return level * (1 - Math.exp(-d / run));
  const w = -d;
  return -(0.3 * smoothstep(0, 1.2, w) + (-LEVELS.waterBed - 0.3) * smoothstep(2.5, 7.5, w));
}

// Small shapes of the mill shore around an average of zero: bays and points a few meters long, then tufts
// and nibbles of a few decimeters, so the waterline is nowhere a clean curve. From the dike the shore is seen
// at a very flat angle, so only bays some meters deep show as steps in its line.
function shoreNotches(x, z) {
  return (noise2(x * 0.2 + 51.0, z * 0.2 + 23.0) - 0.5) * 4.6 + (noise2(x * 0.75 + 9.0, z * 0.75 + 64.0) - 0.5) * 1.5 + (noise2(x * 2.6 + 19.0, z * 2.6 + 37.0) - 0.5) * 0.45;
}

// Signed distance into the mill land, including the natural wobble of its shoreline.
export function millLandDistance(x, z) {
  const d = sdPolygon(x, z, MILL_POLY) + shoreWobble(x, z) * 0.4;
  if (Math.abs(d) > 12) return d; // too far away for the small shapes to matter
  return d + shoreNotches(x, z) * (1 - smoothstep(6, 12, Math.abs(d)));
}

// Irregular shorelines: up to about 1 m of wander, the same everywhere it is used. Along the canal side
// of the dike it wanders more, in long lazy curves, so the edge between verge and reeds is never straight.
export function shoreWobble(x, z) {
  const dikeSide = smoothstep(-9, -6, x) * (1 - smoothstep(0, 2, x));
  const curves = dikeSide > 0 ? dikeSide * ((noise2(z * 0.075 + 2.6, 13.4) - 0.5) * 3.2 + (noise2(z * 0.21 + 40.2, 5.1) - 0.5) * 1.4) : 0;
  return curves + (noise2(x * 0.11 + 3.1, z * 0.11 + 7.7) - 0.5) * 1.6 + (noise2(x * 0.42 + 31.0, z * 0.42 + 17.0) - 0.5) * 0.5;
}

// Edges of the right-hand ditch at z, as { near, far } x positions. Land closes over it where near > far.
function ditchEdges(z) {
  const c = LAYOUT.ditchRight.course;
  let i = 1;
  while (i < c.length - 1 && c[i][0] > z) i++;
  const t = smoothstep(0, 1, (c[i - 1][0] - z) / (c[i - 1][0] - c[i][0]));
  const at = (k) => c[i - 1][k] + (c[i][k] - c[i - 1][k]) * t;
  return {
    near: at(1) + (noise2(z * 0.17 + 4.0, 21.0) - 0.5) * 0.5 + (noise2(z * 0.6, 27.0) - 0.5) * 0.4 + (noise2(z * 1.7, 29.0) - 0.5) * 0.25,
    far: at(2) + (noise2(z * 0.13 + 9.0, 35.0) - 0.5) * 0.7 + (noise2(z * 0.5, 39.0) - 0.5) * 0.4,
  };
}

// Hollows and humps of the dike's turf, 0..1 around 0.5. The ground shader repeats this formula to shade the
// hollows: kdRelief() in src/assets/terrain/groundMaterial.js.
function dikeRelief(x, z) {
  return noise2(x * 0.42 + 3.0, z * 0.27) * 0.75 + noise2(x * 0.95 + 11.0, z * 0.6 + 8.0) * 0.25;
}

// The dike's cross-section along x. xr is the waterline on the ditch side.
function dike(x, z, xr) {
  const d = LAYOUT.dike;
  const wob = shoreWobble(x, z);
  const xl = d.xWater + wob * 0.35; // waterline on the canal side
  // The canal-side shoulder follows the wandering waterline at a varying distance, as a rounded bank.
  const shoulder = xl + 2.1 + (noise2(z * 0.11 + 17.0, 44.0) - 0.5) * 0.9;
  if (x <= xl) return shore(x - xl, LEVELS.dikeTop);
  if (x >= xr) return shore(xr - x, LEVELS.dikeTop);
  const top = LEVELS.dikeTop;
  let h;
  if (x < shoulder) h = top * smoothstep(xl - 0.3, shoulder, x) - 0.06 * (1 - smoothstep(xl, xl + 0.5, x));
  else if (x <= d.xCrestR) h = top;
  // On the ditch side the slope ends in a low wet skirt where the ditch lies farther out. It stays below the
  // line of sight from the path to the near edge of the water, or the ditch would vanish behind it.
  else h = Math.max(top * (1 - smoothstep(d.xCrestR, Math.min(xr, 7.2), x)), 0.06 * (1 - smoothstep(xr - 0.5, xr, x)));
  // A low mound of rough ground runs along the right side of the path, higher in some places than in others.
  if (x > 2.4 && x < 5.2) h += smoothstep(2.4, 3.3, x) * (1 - smoothstep(3.7, 5.2, x)) * (0.05 + 0.17 * noise2(x * 0.5 + 3.0, z * 0.19 + 61.0));
  // Tussocks along the ditch, up to 12 cm high, break up its edge and hide a little of the water behind them.
  if (x > xr - 1.6) h += 0.12 * smoothstep(0.45, 0.8, noise2(x * 1.1 + 31.0, z * 0.45 + 77.0)) * smoothstep(xr - 1.6, xr - 0.9, x) * (1 - smoothstep(xr - 0.6, xr, x));
  // A slight crown on the crest.
  const mid = (d.xCrestL + d.xCrestR) / 2;
  const half = (d.xCrestR - d.xCrestL) / 2;
  h += 0.14 * Math.max(0, 1 - ((x - mid) / half) ** 2) * smoothstep(0.8, 1.0, h / top);
  // Between path and reeds the crest is rounded: it falls away gently before the bank itself begins.
  h -= 0.18 * (1 - smoothstep(-1.5, 0.5, x)) * smoothstep(0.35, 0.8, h);
  // The track is worn in a little, and so is the verge right beside it, where wheels run off the gravel. The
  // grass farther out lies in hollows and humps of 1 to 4 m, but not near the water, so the waterlines stay
  // put. They are lower toward the ditch, or they would hide its water.
  const T = track(z);
  const beside = Math.abs(x - T.center) - T.half;
  const humps = (dikeRelief(x, z) - 0.5) * 0.32 * (1 - 0.6 * smoothstep(3.5, 5.0, x));
  const sunk = 0.05 * smoothstep(0, 0.2, beside) * (1 - smoothstep(0.35, 0.8, beside));
  h += smoothstep(0.2, 0.7, h) * (smoothstep(0.2, 1.1, beside) * (humps - 0.04) - sunk) - 0.03 * pathMask(x, z);
  return h;
}

// The middle and half width of the track at z, measured on both of its edges in the photo: 1.4 m wide near
// the viewer, a little narrower from some 35 m ahead, drifting slightly to the left.
function track(z) {
  return {
    center: LAYOUT.path.xCenter - 0.18 * smoothstep(24, 42, -z) - 0.14 * smoothstep(42, 60, -z) - 0.25 * smoothstep(75, 145, -z),
    half: LAYOUT.path.width * (0.5 - 0.09 * smoothstep(24, 40, -z)),
  };
}
// 1 inside a grass patch of half length w, a meters ahead.
function patch(z, a, w) {
  return 1 - smoothstep(0.35 * w, w, Math.abs(-z - a));
}

// 1 on the bare track of the path, 0 on grass, with ragged but sharp edges.
// Low patches of grass lie along its middle; far ahead they join up, and the track ends.
// The ground shader repeats this formula: kdTrack() in src/assets/terrain/groundMaterial.js.
export function pathMask(x, z) {
  const T = track(z);
  const d = x - T.center;
  const nibble = (noise2(x * 0.4 + 3.0, z * 0.21) - 0.5) * 0.16 + (noise2(x * 1.9 + 7.0, z * 0.4) - 0.5) * 0.18 + (noise2(x * 3.7 + 2.0, z * 0.8 + 31.0) - 0.5) * 0.16;
  const body = 1 - smoothstep(T.half + nibble - 0.05, T.half + nibble + 0.05, Math.abs(d));
  // Near the viewer the gravel is one band with a few scraps of turf in it. The first solid patch lies 35 m
  // ahead, and a thin broken strip runs on from there.
  const near = Math.max(0.5 * patch(z, 16.5, 2.6), 0.6 * patch(z, 26, 3), patch(z, 35, 4));
  const strip = smoothstep(38, 46, -z) * smoothstep(0.3, 0.55, noise2(z * 0.3 + 12.0, 71.0)) * 0.6;
  const patches = Math.max(near, strip);
  const middle = 1 - smoothstep(0.08, 0.26, Math.abs(d - 0.1) + nibble);
  return body * (1 - middle * patches) * (1 - smoothstep(140, 165, -z));
}

// Ground height above the water at (x, z). Multiply positive values by uGroundScale in shaders.
export function groundHeight(x, z) {
  const wob = shoreWobble(x, z);
  const inMill = millLandDistance(x, z);
  let h = shore(inMill, LEVELS.leftBank);
  // Tussocks along the water's edge of the mill land, up to 35 cm high, so its outline and its mirror
  // image are uneven.
  if (inMill > 0 && inMill < 3.5) h += 0.36 * smoothstep(0.35, 0.85, noise2(x * 0.7 + 81.0, z * 0.7 + 12.0)) * smoothstep(0, 0.45, inMill) * (1 - smoothstep(1.2, 3.5, inMill));
  // South shore of the basin, behind and left of the camera.
  h = Math.max(h, shore(Math.min(z - LAYOUT.basinSouthShoreZ, LAYOUT.dike.xWater - x) + wob * 0.6, LEVELS.leftBank));
  // Field east of the right ditch.
  const ditch = ditchEdges(z);
  // Its near part is cut steeper and carries a low uneven rim, which the water mirrors as a dark band. Farther on
  // the meadow slopes gently to the water, or its mirror image would hide all of the narrow ditch.
  const inland = x - ditch.far;
  let field = shore(inland, LEVELS.field, 1.1 + 4.9 * smoothstep(98, 116, -z));
  if (inland > 0 && inland < 6) field += (0.03 + 0.13 * noise2(z * 0.21 + 15.0, 57.0)) * smoothstep(0, 0.7, inland) * (1 - smoothstep(1.2, 6, inland)) * smoothstep(-112, -96, z);
  h = Math.max(h, field);
  const dk = dike(x, z, ditch.near);
  const onDike = dk > h;
  h = Math.max(h, dk);
  // Gentle relief on open land, none on the dike so the path stays put.
  if (h > 0.15 && !onDike) h += (noise2(x * 0.06 + 5.0, z * 0.06 + 9.0) - 0.5) * 0.12 * smoothstep(0.15, 0.4, h);
  return h;
}

// Kind of surface at (x, z): 'water', 'dike', 'path', 'millLand', 'field' or 'southShore'.
export function groundKind(x, z) {
  const h = groundHeight(x, z);
  if (h <= 0) return 'water';
  const d = LAYOUT.dike;
  if (x > d.xWater - 1 && x < d.xDitch + 1) return pathMask(x, z) > 0.5 && x > d.xCrestL && x < d.xCrestR ? 'path' : 'dike';
  if (x >= LAYOUT.ditchRight.xFar - 1) return 'field';
  if (millLandDistance(x, z) > 0) return 'millLand';
  return 'southShore';
}
