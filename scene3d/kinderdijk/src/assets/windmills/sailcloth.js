// The image a blade's lattice is drawn from: the grid of laths and cross bars, with the sailcloth spread
// over it. One rectangle a blade, in place of a beam for every bar.
//
// Across (u): from the trailing edge of the leading board (0) to just past the outer lath (1).
// Along (v): from the hub end of the lattice (0) to the tip (1).
//
// The cloth lies on the front of the grid, as a miller sets it: from the board to just short of the
// outer lath, so the stock and its boards stay bare, and from a little short of the tip back toward the
// hub. Its hub end is the hooked one: the corner at the outer lath is hauled in toward the axle and ends
// in a point, and the edge sweeps from there in a hollow curve back out to the board.
//
// Four numbers a pixel:
//   r  shade: how light the surface is against its own color (weave, seams, dirt, the hollows between bars)
//   g  1 on cloth, 0 on bare wood
//   b  how much of the light behind comes through: nothing through wood, most through a single layer of
//      cloth, less through a hem or a seam, and little where a bar or a lath lies right behind the cloth.
//      This is what draws the grid's shadow on a sail the low sun stands behind.
//   a  1 where there is anything, 0 in the open squares of the grid
const { PI, sin, cos, min, max, abs, floor, sqrt, pow } = Math;
const clamp = (x, a, b) => min(b, max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

// What the rectangle covers on a blade, m: shared with the builder that lays it out (windmills/parts.js).
export const SAIL = {
  from: -0.05, // start along the blade, before the lattice's own start r0
  past: 0.03, // end, past the tip
  over: 1.045, // the rectangle's outer edge, as a share of the way from the board to the outer lath
};

// width, height: pixels. length: the lattice's length (m), wide: its mean width (m), bars: cross bars.
export function makeSailImage({ width = 256, height = 2048, length = 11.9, wide = 2.1, bars = 32, rnd = Math.random, worn = 1 } = {}) {
  const data = new Uint8Array(width * height * 4);
  const mPerU = wide * SAIL.over; // meters across the rectangle
  const mPerV = length + SAIL.past - SAIL.from;
  const outer = 1 / SAIL.over; // u of the outer lath
  const v0 = -SAIL.from / mPerV; // v of the lattice's start
  const v1 = 1 - SAIL.past / mPerV; // v of the tip

  // Value noise for dirt and weave, repeatable.
  const N = 64; // a power of two
  const grid = Float32Array.from({ length: N * N }, () => rnd());
  const noise = (x, y) => {
    const xi = floor(x), yi = floor(y), fx = x - xi, fy = y - yi;
    const x0 = xi & (N - 1), x1 = (xi + 1) & (N - 1), y0 = (yi & (N - 1)) * N, y1 = ((yi + 1) & (N - 1)) * N;
    const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    return lerp(lerp(grid[y0 + x0], grid[y0 + x1], sx), lerp(grid[y1 + x0], grid[y1 + x1], sx), sy);
  };

  // The grid. Three long laths (the outer one is the lattice's edge) and the cross bars, hand made:
  // not quite evenly spaced nor equally thick, and none quite square to the stock.
  const laths = [1 / 3, 2 / 3, 1].map((f, i) => ({ u: f * outer, w: (0.07 * (i === 2 ? 1.1 : 0.9 + 0.3 * rnd())) / mPerU, bow: 0.012 * worn * (rnd() - 0.5), ph: rnd() * 6 }));
  const cross = Array.from({ length: bars }, (_, i) => {
    const edge = i === 0 || i === bars - 1;
    return {
      v: lerp(v0 + 0.004, v1 - 0.003, i / (bars - 1)) + (edge ? 0 : (worn * (rnd() - 0.5) * 0.12) / mPerV),
      w: (0.064 * (0.75 + 0.5 * rnd())) / mPerV,
      tilt: (worn * (rnd() - 0.5) * 0.09) / mPerV, // rise across the blade
      over: outer + (0.02 + rnd() * 0.05) / mPerU, // how far the end sticks out past the outer lath
    };
  });

  // The cloth's outline. Outer long edge: just inside the outer lath, drawn out a little at each tie.
  const clothU = 0.905 * outer;
  const tipR = length - 0.5; // meters from the lattice's start to the cloth's tip corners
  const hubA = 1.75; // the corner at the board
  const hubC = 0.62; // the hooked corner at the outer edge, hauled in toward the axle
  const hubB = 2.45; // how far the hollow edge between them is drawn out toward the tip
  const hubEdge = (t) => {
    // Quadratic curve from the board (t 0) to the hook (t 1), in meters along the blade.
    const s = (1.1 - sqrt(max(0, 1.21 - 0.4 * t))) / 0.2;
    return (1 - s) * (1 - s) * hubA + 2 * s * (1 - s) * hubB + s * s * hubC;
  };
  const tipEdge = (t) => tipR - 0.16 * sin(PI * t); // the tip end sags in between its two ties
  const seams = [0.31, 0.62].map((f) => f * clothU); // the cloth is sewn from three long widths

  // The cloth's two ends, per column.
  const ends = Array.from({ length: width }, (_, x) => {
    const t = clamp((x + 0.5) / width / clothU, 0, 1);
    return { hub: hubEdge(t), tip: tipEdge(t) };
  });

  for (let y = 0; y < height; y++) {
    const v = (y + 0.5) / height;
    const m = (v - v0) * mPerV; // meters along the lattice
    // Only the bars that reach this row, their shadow included.
    const near = cross.filter((c) => (abs(v - c.v) - abs(c.tilt) * 0.5) * height < c.w * height * 0.95 + 3);
    const scallop = 0.006 * outer * (0.5 + 0.5 * cos(v * height * (2 * PI) / (height / 16))); // ties every other bar
    for (let x = 0; x < width; x++) {
      const u = (x + 0.5) / width;
      // Wood: distance to the nearest lath and bar, in pixels, for a soft one pixel edge.
      let wood = 0;
      let behind = 0; // how close a bar or lath lies, for its shadow through the cloth
      if (v >= v0 - 0.002 && v <= v1 + 0.004) {
        for (const l of laths) {
          const d = abs(u - (l.u + l.bow * sin(v * 9 + l.ph))) * width;
          const half = (l.w * width) / 2;
          wood = max(wood, clamp(half - d + 0.5, 0, 1));
          behind = max(behind, 1 - smooth(half * 0.6, half * 1.9 + 1.5, d));
        }
        // The lath that runs along the board's edge: the cloth's first tie line.
        behind = max(behind, 1 - smooth(1.5, 5, u * width));
      }
      for (const c of near) {
        if (u > c.over) continue;
        const d = abs(v - (c.v + c.tilt * (u - 0.5))) * height;
        const half = (c.w * height) / 2;
        wood = max(wood, clamp(half - d + 0.5, 0, 1));
        behind = max(behind, 1 - smooth(half * 0.6, half * 1.9 + 2, d));
      }

      // Cloth: inside its outline, with a soft one pixel edge.
      const { hub, tip } = ends[x];
      const inU = clamp((clothU - scallop - u) * width + 0.5, 0, 1);
      const inHub = clamp(((m - hub) / mPerV) * height + 0.5, 0, 1);
      const inTip = clamp(((tip - m) / mPerV) * height + 0.5, 0, 1);
      const cloth = inU * inHub * inTip;

      // How far inside the cloth's edge, in meters: the hem is a doubled strip all around.
      const toEdge = min((clothU - scallop - u) * mPerU, u * mPerU + 0.03, m - hub, tip - m);
      const hem = 1 - smooth(0.035, 0.06, toEdge);
      let seam = 0;
      for (const s of seams) seam = max(seam, 1 - smooth(0.012, 0.028, abs(u - s) * mPerU));

      // Shade. Cloth: a fine weave, long soft stains, and a hollow between each pair of bars where the
      // wind has stretched it. Wood: the grain's unevenness.
      const weave = 0.985 + 0.03 * (noise(x * 0.9, y * 0.9) - 0.5) + 0.012 * (((x >> 1) + (y >> 1)) % 2);
      const stain = 0.86 + 0.14 * smooth(0.15, 0.75, noise(u * 5.5 + 3.1, v * 14 + 1.7) * 0.6 + noise(u * 1.9, v * 46) * 0.4);
      const grime = 1 - 0.16 * (1 - smooth(0, 0.9, m - hub)) - 0.07 * (1 - smooth(0, 0.25, toEdge));
      const hollow = 1 - 0.05 * behind;
      const clothShade = weave * stain * grime * hollow * (1 - 0.07 * seam) * (1 - 0.05 * hem);
      const woodShade = 0.8 + 0.4 * noise(u * 40 + 9, v * 300 + 5);

      // Light through: a single layer lets most of it through, unevenly; the doubled hem and seams less;
      // a bar pressed against the back of the cloth leaves its shadow.
      const thin = 0.78 + 0.22 * noise(u * 9 + 7, v * 60 + 2);
      const through = cloth * thin * stain * (1 - 0.45 * hem) * (1 - 0.4 * seam) * (1 - 0.72 * behind);

      const i = (y * width + x) * 4;
      const cover = max(cloth, wood);
      data[i] = clamp(lerp(woodShade, clothShade, cloth), 0, 1) * 255;
      data[i + 1] = cloth * 255;
      data[i + 2] = clamp(through, 0, 1) * 255;
      data[i + 3] = cover * 255;
    }
  }
  return { data, width, height };
}
