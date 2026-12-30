// Sky, volumetric clouds and the environment light.
//
// What is drawn:
//   1. Cloud march (off screen, reduced resolution): the cloud slab is ray marched for the main
//      camera with jittered steps. See sky/clouds.glsl.js for the density field and the lighting.
//   2. Resolve: the march is blended into a history buffer. While nothing moves the frames are
//      averaged exactly; in the live loop only a quarter or a sixteenth of the pixels are marched each frame and
//      the history is reprojected when the camera turns.
//   3. Sky mesh (in the scene, drawn first, behind everything): clear-sky gradient at full
//      resolution plus the cloud buffer, upscaled with a smooth bicubic filter. Any camera can draw
//      it: the cloud buffer is looked up by projecting the pixel's world direction with the main
//      camera, and fades to the clear sky outside the main view.
//   4. Environment light: a small cube render of the sky with a cheap version of the clouds,
//      filtered with PMREM into scene.environment.
import { buildCloudNoise } from './sky/noise.js';
import { CLOUD_GLSL } from './sky/clouds.glsl.js';

const FRAMES_FROZEN = 8; // jittered marches averaged for a frozen frame
const FRAMES_PAUSED = 32; // marches averaged in the live loop while nothing moves

const QUAD_VERT = /* glsl */ `
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

// View ray from the projection matrix's x/y terms only, so it also works with the oblique near
// plane the water reflection uses.
const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`;

const NOISE_GLSL = /* glsl */ `
float kdIGN(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}`;

const MARCH_FRAG = /* glsl */ `
#include <kd_shared_pars>
${CLOUD_GLSL}
${NOISE_GLSL}
uniform mat3 uCamBasis;   // camera right, up, back in world space
uniform vec4 uProjInv;    // 1 / P[0][0], 1 / P[1][1], P[2][0], P[2][1]
uniform vec3 uCamPosKm;
uniform vec2 uBufRes;     // size of the full cloud buffer
uniform vec3 uPixel;      // x: buffer pixels per march pixel, yz: position of the sample inside that cell
uniform float uSeq;       // per-frame offset for the ray jitter
uniform int uSteps;       // ray steps
void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  vec2 ndc = (cell * uPixel.x + uPixel.yz) / uBufRes * 2.0 - 1.0;
  vec3 vd = vec3((ndc.x + uProjInv.z) * uProjInv.x, (ndc.y + uProjInv.w) * uProjInv.y, -1.0);
  vec3 rd = normalize(uCamBasis * vd);
  gl_FragColor = kdMarchClouds(uCamPosKm, rd, fract(kdIGN(cell) + uSeq), uSteps);
}`;

const RESOLVE_FRAG = /* glsl */ `
uniform sampler2D tMarch;
uniform sampler2D tHistory;
uniform vec2 uBufRes;
uniform vec2 uMarchRes;
uniform vec3 uPixel;      // x: buffer pixels per march pixel, yz: which pixel of each cell was marched
uniform vec3 uBlend;      // x: weight of a fresh sample, y: weight of the upsampled march elsewhere, z: 1 = nothing moved
uniform mat3 uCamBasis;
uniform vec4 uProjInv;
uniform mat4 uPrevVP;
uniform vec3 uTravel;     // xy: how far the sheet's cloud traveled since the last frame (km, world x and z), z: the sheet's height (km)
// A sharp (Catmull-Rom) lookup of the history. The history is looked up between its pixels on every
// frame in which camera or cloud moves, and plain bilinear lookups, repeated, blur it away. The result
// is held within the four nearest pixels, so the sharp filter cannot ring.
vec4 kdHistory(vec2 uv) {
  vec2 p = uv * uBufRes;
  vec2 c = floor(p - 0.5) + 0.5;
  vec2 f = p - c;
  vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
  vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));
  vec2 w3 = f * f * (-0.5 + 0.5 * f);
  vec2 w12 = w1 + w2;
  vec2 t0 = (c - 1.0) / uBufRes;
  vec2 t3 = (c + 2.0) / uBufRes;
  vec2 t12 = (c + w2 / w12) / uBufRes;
  vec4 r = (texture2D(tHistory, vec2(t0.x, t0.y)) * w0.x + texture2D(tHistory, vec2(t12.x, t0.y)) * w12.x + texture2D(tHistory, vec2(t3.x, t0.y)) * w3.x) * w0.y
    + (texture2D(tHistory, vec2(t0.x, t12.y)) * w0.x + texture2D(tHistory, vec2(t12.x, t12.y)) * w12.x + texture2D(tHistory, vec2(t3.x, t12.y)) * w3.x) * w12.y
    + (texture2D(tHistory, vec2(t0.x, t3.y)) * w0.x + texture2D(tHistory, vec2(t12.x, t3.y)) * w12.x + texture2D(tHistory, vec2(t3.x, t3.y)) * w3.x) * w3.y;
  ivec2 top = ivec2(uBufRes) - 1;
  ivec2 lo = clamp(ivec2(c), ivec2(0), top);
  ivec2 hi = min(lo + 1, top);
  vec4 a = texelFetch(tHistory, lo, 0);
  vec4 b = texelFetch(tHistory, ivec2(hi.x, lo.y), 0);
  vec4 d = texelFetch(tHistory, ivec2(lo.x, hi.y), 0);
  vec4 e = texelFetch(tHistory, hi, 0);
  return clamp(r, min(min(a, b), min(d, e)), max(max(a, b), max(d, e)));
}
void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  vec4 hist;
  float valid = 1.0;
  if (uBlend.z > 0.5) {
    hist = texelFetch(tHistory, ivec2(cell), 0);
  } else {
    // Clouds are kilometers away, so the camera's own position does not matter. But the cloud seen
    // along this ray stood a little upwind one frame ago: follow it there, taking the sheet's
    // underside on the round earth as its height. Without this, the average over many frames
    // draws every moving cloud out along the wind. (The loose cloud under the sheet is lower and
    // slower by about the same ratio, so it crosses the picture at nearly the same rate.)
    vec2 ndc = gl_FragCoord.xy / uBufRes * 2.0 - 1.0;
    vec3 rd = normalize(uCamBasis * vec3((ndc.x + uProjInv.z) * uProjInv.x, (ndc.y + uProjInv.w) * uProjInv.y, -1.0));
    float y = max(rd.y, 0.0);
    float far = 6371.0 * (sqrt(y * y + uTravel.z / 3185.5) - y);
    vec4 c = uPrevVP * vec4(rd * far - vec3(uTravel.x, 0.0, uTravel.y), 0.0);
    vec2 uv = c.xy / max(c.w, 1e-5) * 0.5 + 0.5;
    valid = (c.w > 0.0 && uv.x > 0.0 && uv.y > 0.0 && uv.x < 1.0 && uv.y < 1.0) ? 1.0 : 0.0;
    hist = kdHistory(clamp(uv, 0.0, 1.0));
  }
  vec2 rel = cell - uPixel.yz;
  bool mine = uPixel.x < 1.5 || (mod(rel.x, uPixel.x) < 0.5 && mod(rel.y, uPixel.x) < 0.5);
  vec4 cur = texture2D(tMarch, ((rel) / uPixel.x + 0.5) / uMarchRes);
  float a = mix(1.0, mine ? uBlend.x : uBlend.y, valid);
  gl_FragColor = mix(hist, cur, a);
}`;

const BICUBIC_GLSL = /* glsl */ `
// Smooth (B-spline) bicubic lookup with four bilinear taps: no blocks, no ringing.
vec4 kdBicubic(sampler2D tex, vec2 uv, vec2 res) {
  vec2 st = uv * res - 0.5;
  vec2 f = fract(st);
  vec2 i = st - f;
  vec2 f2 = f * f;
  vec2 f3 = f2 * f;
  vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0;
  vec2 w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0;
  vec2 w2 = (1.0 + 3.0 * f + 3.0 * f2 - 3.0 * f3) / 6.0;
  vec2 w3 = f3 / 6.0;
  vec2 g0 = w0 + w1;
  vec2 g1 = w2 + w3;
  vec2 h0 = (i - 0.5 + w1 / g0) / res;
  vec2 h1 = (i + 1.5 + w3 / g1) / res;
  return (texture2D(tex, vec2(h0.x, h0.y)) * g0.x + texture2D(tex, vec2(h1.x, h0.y)) * g1.x) * g0.y
       + (texture2D(tex, vec2(h0.x, h1.y)) * g0.x + texture2D(tex, vec2(h1.x, h1.y)) * g1.x) * g1.y;
}`;

const SKY_FRAG = /* glsl */ `
#include <kd_shared_pars>
#include <kd_atmosphere>
${BICUBIC_GLSL}
uniform sampler2D tClouds;
uniform vec3 uCloudTex;   // xy: cloud buffer size, z: 1 when there are clouds to draw
uniform mat4 uMainVP;     // the main camera's view-projection
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  vec3 col = kdAtmosphere(d);
  // The sun's disc and a tight halo, only once the slider lifts it over the horizon.
  float sd = dot(d, uSunDir);
  float up = smoothstep(-0.012, 0.004, uSunDir.y) * step(0.0, d.y);
  col += uSunColor * up * (60.0 * smoothstep(0.999955, 0.99998, sd) + 0.9 * pow(max(sd, 0.0), 900.0) + 0.12 * pow(max(sd, 0.0), 60.0));
  if (uCloudTex.z > 0.5) {
    // Any camera: find this direction in the main camera's cloud buffer.
    vec4 c = uMainVP * vec4(d, 0.0);
    if (c.w > 1e-4) {
      vec2 uv = c.xy / c.w * 0.5 + 0.5;
      vec2 o = max(-uv, uv - 1.0);
      float outside = max(max(o.x, o.y), 0.0);
      if (outside < 0.1) {
        vec2 hp = 0.5 / uCloudTex.xy;
        vec4 cl = kdBicubic(tClouds, clamp(uv, hp, 1.0 - hp), uCloudTex.xy);
        float fade = 1.0 - smoothstep(0.0, 0.1, outside);
        col = mix(col, col * cl.a + cl.rgb, fade);
      }
    }
  }
  gl_FragColor = vec4(kdHazeSky(col, d), 1.0);
}`;

const envFrag = (withClouds) => /* glsl */ `
#define KD_CLOUDS_CHEAP
#include <kd_shared_pars>
#include <kd_atmosphere>
${withClouds ? CLOUD_GLSL : ''}
${NOISE_GLSL}
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  vec3 col = kdAtmosphere(d);
  ${withClouds ? `
  if (d.y > 0.0) {
    float j = kdIGN(floor(gl_FragCoord.xy));
    vec4 c = kdMarchClouds(vec3(0.0, 0.003, 0.0), d, j, 14);
    col = col * c.a + c.rgb;
  }` : ''}
  // In the environment map the lower half is dark ground, not sky.
  col = mix(col, vec3(0.012, 0.010, 0.008), smoothstep(0.0, -0.12, d.y));
  gl_FragColor = vec4(col, 1.0);
}`;

function halton(i, b) {
  let f = 1;
  let r = 0;
  while (i > 0) {
    f /= b;
    r += f * (i % b);
    i = Math.floor(i / b);
  }
  return r;
}

export async function create(ctx) {
  const { THREE, scene, renderer, uniforms, params } = ctx;
  const cloudsOn = ctx.options.clouds !== '0';

  // --- Cloud parameters ---------------------------------------------------------
  const cu = {
    tCloudNoise: { value: null },
    uCloudA: { value: new THREE.Vector4(1.8, 2.4, 0.0, 5.0) },
    uCloudB: { value: new THREE.Vector4(1.0, 1.0, 0.1, 1.0) },
    uCloudC: { value: new THREE.Vector4(0, 0, 0, 1.0) },
    uCloudD: { value: new THREE.Vector4(0, -1, 0.014, 0) },
    uCloudE: { value: new THREE.Vector4(0, 0, 0, 0) },
    uCloudF: { value: new THREE.Vector4(0, 0, 0, 0) },
    uCloudG: { value: new THREE.Vector4(1, 1, 0, 0) },
  };
  const EXTINCTION = 5.0; // per km at density 1
  const touch = () => {
    ctx.envDirty = true;
  };
  const P = (def) => params.define({ tab: 'Sky', group: 'Clouds', ...def });
  P({ id: 'clouds.coverage', label: 'Cloud cover', min: 0, max: 1, step: 0.01, value: 0.5, onChange: (v) => ((cu.uCloudA.value.z = (v - 0.5) * 2.0), touch()) });
  P({ id: 'clouds.density', label: 'Cloud density', min: 0, max: 3, step: 0.01, value: 1, onChange: (v) => ((cu.uCloudA.value.w = EXTINCTION * v), touch()) });
  P({ id: 'clouds.scale', label: 'Cloud size', min: 0.4, max: 2.5, step: 0.01, value: 1, onChange: (v) => ((cu.uCloudB.value.x = 1 / v), touch()) });
  P({ id: 'clouds.detail', label: 'Wispy detail', min: 0, max: 2, step: 0.01, value: 1, onChange: (v) => (cu.uCloudB.value.y = v) });
  P({ id: 'clouds.softness', label: 'Edge softness', min: 0.04, max: 0.8, step: 0.01, value: 0.1, onChange: (v) => ((cu.uCloudB.value.z = v), touch()) });
  P({ id: 'clouds.height', label: 'Cloud height', unit: 'm', min: 800, max: 5000, step: 10, value: 1800, onChange: (v) => ((cu.uCloudA.value.x = v / 1000), touch()) });
  P({ id: 'clouds.thickness', label: 'Layer thickness', unit: 'm', min: 500, max: 4000, step: 10, value: 2400, onChange: (v) => ((cu.uCloudA.value.y = v / 1000), touch()) });
  P({ id: 'clouds.bandFade', label: 'Purple to orange: gradual (0 = hard line)', min: 0, max: 2, step: 0.01, value: 0.5, onChange: (v) => ((cu.uCloudG.value.x = 1 + 5 * v), (cu.uCloudG.value.y = 1 + Math.min(1, v / 0.15)), touch()) });
  P({ id: 'clouds.wispy', label: 'Wispiness (0 = banks of cloud, 1 = long thin streaks)', min: 0, max: 1, step: 0.01, value: 0, onChange: (v) => ((cu.uCloudG.value.z = v), touch()) });
  P({ id: 'clouds.farClear', label: 'Fewer clouds toward the horizon', min: 0, max: 1, step: 0.01, value: 0, onChange: (v) => ((cu.uCloudG.value.w = v), touch()) });
  P({ id: 'clouds.wisps', label: 'Pale smoke', min: 0, max: 2.4, step: 0.01, value: 1, onChange: (v) => ((cu.uCloudC.value.w = v), touch()) });
  // Motion. Only the cloud's texture travels; the coverage map and the light stay with the sky, so the
  // composition holds while the clouds pass through it (see kdCloudDensity).
  P({ id: 'clouds.drift', label: 'High cloud speed', unit: 'm/s', min: 0, max: 240, step: 0.5, value: 80 });
  P({ id: 'clouds.lowDrift', label: 'Low cloud speed', unit: 'm/s', min: 0, max: 240, step: 0.5, value: 44 });
  P({ id: 'clouds.evolve', label: 'Shape change', min: 0, max: 4, step: 0.01, value: 1 });
  // Quality tab: how finely and how often the clouds are worked out.
  const Q = (def) => params.define({ tab: 'Quality', order: 20, group: 'Clouds', ...def });
  Q({ id: 'clouds.steps', label: 'Cloud detail (steps along each ray)', min: 8, max: 128, step: 1, value: ctx.quality.cloudSteps, onChange: (v) => ctx.leveling() || (ctx.quality.cloudSteps = v) });
  Q({ id: 'quality.cloudScale', label: 'Cloud picture size', min: 0.2, max: 1, step: 0.05, value: ctx.quality.cloudScale, onChange: (v) => ctx.leveling() || ((ctx.quality.cloudScale = v), allocate()) });
  const SHARES = { 2: 'a quarter', 4: 'a sixteenth' };
  Q({ id: 'quality.cloudCell', label: 'Cloud pixels worked out at a time', type: 'select', value: SHARES[ctx.quality.cloudCell] || SHARES[2], options: Object.values(SHARES), onChange: (v) => ctx.leveling() || (ctx.quality.cloudCell = v === SHARES[4] ? 4 : 2) });
  Q({ id: 'quality.cloudEvery', label: 'Work out the clouds every (frames)', min: 1, max: 4, step: 1, value: ctx.quality.cloudEvery || 1, onChange: (v) => ctx.leveling() || (ctx.quality.cloudEvery = v) });
  // Alternative looks from Cycle 10, one switch each. All lost their blind checks against the Cycle 9 sky,
  // so they start at 0 (off); 1 is the builder's tuned strength.
  P({ id: 'clouds.deckCalm', label: 'Upper deck calm (0 = wispy)', min: 0, max: 1.35, step: 0.01, value: 0, onChange: (v) => ((cu.uCloudE.value.x = v), touch()) });
  P({ id: 'clouds.bandCore', label: 'Band hot core, dusky top, dusty right', min: 0, max: 1.5, step: 0.01, value: 0, onChange: (v) => ((cu.uCloudD.value.w = v), touch()) });
  P({ id: 'clouds.leftBank', label: 'Soft cloud bank, lower left', min: 0, max: 1, step: 0.01, value: 0, onChange: (v) => ((cu.uCloudE.value.y = v), touch()) });
  P({ id: 'clouds.rightSoft', label: 'Softer low clouds right of glow', min: 0, max: 1, step: 0.01, value: 0, onChange: (v) => ((cu.uCloudE.value.z = v), touch()) });
  P({ id: 'clouds.rightMottle', label: 'Mauve patches, band right end', min: 0, max: 2, step: 0.01, value: 0, onChange: (v) => ((cu.uCloudE.value.w = v), touch()) });
  params.define({ id: 'clouds.underside', tab: 'Lighting', group: 'Sky light', label: 'Cloud underside light', min: 0, max: 3, step: 0.01, value: 1, onChange: (v) => ((cu.uCloudB.value.w = v), touch()) });

  // --- Noise volume -----------------------------------------------------------
  let noiseTex = null;
  if (cloudsOn) {
    const noise = buildCloudNoise(ctx.rng('cloud-noise'), 64);
    noiseTex = new THREE.Data3DTexture(noise.data, noise.size, noise.size, noise.size);
    noiseTex.format = THREE.RGBAFormat;
    noiseTex.type = THREE.UnsignedByteType;
    noiseTex.minFilter = noiseTex.magFilter = THREE.LinearFilter;
    noiseTex.wrapS = noiseTex.wrapT = noiseTex.wrapR = THREE.RepeatWrapping;
    noiseTex.unpackAlignment = 1;
    noiseTex.needsUpdate = true;
    cu.tCloudNoise.value = noiseTex;
  }

  // --- Off-screen passes --------------------------------------------------------
  const quadGeo = new THREE.PlaneGeometry(2, 2);
  const quad = new THREE.Mesh(quadGeo, null);
  quad.frustumCulled = false;
  const quadScene = new THREE.Scene();
  quadScene.add(quad);
  const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const mk = (frag, u) => new THREE.ShaderMaterial({ vertexShader: QUAD_VERT, fragmentShader: frag, uniforms: u, depthTest: false, depthWrite: false });

  const camU = {
    uCamBasis: { value: new THREE.Matrix3() },
    uProjInv: { value: new THREE.Vector4(1, 1, 0, 0) },
    uBufRes: { value: new THREE.Vector2(8, 8) },
    uPixel: { value: new THREE.Vector3(1, 0.5, 0.5) },
  };
  let marchMat = null;
  let resolveMat = null;
  if (cloudsOn) {
    marchMat = mk(MARCH_FRAG, { ...uniforms, ...cu, ...camU, uPixel: { value: new THREE.Vector3(1, 0.5, 0.5) }, uCamPosKm: { value: new THREE.Vector3() }, uSeq: { value: 0 }, uSteps: { value: 48 } });
    resolveMat = mk(RESOLVE_FRAG, { ...camU, uPixel: { value: new THREE.Vector3(1, 0, 0) }, tMarch: { value: null }, tHistory: { value: null }, uMarchRes: { value: new THREE.Vector2(8, 8) }, uBlend: { value: new THREE.Vector3(1, 1, 1) }, uPrevVP: { value: new THREE.Matrix4() }, uTravel: { value: new THREE.Vector3(0, 0, 3.5) } });
  }

  const rtOpts = { type: THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: false, stencilBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false };
  let bufW = 0;
  let bufH = 0;
  let marchFull = null;
  let marchPart = null;
  let hist = [null, null];
  let histIndex = 0;
  let histValid = false;

  function allocate() {
    const w = Math.max(8, Math.round(ctx.size.width * ctx.quality.cloudScale));
    const h = Math.max(8, Math.round(ctx.size.height * ctx.quality.cloudScale));
    if (w === bufW && h === bufH) return;
    bufW = w;
    bufH = h;
    for (const rt of [marchFull, marchPart, hist[0], hist[1]]) if (rt) rt.dispose();
    marchFull = null; // made on demand: only frozen or paused frames march every pixel
    marchPart = null;
    hist = [new THREE.WebGLRenderTarget(w, h, rtOpts), new THREE.WebGLRenderTarget(w, h, rtOpts)];
    for (const rt of hist) rt.texture.wrapS = rt.texture.wrapT = THREE.ClampToEdgeWrapping;
    histValid = false;
    camU.uBufRes.value.set(w, h);
    skyMat.uniforms.uCloudTex.value.set(w, h, 0);
  }

  // --- The sky mesh ---------------------------------------------------------------
  const skyMat = new THREE.ShaderMaterial({
    uniforms: { ...uniforms, tClouds: { value: null }, uCloudTex: { value: new THREE.Vector3(8, 8, 0) }, uMainVP: { value: new THREE.Matrix4() } },
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
    // The sky lies on the far plane and is drawn after everything solid, so it is shaded only where
    // it shows. (See-through things come later still, and blend over it as before.)
    depthTest: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(quadGeo, skyMat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 1000;
  mesh.name = 'sky';
  scene.add(mesh);

  // --- Environment light ------------------------------------------------------------
  const envMat = new THREE.ShaderMaterial({ uniforms: { ...uniforms, ...cu }, vertexShader: SKY_VERT, fragmentShader: envFrag(cloudsOn), depthTest: false, depthWrite: false, side: THREE.DoubleSide });
  const envScene = new THREE.Scene();
  const envMesh = new THREE.Mesh(quadGeo, envMat);
  envMesh.frustumCulled = false;
  envScene.add(envMesh);
  const cubeRT = new THREE.WebGLCubeRenderTarget(64, { type: THREE.HalfFloatType });
  const cubeCam = new THREE.CubeCamera(0.1, 10, cubeRT);
  const pmrem = new THREE.PMREMGenerator(renderer);
  let envRT = null;
  // Until the first one is made, an empty stand-in of the same kind and size: a surface's shader is
  // another one with an environment than without, and is built before there is anything to light it.
  // Nothing is ever drawn with it: the real one is made at the start of the first frame.
  const standIn = new THREE.CubeTexture();
  standIn.isPMREMTexture = true;
  standIn.mipmaps = [256, 128, 64, 32, 16, 8].map((size) => ({ width: size, height: size })); // as PMREMGenerator makes them of a 64 pixel cube
  scene.environment = standIn;
  let lastEnvWall = -10;
  let lastEnvTime = null;

  function buildEnvironment() {
    const prevPass = ctx.pass;
    ctx.pass = 'environment';
    cubeCam.update(renderer, envScene);
    ctx.pass = prevPass;
    envRT = pmrem.fromCubemap(cubeRT.texture, envRT);
    scene.environment = envRT.texture;
    ctx.envDirty = false;
    ctx.envEpoch++;
    lastEnvTime = uniforms.uTime.value;
  }

  // --- Per-frame state ----------------------------------------------------------------
  const DEG = Math.PI / 180;
  const vp = new THREE.Matrix4();
  const prevVP = new THREE.Matrix4();
  const lastCam = new THREE.Matrix4();
  const lastProj = new THREE.Matrix4();
  const e = new THREE.Vector3();
  let lastEpoch = -1;
  let lastTime = null;
  let stillFrames = 0; // marches averaged so far while nothing moves
  let sinceReset = 0; // live frames since the last parameter change
  let liveFrame = 0;
  // The order in which the pixels of a cell are marched: each next one far from the last few.
  const CELLS = { 2: [[0, 0], [1, 1], [1, 0], [0, 1]], 4: [] };
  for (let i = 0; i < 16; i++) {
    const [ax, ay] = CELLS[2][i % 4];
    const [bx, by] = CELLS[2][i >> 2];
    CELLS[4].push([2 * ax + bx, 2 * ay + by]);
  }

  function updateCloudUniforms(t) {
    const windDir = uniforms.uWindDir.value;
    // Kilometers traveled since the photo moment. The wind slider scales both decks.
    const gale = (uniforms.uWindSpeed.value / 3.0) * t / 1000;
    const drift = params.get('clouds.drift') * gale;
    const driftLow = params.get('clouds.lowDrift') * gale;
    cu.uCloudC.value.x = windDir.x * drift;
    cu.uCloudC.value.y = windDir.y * drift;
    cu.uCloudF.value.x = windDir.x * driftLow;
    cu.uCloudF.value.y = windDir.y * driftLow;
    // The shapes also change where they stand: the masses over about eight minutes, the billows over
    // three, the small mottle in a minute or two.
    cu.uCloudC.value.z = t * 0.001 * params.get('clouds.evolve');
    const s = uniforms.uSunDir.value;
    const l = Math.hypot(s.x, s.z) || 1;
    cu.uCloudD.value.x = s.x / l;
    cu.uCloudD.value.y = s.z / l;
    // Distant cloud fades into the air: 70 km visibility at the default haze, more with less of it. Haze
    // beyond the default lies near the ground, in front of the whole sky (kdHazeSky).
    cu.uCloudD.value.z = (1 / 70) * (0.35 + 0.65 * Math.min(1, uniforms.uHaze.value.x / ctx.CONFIG.ATMOSPHERE.hazeDensity));
  }

  function setCamera(cam) {
    const m = cam.matrixWorld.elements;
    camU.uCamBasis.value.set(m[0], m[4], m[8], m[1], m[5], m[9], m[2], m[6], m[10]);
    const p = cam.projectionMatrix.elements;
    camU.uProjInv.value.set(1 / p[0], 1 / p[5], p[8], p[9]);
    marchMat.uniforms.uCamPosKm.value.setFromMatrixPosition(cam.matrixWorld).multiplyScalar(0.001);
  }

  function pass(material, target) {
    quad.material = material;
    renderer.setRenderTarget(target);
    renderer.render(quadScene, quadCam);
  }

  // One march and one resolve. factor: buffer pixels per march pixel (1, 2 or 4).
  function marchOnce(factor, index, blendFresh, blendOther, still) {
    let target;
    if (factor === 1) {
      if (!marchFull) marchFull = new THREE.WebGLRenderTarget(bufW, bufH, rtOpts);
      target = marchFull;
    } else {
      const w = Math.ceil(bufW / factor);
      if (marchPart && marchPart.width !== w) {
        marchPart.dispose();
        marchPart = null;
      }
      if (!marchPart) marchPart = new THREE.WebGLRenderTarget(w, Math.ceil(bufH / factor), rtOpts);
      target = marchPart;
    }
    const cell = factor === 1 ? [0, 0] : CELLS[factor][index % (factor * factor)];
    // Sub-pixel position of the ray inside its buffer pixel, and the step offsets, from low-discrepancy sequences.
    const jx = halton((index % 64) + 1, 2);
    const jy = halton((index % 64) + 1, 3);
    marchMat.uniforms.uPixel.value.set(factor, cell[0] + jx, cell[1] + jy);
    marchMat.uniforms.uSeq.value = (index * 0.61803398875) % 1;
    marchMat.uniforms.uSteps.value = Math.round(ctx.quality.cloudSteps);
    pass(marchMat, target);

    const src = hist[histIndex];
    const dst = hist[1 - histIndex];
    const ru = resolveMat.uniforms;
    ru.tMarch.value = target.texture;
    ru.tHistory.value = src.texture;
    ru.uMarchRes.value.set(target.width, target.height);
    ru.uPixel.value.set(factor, cell[0], cell[1]);
    ru.uBlend.value.set(blendFresh, blendOther, still ? 1 : 0);
    ru.uPrevVP.value.copy(prevVP);
    pass(resolveMat, dst);
    histIndex = 1 - histIndex;
    histValid = true;
    skyMat.uniforms.tClouds.value = dst.texture;
    skyMat.uniforms.uCloudTex.value.z = 1;
  }

  function renderClouds() {
    const cam = ctx.camera;
    const t = uniforms.uTime.value;
    allocate();
    updateCloudUniforms(t);
    // Quality tab, "Work out the clouds every (frames)": while time runs, the frames in between keep the
    // last result, which the sky goes on showing where it stood (uMainVP stays with it). The next march
    // covers the time since the last one, so the history still follows the cloud. With 2, the march
    // falls on the frames in which the mirror image is not redrawn (see renderFrame in main.js).
    const every = Math.round(ctx.quality.cloudEvery || 1);
    if (every > 1 && !ctx.isShot && histValid && ctx.accumEpoch === lastEpoch && lastTime !== null && t !== lastTime && ctx.frame % every !== every - 1) return;
    setCamera(cam);
    vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    skyMat.uniforms.uMainVP.value.copy(vp);

    const changed = ctx.accumEpoch !== lastEpoch || !histValid;
    const moved = !lastCam.equals(cam.matrixWorld) || !lastProj.equals(cam.projectionMatrix) || t !== lastTime;
    // How far the sheet's cloud traveled since the last frame, for the history (see RESOLVE_FRAG).
    const elapsed = lastTime === null ? 0 : t - lastTime;
    const travel = (params.get('clouds.drift') * (uniforms.uWindSpeed.value / 3.0) * elapsed) / 1000;
    resolveMat.uniforms.uTravel.value.set(uniforms.uWindDir.value.x * travel, uniforms.uWindDir.value.y * travel, cu.uCloudA.value.x + 0.72 * cu.uCloudA.value.y);
    lastEpoch = ctx.accumEpoch;
    lastTime = t;
    lastCam.copy(cam.matrixWorld);
    lastProj.copy(cam.projectionMatrix);

    const prevTarget = renderer.getRenderTarget();
    if (ctx.isShot) {
      // Frozen frame: average a fixed number of jittered marches exactly, all at once, so the first
      // frame already shows the final clouds (also in the water reflection and the environment).
      if (changed || moved) {
        for (let i = 0; i < FRAMES_FROZEN; i++) marchOnce(1, i, 1 / (i + 1), 1, true);
        stillFrames = FRAMES_FROZEN;
      }
    } else if (!changed && !moved) {
      // Paused: keep refining, then stop marching altogether.
      if (stillFrames < FRAMES_PAUSED) {
        marchOnce(1, stillFrames, 1 / (stillFrames + 5), 1, true);
        stillFrames++;
      }
    } else {
      // Live: march one pixel of every 2 x 2 or 4 x 4 cell and blend it into the reprojected history. In the
      // larger cell a pixel's turn comes four times less often, so it then counts for more.
      // A jump in time (not a frame's step) leaves nothing in the history to follow: start over.
      if (changed || Math.abs(elapsed) > 0.5) sinceReset = 0;
      const catchUp = [1, 0.5, 0.34, 0.25, 0.12, 0.06][sinceReset] ?? 0;
      const cell = ctx.quality.cloudCell === 4 ? 4 : 2;
      const fresh = Math.max(cell === 4 ? 0.2 : 0.1, 1 / (1 + Math.floor(sinceReset / (cell * cell))));
      marchOnce(cell, liveFrame, fresh, histValid ? catchUp : 1, false);
      liveFrame++;
      sinceReset++;
      stillFrames = 0;
    }
    prevVP.copy(vp);
    renderer.setRenderTarget(prevTarget);
  }

  ctx.passes?.push(
    { root: quadScene, camera: quadCam, mesh: quad, materials: cloudsOn ? [marchMat, resolveMat] : [] },
    { root: envScene, camera: cubeCam.children[0], mesh: envMesh, materials: [envMat] },
    { compile: () => pmrem.compileCubemapShader() },
  );
  allocate();
  // Make sure every slider's start value has reached the uniforms.
  for (const def of params.list()) if (def.id.startsWith('clouds.') && def.onChange) def.onChange(def.value);

  return {
    framesToConverge: 1,
    update() {},
    prerender() {
      if (cloudsOn) renderClouds();
      else updateCloudUniforms(uniforms.uTime.value);
      const now = performance.now() / 1000;
      const t = uniforms.uTime.value;
      // Rebuild when the light changed, and now and then as the clouds drift.
      if (lastEnvTime === null || (ctx.isShot ? t !== lastEnvTime : Math.abs(t - lastEnvTime) > 20)) ctx.envDirty = true;
      if (ctx.envDirty && (ctx.isShot || now - lastEnvWall > 0.4)) {
        lastEnvWall = now;
        const prevTarget = renderer.getRenderTarget();
        buildEnvironment();
        renderer.setRenderTarget(prevTarget);
      }
    },
    resize() {
      allocate();
    },
    setQuality() {
      ctx.showQuality('clouds.steps', ctx.quality.cloudSteps);
      ctx.showQuality('quality.cloudScale', ctx.quality.cloudScale);
      ctx.showQuality('quality.cloudCell', SHARES[ctx.quality.cloudCell] || SHARES[2]);
      ctx.showQuality('quality.cloudEvery', ctx.quality.cloudEvery || 1);
      allocate();
    },
    dispose() {
      scene.remove(mesh);
      if (scene.environment === standIn || scene.environment === envRT?.texture) scene.environment = null;
      quadGeo.dispose();
      skyMat.dispose();
      envMat.dispose();
      if (marchMat) marchMat.dispose();
      if (resolveMat) resolveMat.dispose();
      if (noiseTex) noiseTex.dispose();
      for (const rt of [marchFull, marchPart, hist[0], hist[1], envRT]) if (rt) rt.dispose();
      cubeRT.dispose();
      pmrem.dispose();
    },
  };
}
