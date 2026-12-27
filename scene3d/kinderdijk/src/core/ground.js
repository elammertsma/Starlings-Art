// The shape of the land and the water beds, as one function of (x, z).
// Terrain meshes follow it, plants are rooted on it, the water reads its depth from it.
// Heights are meters above the water surface: positive is land, negative is under water.
// Deterministic and CPU only.
//
// Building the scene asks for some hundred thousand heights, so what is the same from one call to the
// next (a noise cell's corners, the edges of the ditch at one z, the pieces of shoreline near one spot)
// is kept instead of worked out again. None of it changes a result, not even in its last bit.
import { LAYOUT, LEVELS } from '../config.js';

function fract(x) {
  return x - Math.floor(x);
}
// One corner of a noise cell, from the fractions of its x and y (see cellFraction).
function hash(a, b) {
  const d = a * (b + 33.33) + b * (a + 33.33) + a * (a + 33.33);
  const e = a + d;
  return fract((e + (b + d)) * e);
}
const cellFraction = (i) => fract(i * 0.1031);
// Smooth value noise, 0..1. Each pattern below has a noise of its own, which keeps the four corners of
// the cell it was last asked in: neighboring points mostly share it.
function createNoise() {
  let cx = NaN, cy = NaN;
  let a = 0, b = 0, c = 0, d = 0;
  return (x, y) => {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    if (ix !== cx || iy !== cy) {
      const x0 = cellFraction(ix), x1 = cellFraction(ix + 1);
      const y0 = cellFraction(iy), y1 = cellFraction(iy + 1);
      a = hash(x0, y0);
      b = hash(x1, y0);
      c = hash(x0, y1);
      d = hash(x1, y1);
      cx = ix;
      cy = iy;
    }
    const fx = x - ix;
    const fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  };
}
export const noise2 = createNoise();
// The patterns of the land, each with its own memory (see createNoise).
const [
    ditchNear1, ditchNear2, ditchNear3, ditchFar1, ditchFar2, notch1, notch2, notch3, curve1, curve2, wobble1,
  wobble2, relief1, relief2, shoulder1, mound1, tussock1, nibble1, nibble2, nibble3, strip1, tussock2, rim1,
  land1
] = Array.from({ length: 24 }, createNoise);
function smoothstep(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

const FAR = 9000;
// Mill land as a closed polygon: the measured shoreline, closed far to the west and north.
// Its edges, six numbers each: start x, z, end x, z, and the way from the one to the other.
const MILL_EDGES = (() => {
  const p = LAYOUT.millShore.map((q) => [q[0], q[1]]);
  p[0] = [p[0][0], -FAR];
  p[p.length - 1] = [-FAR, p[p.length - 1][1]];
  p.push([-FAR, -FAR]);
  return Float64Array.from(p.flatMap(([bx, bz], i) => {
    const [ax, az] = p[(i || p.length) - 1];
    return [ax, az, bx, bz, bx - ax, bz - az];
  }));
})();
const ALL_EDGES = Array.from({ length: MILL_EDGES.length / 6 }, (_, i) => i * 6);

function edgeDistance2(k, x, z) {
  const ex = MILL_EDGES[k + 4], ez = MILL_EDGES[k + 5];
  const wx = x - MILL_EDGES[k], wz = z - MILL_EDGES[k + 1];
  const t = Math.min(1, Math.max(0, (wx * ex + wz * ez) / (ex * ex + ez * ez)));
  const dx = wx - ex * t, dz = wz - ez * t;
  return dx * dx + dz * dz;
}

// Around the scene, squares of 8 m remember which edges matter to a point in them: the ones that can be
// the nearest (near), and the ones a line of constant z through the square can cross (cross).
const TILE = 8, TILES = 128; // from -512 to 512 m
const tiles = new Array(TILES * TILES).fill(null);
function makeTile(tx, tz) {
  const x = (tx - TILES / 2 + 0.5) * TILE, z = (tz - TILES / 2 + 0.5) * TILE;
  const reach = TILE * Math.SQRT1_2 + 0.01; // from the middle to a corner, and a little
  const far = ALL_EDGES.map((k) => Math.sqrt(edgeDistance2(k, x, z)));
  const most = Math.min(...far) + 2 * reach;
  const half = TILE / 2 + 0.01;
  return {
    near: ALL_EDGES.filter((k, i) => far[i] <= most),
    cross: ALL_EDGES.filter((k) => Math.min(MILL_EDGES[k + 1], MILL_EDGES[k + 3]) <= z + half && Math.max(MILL_EDGES[k + 1], MILL_EDGES[k + 3]) >= z - half),
  };
}

// Signed distance to the mill land's outline in the XZ plane: positive inside.
function outlineDistance(x, z) {
  const tx = Math.floor(x / TILE) + TILES / 2, tz = Math.floor(z / TILE) + TILES / 2;
  let near = ALL_EDGES, cross = ALL_EDGES;
  if (tx >= 0 && tx < TILES && tz >= 0 && tz < TILES) {
    const tile = (tiles[tz * TILES + tx] ||= makeTile(tx, tz));
    near = tile.near;
    cross = tile.cross;
  }
  let best = Infinity;
  for (let i = 0; i < near.length; i++) best = Math.min(best, edgeDistance2(near[i], x, z));
  let inside = false;
  for (let i = 0; i < cross.length; i++) {
    const k = cross[i];
    const az = MILL_EDGES[k + 1], bz = MILL_EDGES[k + 3];
    if (az > z !== bz > z && x < (MILL_EDGES[k + 4] * (z - az)) / (bz - az) + MILL_EDGES[k]) inside = !inside;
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
  return (notch1(x * 0.2 + 51.0, z * 0.2 + 23.0) - 0.5) * 4.6 + (notch2(x * 0.75 + 9.0, z * 0.75 + 64.0) - 0.5) * 1.5 + (notch3(x * 2.6 + 19.0, z * 2.6 + 37.0) - 0.5) * 0.45;
}

// Signed distance into the mill land, including the natural wobble of its shoreline.
export function millLandDistance(x, z) {
  return millDistance(x, z, shoreWobble(x, z));
}
function millDistance(x, z, wobble) {
  const d = outlineDistance(x, z) + wobble * 0.4;
  if (Math.abs(d) > 12) return d; // too far away for the small shapes to matter
  return d + shoreNotches(x, z) * (1 - smoothstep(6, 12, Math.abs(d)));
}

// Irregular shorelines: up to about 1 m of wander, the same everywhere it is used. Along the canal side
// of the dike it wanders more, in long lazy curves, so the edge between verge and reeds is never straight.
export function shoreWobble(x, z) {
  const dikeSide = smoothstep(-9, -6, x) * (1 - smoothstep(0, 2, x));
  const curves = dikeSide > 0 ? dikeSide * ((curve1(z * 0.075 + 2.6, 13.4) - 0.5) * 3.2 + (curve2(z * 0.21 + 40.2, 5.1) - 0.5) * 1.4) : 0;
  return curves + (wobble1(x * 0.11 + 3.1, z * 0.11 + 7.7) - 0.5) * 1.6 + (wobble2(x * 0.42 + 31.0, z * 0.42 + 17.0) - 0.5) * 0.5;
}

const ditch = { z: NaN, near: 0, far: 0 }; // the edges ditchEdges() last worked out
// Edges of the right-hand ditch at z, as { near, far } x positions. Land closes over it where near > far.
function ditchEdges(z) {
  if (z === ditch.z) return ditch;
  ditch.z = z;
  const c = LAYOUT.ditchRight.course;
  let i = 1;
  while (i < c.length - 1 && c[i][0] > z) i++;
  const t = smoothstep(0, 1, (c[i - 1][0] - z) / (c[i - 1][0] - c[i][0]));
  const at = (k) => c[i - 1][k] + (c[i][k] - c[i - 1][k]) * t;
  ditch.near = at(1) + (ditchNear1(z * 0.17 + 4.0, 21.0) - 0.5) * 0.5 + (ditchNear2(z * 0.6, 27.0) - 0.5) * 0.4 + (ditchNear3(z * 1.7, 29.0) - 0.5) * 0.25;
  ditch.far = at(2) + (ditchFar1(z * 0.13 + 9.0, 35.0) - 0.5) * 0.7 + (ditchFar2(z * 0.5, 39.0) - 0.5) * 0.4;
  return ditch;
}

// Hollows and humps of the dike's turf, 0..1 around 0.5. The ground shader repeats this formula to shade the
// hollows: kdRelief() in src/assets/terrain/groundMaterial.js.
function dikeRelief(x, z) {
  return relief1(x * 0.42 + 3.0, z * 0.27) * 0.75 + relief2(x * 0.95 + 11.0, z * 0.6 + 8.0) * 0.25;
}

// The dike's cross-section along x. xr is the waterline on the ditch side.
// wob: shoreWobble(x, z).
function dike(x, z, xr, wob) {
  const d = LAYOUT.dike;
  const xl = d.xWater + wob * 0.35; // waterline on the canal side
  if (x <= xl) return shore(x - xl, LEVELS.dikeTop);
  if (x >= xr) return shore(xr - x, LEVELS.dikeTop);
  // The canal-side shoulder follows the wandering waterline at a varying distance, as a rounded bank.
  const shoulder = xl + 2.1 + (shoulder1(z * 0.11 + 17.0, 44.0) - 0.5) * 0.9;
  const top = LEVELS.dikeTop;
  let h;
  if (x < shoulder) h = top * smoothstep(xl - 0.3, shoulder, x) - 0.06 * (1 - smoothstep(xl, xl + 0.5, x));
  else if (x <= d.xCrestR) h = top;
  // On the ditch side the slope ends in a low wet skirt where the ditch lies farther out. It stays below the
  // line of sight from the path to the near edge of the water, or the ditch would vanish behind it.
  else h = Math.max(top * (1 - smoothstep(d.xCrestR, Math.min(xr, 7.2), x)), 0.06 * (1 - smoothstep(xr - 0.5, xr, x)));
  // A low mound of rough ground runs along the right side of the path, higher in some places than in others.
  if (x > 2.4 && x < 5.2) h += smoothstep(2.4, 3.3, x) * (1 - smoothstep(3.7, 5.2, x)) * (0.05 + 0.17 * mound1(x * 0.5 + 3.0, z * 0.19 + 61.0));
  // Tussocks along the ditch, up to 12 cm high, break up its edge and hide a little of the water behind them.
  if (x > xr - 1.6) h += 0.12 * smoothstep(0.45, 0.8, tussock1(x * 1.1 + 31.0, z * 0.45 + 77.0)) * smoothstep(xr - 1.6, xr - 0.9, x) * (1 - smoothstep(xr - 0.6, xr, x));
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
  const nibble = (nibble1(x * 0.4 + 3.0, z * 0.21) - 0.5) * 0.16 + (nibble2(x * 1.9 + 7.0, z * 0.4) - 0.5) * 0.18 + (nibble3(x * 3.7 + 2.0, z * 0.8 + 31.0) - 0.5) * 0.16;
  const body = 1 - smoothstep(T.half + nibble - 0.05, T.half + nibble + 0.05, Math.abs(d));
  // Near the viewer the gravel is one band with a few scraps of turf in it. The first solid patch lies 35 m
  // ahead, and a thin broken strip runs on from there.
  const near = Math.max(0.5 * patch(z, 16.5, 2.6), 0.6 * patch(z, 26, 3), patch(z, 35, 4));
  const strip = smoothstep(38, 46, -z) * smoothstep(0.3, 0.55, strip1(z * 0.3 + 12.0, 71.0)) * 0.6;
  const patches = Math.max(near, strip);
  const middle = 1 - smoothstep(0.08, 0.26, Math.abs(d - 0.1) + nibble);
  return body * (1 - middle * patches) * (1 - smoothstep(140, 165, -z));
}

// Ground height above the water at (x, z). Multiply positive values by uGroundScale in shaders.
export function groundHeight(x, z) {
  const wob = shoreWobble(x, z);
  const inMill = millDistance(x, z, wob);
  let h = shore(inMill, LEVELS.leftBank);
  // Tussocks along the water's edge of the mill land, up to 35 cm high, so its outline and its mirror
  // image are uneven.
  if (inMill > 0 && inMill < 3.5) h += 0.36 * smoothstep(0.35, 0.85, tussock2(x * 0.7 + 81.0, z * 0.7 + 12.0)) * smoothstep(0, 0.45, inMill) * (1 - smoothstep(1.2, 3.5, inMill));
  // South shore of the basin, behind and left of the camera.
  h = Math.max(h, shore(Math.min(z - LAYOUT.basinSouthShoreZ, LAYOUT.dike.xWater - x) + wob * 0.6, LEVELS.leftBank));
  // Field east of the right ditch.
  const { near, far } = ditchEdges(z);
  // Its near part is cut steeper and carries a low uneven rim, which the water mirrors as a dark band. Farther on
  // the meadow slopes gently to the water, or its mirror image would hide all of the narrow ditch.
  const inland = x - far;
  let field = shore(inland, LEVELS.field, 1.1 + 4.9 * smoothstep(98, 116, -z));
  if (inland > 0 && inland < 6) field += (0.03 + 0.13 * rim1(z * 0.21 + 15.0, 57.0)) * smoothstep(0, 0.7, inland) * (1 - smoothstep(1.2, 6, inland)) * smoothstep(-112, -96, z);
  h = Math.max(h, field);
  const dk = dike(x, z, near, wob);
  const onDike = dk > h;
  h = Math.max(h, dk);
  // Gentle relief on open land, none on the dike so the path stays put.
  if (h > 0.15 && !onDike) h += (land1(x * 0.06 + 5.0, z * 0.06 + 9.0) - 0.5) * 0.12 * smoothstep(0.15, 0.4, h);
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

// True only where all the land within 3 m of (x, z) surely stands higher than 5 cm above the water: well
// inside the mill land, or well into the field east of the ditch. Anything else may be either.
// (The mill land's waterline wanders less than 5 m from its outline, and 1.4 m past it the bank is 29 cm
// high; the ditch's far edge lies west of x = 13.5.)
export function surelyDry(x, z) {
  return x > 22 || outlineDistance(x, z) > 9.5;
}
