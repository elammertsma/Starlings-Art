// Tiling 3D noise for the volumetric clouds, generated from a seed in a compact JS loop.
// One RGBA8 volume holding four independent Perlin fBm fields (soft, irregular, no cell pattern).
// The cloud shader looks it up at three sizes, stretched a little along the rolls, and
// reads a different channel for each deck:
//   R  cells 4 + 8 + 16 per tile
//   G  cells 4 + 8 + 16 per tile
//   B  cells 3 + 6 + 12 per tile
//   A  cells 5 + 10 + 15 per tile
// Every channel is scaled to a mean of 0.5 and a standard deviation of 0.15, so the shader's
// thresholds mean the same thing for each. Everything wraps, so the texture repeats without seams.
// Takes a few hundred milliseconds.

function perlinTable(F, rnd) {
  // Random unit gradients on an F^3 lattice (wrapping).
  const g = new Float32Array(F * F * F * 3);
  for (let i = 0; i < F * F * F; i++) {
    const z = rnd() * 2 - 1;
    const a = rnd() * Math.PI * 2;
    const r = Math.sqrt(1 - z * z);
    g[i * 3] = r * Math.cos(a);
    g[i * 3 + 1] = r * Math.sin(a);
    g[i * 3 + 2] = z;
  }
  return g;
}

// Fills out[] (N^3 floats) with tiling Perlin noise of F cells per tile, about -1..1, times amp (added).
function addPerlin(out, N, F, amp, rnd) {
  const g = perlinTable(F, rnd);
  const inv = F / N;
  const fade = new Float32Array(N);
  const cell = new Int32Array(N);
  const frac = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const x = (i + 0.5) * inv;
    const c = Math.floor(x);
    const f = x - c;
    cell[i] = c % F;
    frac[i] = f;
    fade[i] = f * f * f * (f * (f * 6 - 15) + 10);
  }
  let o = 0;
  for (let z = 0; z < N; z++) {
    const z0 = cell[z], z1 = (z0 + 1) % F, fz = frac[z], wz = fade[z];
    for (let y = 0; y < N; y++) {
      const y0 = cell[y], y1 = (y0 + 1) % F, fy = frac[y], wy = fade[y];
      const b00 = (z0 * F + y0) * F, b01 = (z0 * F + y1) * F, b10 = (z1 * F + y0) * F, b11 = (z1 * F + y1) * F;
      for (let x = 0; x < N; x++, o++) {
        const x0 = cell[x], x1 = (x0 + 1) % F, fx = frac[x], wx = fade[x];
        let i;
        i = (b00 + x0) * 3; const n000 = g[i] * fx + g[i + 1] * fy + g[i + 2] * fz;
        i = (b00 + x1) * 3; const n100 = g[i] * (fx - 1) + g[i + 1] * fy + g[i + 2] * fz;
        i = (b01 + x0) * 3; const n010 = g[i] * fx + g[i + 1] * (fy - 1) + g[i + 2] * fz;
        i = (b01 + x1) * 3; const n110 = g[i] * (fx - 1) + g[i + 1] * (fy - 1) + g[i + 2] * fz;
        i = (b10 + x0) * 3; const n001 = g[i] * fx + g[i + 1] * fy + g[i + 2] * (fz - 1);
        i = (b10 + x1) * 3; const n101 = g[i] * (fx - 1) + g[i + 1] * fy + g[i + 2] * (fz - 1);
        i = (b11 + x0) * 3; const n011 = g[i] * fx + g[i + 1] * (fy - 1) + g[i + 2] * (fz - 1);
        i = (b11 + x1) * 3; const n111 = g[i] * (fx - 1) + g[i + 1] * (fy - 1) + g[i + 2] * (fz - 1);
        const a = n000 + (n100 - n000) * wx;
        const b = n010 + (n110 - n010) * wx;
        const c = n001 + (n101 - n001) * wx;
        const d = n011 + (n111 - n011) * wx;
        const e = a + (b - a) * wy;
        const f = c + (d - c) * wy;
        out[o] += (e + (f - e) * wz) * amp * 1.55;
      }
    }
  }
}

const sat = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

// Writes field[] into one channel of data[] as bytes, scaled to mean 0.5 and standard deviation 0.15.
function writeChannel(data, channel, field) {
  const n = field.length;
  let sum = 0;
  let sq = 0;
  for (let i = 0; i < n; i++) {
    sum += field[i];
    sq += field[i] * field[i];
  }
  const mean = sum / n;
  const gain = 0.15 / Math.sqrt(sq / n - mean * mean);
  for (let i = 0; i < n; i++) data[i * 4 + channel] = Math.round(sat(0.5 + (field[i] - mean) * gain) * 255);
}

// Returns { data: Uint8Array(N^3 * 4), size: N }. rnd is a seeded stream (ctx.rng('...')).
export function buildCloudNoise(rnd, N = 64) {
  const n3 = N * N * N;
  const data = new Uint8Array(n3 * 4);
  const field = new Float32Array(n3);
  const CELLS = [[4, 8, 16], [4, 8, 16], [3, 6, 12], [5, 10, 15]];
  for (let channel = 0; channel < 4; channel++) {
    field.fill(0);
    const [c0, c1, c2] = CELLS[channel];
    addPerlin(field, N, c0, 0.5, rnd);
    addPerlin(field, N, c1, 0.3, rnd);
    addPerlin(field, N, c2, 0.2, rnd);
    writeChannel(data, channel, field);
  }
  return { data, size: N };
}
