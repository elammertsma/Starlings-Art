// Shared uniforms and shader chunks: time, wind, sun, atmosphere and haze.
// Every material in the scene reads the same uniform objects, so one slider moves everything.
import * as THREE from 'three';
import { WIND, SUN, ATMOSPHERE, SEED, sunDirection } from '../config.js';

const DEG = Math.PI / 180;

// How much of a pixel has to be covered for it to be drawn in this frame, while frames are gathered
// (core/temporal.js) or taken (core/still.js): another share on every pixel and in every frame, spread evenly over
// both, so what is half covered is drawn half of the time and comes out half as strong. A hard limit in its
// place gives hard edges, however many frames are gathered. uGather is 1 plus the frame's part of it.
export const DITHER = /* glsl */ `
float kdDither() {
  return 0.04 + 0.92 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + fract(uGather));
}`;

export function createShared() {
  const uniforms = {
    uTime: { value: 0 },
    uGather: { value: 0 }, // 1 or more (see DITHER) while the main picture is drawn and frames are gathered (core/temporal.js): what moves writes its motion into alpha
    uMoved: { value: new THREE.Vector2(0, 1) }, // for the motion plants write out while frames are gathered. x: the time of the frame before, y: the full picture's width in pixels
    uWindDir: { value: new THREE.Vector2(WIND.dir[0], WIND.dir[1]) },
    uWindSpeed: { value: WIND.speed },
    uWindGust: { value: new THREE.Vector3(WIND.gust, WIND.gustScale, WIND.gustSpeed) },
    uSunDir: { value: new THREE.Vector3(...sunDirection()) },
    uSunColor: { value: new THREE.Color(...SUN.color).multiplyScalar(SUN.intensity) },
    uAmbient: { value: 1.0 },
    uFillLight: { value: new THREE.Color(0, 0, 0) }, // radiance of the overhead sky fill (color times strength)
    uSkyZenith: { value: new THREE.Color(...ATMOSPHERE.zenith) },
    uSkyMid: { value: new THREE.Color(...ATMOSPHERE.mid) },
    uSkyHorizon: { value: new THREE.Color(...ATMOSPHERE.horizon) },
    uGlowColor: { value: new THREE.Color(...ATMOSPHERE.glow) },
    uGlowShape: { value: new THREE.Vector2(ATMOSPHERE.glowWidthDeg * DEG, Math.sin(ATMOSPHERE.glowHeightDeg * DEG)) },
    uHaze: { value: new THREE.Vector2(ATMOSPHERE.hazeDensity, ATMOSPHERE.hazeHeight) },
    uHazeTint: { value: new THREE.Color(1, 1, 1) },
    uHazeSky: { value: 0 }, // haze over the sky, straight up; 0 as built (see setHaze)
    uGroundScale: { value: 1.0 }, // land heights above water are multiplied by this (bank height slider)
  };
  return { uniforms };
}

// The haze slider and the height the haze thins out over. The skies are drawn with the haze of the
// scene as built already in them; what the slider adds to that also lies over the sky and its
// clouds (kdHazeSky), so that thick haze takes the far mills and the sky behind them alike.
export function setHaze(u, density, height, built) {
  u.uHaze.value.set(density, height);
  u.uHazeSky.value = Math.max(0, density - built) * height;
}
// A haze slider's way of saying how thick it is: how far off a thing at the ground is half hidden.
export function hazeReach(density) {
  if (!(density > 0)) return 'no haze';
  const m = Math.LN2 / density;
  return m >= 1000 ? `${(m / 1000).toFixed(1)} km` : `${Math.round(m)} m`;
}

// --- GLSL chunks -----------------------------------------------------------

const SHARED_PARS = /* glsl */ `
#ifndef KD_SHARED_PARS
#define KD_SHARED_PARS
uniform float uTime;
uniform float uGather;
uniform vec2 uMoved;
uniform vec2 uWindDir;
uniform float uWindSpeed;
uniform vec3 uWindGust;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uAmbient;
uniform vec3 uFillLight;
uniform vec3 uSkyZenith;
uniform vec3 uSkyMid;
uniform vec3 uSkyHorizon;
uniform vec3 uGlowColor;
uniform vec2 uGlowShape;
uniform vec2 uHaze;
uniform vec3 uHazeTint;
uniform float uHazeSky;
uniform float uGroundScale;
#endif
`;

// One wind for plants, ripples, clouds and sails.
// kdWindStrength: gusting strength at a world XZ position, about 1.0 at the default breeze.
// kdWindBend: horizontal offset in meters for a point on a flexible stem.
const WIND_GLSL = /* glsl */ `
#ifndef KD_WIND
#define KD_WIND
float kdHash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float kdNoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(kdHash21(i), kdHash21(i + vec2(1.0, 0.0)), u.x),
             mix(kdHash21(i + vec2(0.0, 1.0)), kdHash21(i + vec2(1.0, 1.0)), u.x), u.y);
}
float kdWindStrength(vec2 xz) {
  float travel = uTime * uWindSpeed * uWindGust.z;
  vec2 q = (xz - uWindDir * travel) / uWindGust.y;
  float g = kdNoise2(q) * 0.65 + kdNoise2(q * 2.7 + 11.3) * 0.35;
  return (uWindSpeed / 3.0) * (1.0 - 0.5 * uWindGust.x + 1.3 * uWindGust.x * g);
}
// root: world position of the plant's root. h01: 0 at the root, 1 at the tip.
// flex: meters of tip travel at strength 1. phase: per-plant random 0..1.
// kdWindBendThen: the same at another time, with the strength of now.
// kdWindBendAt takes the strength at the root (kdWindStrength), for a caller that needs it for more.
vec3 kdWindBendThen(vec3 root, float h01, float flex, float phase, float s, float time) {
  float lean = s * flex * h01 * h01;
  float t = time * (1.1 + 0.5 * phase) + phase * 6.2831;
  float sway = sin(t + root.x * 0.35 + root.z * 0.27) * 0.5 + sin(t * 2.3 + phase * 12.0) * 0.18;
  vec2 along = uWindDir * lean * (0.7 + 0.45 * sway);
  vec2 across = vec2(-uWindDir.y, uWindDir.x) * lean * 0.22 * sin(t * 1.7 + phase * 4.0);
  vec2 off = along + across;
  // Keep stem length roughly constant: tips drop a little as they lean over.
  float drop = -0.5 * dot(off, off) / max(0.6, h01 * 2.0 + 0.4);
  return vec3(off.x, drop * h01, off.y);
}
vec3 kdWindBendAt(vec3 root, float h01, float flex, float phase, float s) {
  return kdWindBendThen(root, h01, flex, phase, s, uTime);
}
vec3 kdWindBend(vec3 root, float h01, float flex, float phase) {
  return kdWindBendAt(root, h01, flex, phase, kdWindStrength(root.xz));
}
#endif
`;

// Haze: distance fog whose color is the sky near the horizon in the view direction.
// viewPos is the fragment position in view space. vm is viewMatrix.
const HAZE_GLSL = /* glsl */ `
#ifndef KD_HAZE
#define KD_HAZE
vec3 kdHazeOver(vec3 color, vec3 viewPos, mat4 vm, float density) {
  float dist = length(viewPos);
  vec3 wdir = normalize(viewPos * mat3(vm));
  float y0 = abs(cameraPosition.y);
  float y1 = abs(cameraPosition.y + wdir.y * dist);
  float H = max(uHaze.y, 1.0);
  float dy = (y1 - y0) / H;
  float falloff = abs(dy) > 1e-3 ? (exp(-y0 / H) - exp(-y1 / H)) / dy : exp(-y0 / H);
  float tau = density * dist * falloff;
  float keep = exp(-tau);
  return mix(kdHazeColor(wdir), color, keep);
}
vec3 kdApplyHaze(vec3 color, vec3 viewPos, mat4 vm) { return kdHazeOver(color, viewPos, vm, uHaze.x); }
// Of uHaze.x, what the slider added to the haze as built (see setHaze). For a scene with a veil of
// its own in the distance: the haze as built goes under that veil, what the slider adds over it.
float kdHazeAdded() { return uHazeSky / max(uHaze.y, 1.0); }
#endif
`;

let chunksRegistered = false;
export function registerChunks(atmosphereGLSL) {
  if (chunksRegistered) return;
  chunksRegistered = true;
  THREE.ShaderChunk.kd_shared_pars = SHARED_PARS;
  THREE.ShaderChunk.kd_wind = WIND_GLSL;
  THREE.ShaderChunk.kd_atmosphere = `#ifndef KD_ATMOSPHERE\n#define KD_ATMOSPHERE\n${atmosphereGLSL}\n#endif\n`;
  THREE.ShaderChunk.kd_haze = HAZE_GLSL;
}

// --- Haze for built-in materials -------------------------------------------
// Replaces three's fog chunks in a material with the shared haze. Safe to call twice.
// Works for every built-in material (Basic, Lambert, Standard, Physical, Points, ...).
export function applyHaze(material, shared) {
  if (!material || material.userData.kdHaze || material.isShaderMaterial) return material;
  material.userData.kdHaze = true;
  const prevCompile = material.onBeforeCompile;
  const prevKey = material.customProgramCacheKey ? material.customProgramCacheKey.bind(material) : null;
  material.onBeforeCompile = function (shader, renderer) {
    if (prevCompile) prevCompile.call(this, shader, renderer);
    Object.assign(shader.uniforms, pick(shared.uniforms, shader.uniforms));
    shader.vertexShader = shader.vertexShader
      .replace('#include <fog_pars_vertex>', 'varying vec3 vKdViewPos;')
      .replace('#include <fog_vertex>', 'vKdViewPos = mvPosition.xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <fog_pars_fragment>', 'varying vec3 vKdViewPos;\n#include <kd_shared_pars>\n#include <kd_atmosphere>\n#include <kd_haze>')
      .replace('#include <fog_fragment>', 'gl_FragColor.rgb = kdApplyHaze(gl_FragColor.rgb, vKdViewPos, viewMatrix);');
  };
  material.customProgramCacheKey = function () {
    return (prevKey ? prevKey() : '') + '|kdHaze';
  };
  material.needsUpdate = true;
  return material;
}

// Share uniform objects by reference, keeping any the material already defined itself.
function pick(sharedUniforms, existing) {
  const out = {};
  for (const k in sharedUniforms) if (!(k in existing)) out[k] = sharedUniforms[k];
  return out;
}

// For a module's own onBeforeCompile: adds the shared uniforms to a built-in material's shader.
export function addSharedUniforms(shader, shared) {
  Object.assign(shader.uniforms, pick(shared.uniforms, shader.uniforms));
}

// --- Wind in JS, the same math as the GLSL above ----------------------------
function fract(x) {
  return x - Math.floor(x);
}
function hash21(x, y) {
  let p3x = fract(x * 0.1031);
  let p3y = fract(y * 0.1031);
  let p3z = fract(x * 0.1031);
  const d = p3x * (p3y + 33.33) + p3y * (p3z + 33.33) + p3z * (p3x + 33.33);
  p3x += d;
  p3y += d;
  p3z += d;
  return fract((p3x + p3y) * p3z);
}
function noise2(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash21(ix, iy);
  const b = hash21(ix + 1, iy);
  const c = hash21(ix, iy + 1);
  const d = hash21(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}
export function windStrengthAt(shared, x, z, t = shared.uniforms.uTime.value) {
  const u = shared.uniforms;
  const travel = t * u.uWindSpeed.value * u.uWindGust.value.z;
  const qx = (x - u.uWindDir.value.x * travel) / u.uWindGust.value.y;
  const qz = (z - u.uWindDir.value.y * travel) / u.uWindGust.value.y;
  const g = noise2(qx, qz) * 0.65 + noise2(qx * 2.7 + 11.3, qz * 2.7 + 11.3) * 0.35;
  return (u.uWindSpeed.value / 3.0) * (1.0 - 0.5 * u.uWindGust.value.x + 1.3 * u.uWindGust.value.x * g);
}

// --- Seeded randomness -------------------------------------------------------
// Every module gets its own stream from ctx.rng('name'), so layouts never change between runs.
export function makeRng(name = '') {
  let h = SEED >>> 0;
  for (let i = 0; i < name.length; i++) h = Math.imul(h ^ name.charCodeAt(i), 2654435761) >>> 0;
  let a = h || 1;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  next.range = (lo, hi) => lo + (hi - lo) * next();
  next.int = (lo, hi) => Math.floor(next.range(lo, hi + 1));
  next.gauss = () => {
    let u = 0;
    let v = 0;
    while (u === 0) u = next();
    while (v === 0) v = next();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  next.pick = (arr) => arr[Math.floor(next() * arr.length)];
  return next;
}
