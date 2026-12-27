// The flat's small relief, drawn once into five square pictures that repeat without a seam:
//   hummock the flat's gentle unevenness, a hand to a stride wide: the low swells whose hollows
//           hold the last water as puddles,
//   ripple  the ripple marks the tide leaves in the sand: long wavy crests, steeper on one side,
//           that fork and fade in patches,
//   lumps   what lies on the sand: worm casts (coiled mounds), shells and pebbles, in loose groups,
//   wave    the small wind ripples on standing water,
//   streak  level dashes many times wider than high: the sand's hollows as seen from this low,
//   grain   blots a few pixels wide, no two alike: which of the puddles too small to draw one by
//           one are full (its blue only; see the glitter in flat/shaders.js).
// Each picture holds, per pixel: its slope across and along (red, green; KIND.k slopes of the
// picture's own height over its own width count as 1), its height 0..1 (blue), and the square of
// that slope (alpha). Read small and far away, red and green average out to the mean slope, and
// alpha minus their square is then how much the slopes in that pixel differ: its roughness.
// Nothing is downloaded: the driver draws them in a few milliseconds while the scene is built.

const VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

const COMMON = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTexel;
float hash1(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec3 hash3(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yzz) * p3.zyx);
}
// Value noise that repeats after 'period' cells.
float pnoise(vec2 p, float period) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash1(mod(i, period));
  float b = hash1(mod(i + vec2(1.0, 0.0), period));
  float c = hash1(mod(i + vec2(0.0, 1.0), period));
  float d = hash1(mod(i + vec2(1.0, 1.0), period));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float pfbm(vec2 p, float period) {
  return 0.57 * pnoise(p, period) + 0.29 * pnoise(p * 2.0 + 5.3, period * 2.0) + 0.14 * pnoise(p * 4.0 + 9.1, period * 4.0);
}
float height(vec2 uv);
void main() {
  float e = uTexel;
  float h = height(vUv);
  vec2 s = vec2(height(vUv + vec2(e, 0.0)) - height(vUv - vec2(e, 0.0)), height(vUv + vec2(0.0, e)) - height(vUv - vec2(0.0, e))) / (2.0 * e) * SLOPE_K;
  s = clamp(s, -1.0, 1.0);
  gl_FragColor = vec4(s * 0.5 + 0.5, h, min(dot(s, s), 1.0));
}`;

const RIPPLE = /* glsl */ `
#define SLOPE_K (1.0 / 60.0)
${COMMON}
float height(vec2 uv) {
  float w1 = pfbm(uv * 3.0, 3.0) - 0.5;
  float w2 = pfbm(uv * 7.0 + 3.1, 7.0) - 0.5;
  // Eighteen crests to the picture, bent by the larger noise so that they wander, fork and merge.
  float ph = uv.y * 18.0 + 5.5 * w1 + 1.6 * w2 + 0.3 * sin(6.2832 * (uv.x * 4.0 + w2));
  float s = sin(6.2832 * ph + 0.55 * sin(6.2832 * ph));
  float h = pow(0.5 + 0.5 * s, 1.3);
  // In patches the marks are fainter, where the last of the water smoothed them.
  float amp = 0.25 + 0.75 * smoothstep(0.3, 0.62, pfbm(uv * 5.0 + 7.7, 5.0)) * (0.55 + 0.45 * smoothstep(0.35, 0.6, pnoise(uv * 13.0 + 1.9, 13.0)));
  h = 0.42 + (h - 0.42) * amp;
  h += 0.07 * (pfbm(uv * 40.0, 40.0) - 0.5) + 0.03 * (hash1(floor(uv / uTexel)) - 0.5);
  return clamp(h, 0.0, 1.0);
}`;

const LUMPS = /* glsl */ `
#define SLOPE_K (1.0 / 60.0)
${COMMON}
const float G = 9.0;
float height(vec2 uv) {
  vec2 g = uv * G;
  vec2 ci = floor(g);
  float h = 0.0;
  // Whole stretches of the picture are bare: casts and shells come in loose groups.
  float crowd = smoothstep(0.38, 0.6, pfbm(uv * 3.0 + 1.7, 3.0));
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 c = ci + vec2(float(i), float(j));
      vec2 cw = mod(c, G);
      vec3 r = hash3(cw + 3.7);
      vec3 r2 = hash3(cw + 41.3);
      float present = step(1.0 - (0.2 + 0.6 * crowd), r2.x);
      vec2 d = g - (c + 0.25 + 0.5 * r.xy);
      // A cast is a little heap of coiled sand, wider than high and never round.
      float rad = mix(0.13, 0.36, r.z * r.z);
      float turn = r2.y * 6.2832;
      d = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * d;
      d.x *= mix(0.65, 1.0, r2.z);
      float rr = length(d) / rad;
      float bump = 1.0 - smoothstep(0.0, 1.0, rr);
      bump = bump * bump * (3.0 - 2.0 * bump);
      float coil = 0.72 + 0.28 * sin(atan(d.y, d.x) * 3.0 + rr * 8.0 + r.x * 20.0);
      h = max(h, present * bump * coil * mix(0.45, 1.0, r.y));
    }
  }
  // Grit between them.
  h = h * 0.9 + 0.1 * pfbm(uv * 30.0, 30.0) * (0.4 + 0.6 * crowd);
  return clamp(h, 0.0, 1.0);
}`;

const WAVE = /* glsl */ `
#define SLOPE_K (1.0 / 40.0)
${COMMON}
float height(vec2 uv) {
  // Short crossing wave trains, bent by noise so that no line runs straight across the picture.
  vec2 w = uv + 0.035 * vec2(pfbm(uv * 4.0, 4.0), pfbm(uv * 4.0 + 2.9, 4.0));
  float h = 0.30 * sin(6.2832 * (5.0 * w.x + 2.0 * w.y))
    + 0.24 * sin(6.2832 * (-3.0 * w.x + 7.0 * w.y) + 1.3)
    + 0.18 * sin(6.2832 * (9.0 * w.x - 4.0 * w.y) + 4.1)
    + 0.13 * sin(6.2832 * (13.0 * w.x + 6.0 * w.y) + 2.2)
    + 0.30 * (pfbm(uv * 12.0, 12.0) - 0.5);
  return clamp(0.5 + 0.45 * h, 0.0, 1.0);
}`;

const HUMMOCK = /* glsl */ `
#define SLOPE_K (1.0 / 24.0)
${COMMON}
float height(vec2 uv) {
  vec2 w = uv + 0.05 * vec2(pfbm(uv * 3.0, 3.0), pfbm(uv * 3.0 + 4.1, 3.0));
  float n = 0.5 * pnoise(w * 5.0, 5.0) + 0.3 * pnoise(w * 11.0 + 2.3, 11.0) + 0.2 * pnoise(w * 23.0 + 7.1, 23.0);
  // Hollows are flat-floored and swells rounded.
  return clamp(smoothstep(0.2, 0.8, n), 0.0, 1.0);
}`;

const GRAIN = /* glsl */ `
#define SLOPE_K (1.0 / 40.0)
${COMMON}
float height(vec2 uv) {
  vec2 w = uv + 0.012 * vec2(pnoise(uv * 16.0, 16.0), pnoise(uv * 16.0 + 6.3, 16.0));
  float n = 0.62 * pnoise(w * 42.0, 42.0) + 0.38 * pnoise(w * 97.0 + 3.7, 97.0);
  // Spread evenly over 0..1: as many blots under any level as that level says.
  return clamp((n - 0.5) * 2.6 + 0.5, 0.0, 1.0);
}`;

// Streaks: what the sand's hollows look like from a hand over it, level dashes many times wider
// than high. A picture of its own, so that it is read at about its own size both ways; a round
// blot stretched that far in the lookup shows its pixels as bars.
const STREAK = /* glsl */ `
#define SLOPE_K (1.0 / 40.0)
${COMMON}
// Value noise that repeats after 'period' cells, another count each way.
float pnoise2(vec2 p, vec2 period) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash1(mod(i, period));
  float b = hash1(mod(i + vec2(1.0, 0.0), period));
  float c = hash1(mod(i + vec2(0.0, 1.0), period));
  float d = hash1(mod(i + vec2(1.0, 1.0), period));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float height(vec2 uv) {
  // Bent a little, so that no streak is ruled.
  vec2 w = uv + vec2(0.02, 0.004) * (vec2(pnoise(uv * 8.0, 8.0), pnoise(uv * 8.0 + 4.1, 8.0)) - 0.5);
  float n = pnoise2(w * vec2(16.0, 128.0), vec2(16.0, 128.0));
  // A finer layer where the picture has the pixels for it.
  if (uTexel < 0.003) n = 0.65 * n + 0.35 * pnoise2(w * vec2(24.0, 192.0) + 3.7, vec2(24.0, 192.0));
  // Spread evenly over 0..1: as many streaks under any level as that level says.
  return clamp((n - 0.5) * 2.4 + 0.5, 0.0, 1.0);
}`;

// k: the slope that is stored as 1, in heights of the picture per width of the picture.
export const KINDS = {
  hummock: { frag: HUMMOCK, k: 24 },
  ripple: { frag: RIPPLE, k: 60, crests: 18 },
  lumps: { frag: LUMPS, k: 60 },
  wave: { frag: WAVE, k: 40 },
  grain: { frag: GRAIN, k: 40 },
  streak: { frag: STREAK, k: 40 },
};

// Draws the pictures, each `size` pixels a side (the smooth ones 256 at most). Returns { hummock, ripple, lumps, wave, grain, streak, dispose }.
export function bakeDetail(ctx, size, anisotropy) {
  const { THREE, renderer } = ctx;
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), null);
  quad.frustumCulled = false;
  const scene = new THREE.Scene();
  scene.add(quad);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const prev = renderer.getRenderTarget();
  const out = {};
  for (const name of Object.keys(KINDS)) {
    // (The streaks are 128 to the picture's height: they need all of 512 on every level.)
    const n = name === 'wave' || name === 'hummock' ? Math.min(size, 256) : name === 'streak' ? 512 : size;
    const rt = new THREE.WebGLRenderTarget(n, n, { type: THREE.UnsignedByteType, format: THREE.RGBAFormat, depthBuffer: false, stencilBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy, colorSpace: THREE.NoColorSpace });
    rt.texture.name = `waddenzee ${name}`;
    const material = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: KINDS[name].frag, uniforms: { uTexel: { value: 1 / n } }, depthTest: false, depthWrite: false, toneMapped: false });
    quad.material = material;
    renderer.setRenderTarget(rt);
    renderer.render(scene, cam);
    material.dispose();
    out[name] = rt;
  }
  renderer.setRenderTarget(prev);
  quad.geometry.dispose();
  out.dispose = () => {
    for (const name of Object.keys(KINDS)) out[name].dispose();
  };
  return out;
}
