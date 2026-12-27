// The tidal flat's shaders. See ../flat.js for what the flat is made of.
//
// The flat is one level sheet at y = 0, the height of standing water. Its relief (centimeters) is
// not geometry: for every pixel the shader works out how high the sand stands there, whether water
// covers it, which way the surface slopes and how much the slopes inside the pixel differ, and from
// those what it mirrors. From a camera this low nearly everything on the flat is mirror image:
// water and wet sand reflect the sky a few degrees over the horizon, the more the flatter the
// surface lies to the eye, and a slope that faces the eye (the near side of a ripple mark or a worm
// cast) reflects little, and that from high in the dark clouds, so it reads as a dark fleck.
//
// The mirror image is not drawn a second time: nothing stands on the flat, so what a surface
// mirrors is the sky in the mirrored direction, clear sky from the shared formula and clouds from
// the picture of them the sky module keeps for the main view (the same lookup the sky's own mesh
// does). The host's birds are read the same way, from the host's picture of them.
import { KINDS } from './detail.js';

export const S_MAX = 0.7; // the layout map's reach to either side: sideways distance over forward distance
export const Q_MAX = 0.135; // and toward the camera: eye height over forward distance

export const FLAT_VERT = /* glsl */ `
varying vec3 vWorld;
varying vec3 vView;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  vView = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`;

// How far the facets of a rough surface tilt toward the eye (+) or away, in standard deviations of
// its slope, and how many of them tilt that far.
const TAPS = {
  1: [[0.45, 1]],
  3: [[-0.9, 0.27], [0.2, 0.46], [1.3, 0.27]],
  5: [[-1.5, 0.1], [-0.7, 0.24], [0.0, 0.32], [0.7, 0.24], [1.5, 0.1]],
};

const BICUBIC = /* glsl */ `
vec4 wzCloudsSmooth(vec2 uv) {
  vec2 res = uCloudTex.xy;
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
  return (texture2D(tClouds, vec2(h0.x, h0.y)) * g0.x + texture2D(tClouds, vec2(h1.x, h0.y)) * g1.x) * g0.y
       + (texture2D(tClouds, vec2(h0.x, h1.y)) * g0.x + texture2D(tClouds, vec2(h1.x, h1.y)) * g1.x) * g1.y;
}`;

const BILINEAR = /* glsl */ `
vec4 wzCloudsSmooth(vec2 uv) {
  return texture2D(tClouds, uv);
}`;

// opts: { taps: 1 | 3 | 5, bicubic, fine, wind, stand: 0 | 2 | 4 }
export function flatFrag(opts) {
  const EDGE = '0.54';
  const taps = TAPS[opts.taps] || TAPS[1];
  const tapCode = taps
    .map(([t, w]) => `  wzFacet(slope, ${t.toFixed(2)} * sigma, ${w.toFixed(2)}, V, Vh, base, gloss, 0.0, sum, wsum);`)
    .join('\n');
  return /* glsl */ `
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>
${opts.wind ? '#include <kd_wind>' : ''}
uniform sampler2D tLayout;
uniform sampler2D tHummock;
uniform sampler2D tRipple;
uniform sampler2D tLumps;
uniform sampler2D tWave;
uniform sampler2D tGrain;
uniform sampler2D tClouds;   // the sky module's picture of the clouds for the main view
uniform vec3 uCloudTex;      // xy: its size, z: 1 when there are clouds to read
uniform mat4 uMainVP;        // the main camera's view-projection, as the clouds were worked out
uniform sampler2D tFlock;    // the host's birds, premultiplied display color, laid over the window
uniform mat4 uFlockVP;       // the main camera's view-projection now
uniform vec2 uFlock;         // x: 1 with birds to mirror, y: the final pass's exposure
uniform vec3 uCam0;          // the camera the scene was built with: its place
uniform vec4 uAxes;          // xy: its forward on the ground (x, z), zw: its right
uniform vec4 uRipple;        // x: width of the ripple picture (m), y: height of the marks (m), z: of the finer layer, w: how far the picture is turned (radians)
uniform vec4 uLumps;         // x: width of the lumps picture (m), y: height of a cast (m), z: how dark a cast is, w: how many (0..1)
uniform vec4 uWater;         // x: water level against the map's own (m), y: relief of the map (m), z: the map's wetness from which sand shines, w: wetness outside the map
uniform vec4 uWave;          // x: width of the wave picture (m), y: steepness of the wind ripples, z: gloss of drained sand, w: roughness of drained sand (slope)
uniform vec4 uHummock;       // x: width of the hummock picture (m), y: height of the swells (m)
uniform vec3 uSand;          // the sand's own color, dry
uniform vec2 uFleck;         // x: how many flecks stand out of the wet (0..1), y: how high (m)
uniform float uFar;          // how much of the map's wetness counts far off (0..1)
uniform vec2 uSpark;         // x: how far half-drained sand breaks up into glittering puddles (0..1), y: height of a puddle in the picture (pixels)
uniform vec4 uFilm;          // wet sand: x: its roughness (slope), y: how well it mirrors, z: how uneven thin water over marks lies (slope), w: how uneven any standing water lies
uniform vec3 uSkyLight;      // light of the whole sky on a level surface, over pi
varying vec3 vWorld;
varying vec3 vView;

${opts.bicubic ? BICUBIC : BILINEAR}

// The sky in direction d: clear sky, and the clouds where the main view's picture of them reaches.
// Beyond its edges the cloud at the edge carries on: a mirror image should not end in open sky.
// 'smoothly' reads the cloud picture with a smooth curve between its pixels, as the sky itself
// does: for the one image a still pool shows sharp. Rough surfaces blur it anyway.
vec3 wzSky(vec3 d, float smoothly) {
  d.y = max(d.y, 0.003);
  d = normalize(d);
  vec3 col = kdAtmosphere(d);
  if (uCloudTex.z > 0.5) {
    vec4 c = uMainVP * vec4(d, 0.0);
    if (c.w > 1e-4) {
      vec2 hp = 0.5 / uCloudTex.xy;
      vec2 uv = clamp(c.xy / c.w * 0.5 + 0.5, hp, 1.0 - hp);
      vec4 cl;
      if (smoothly > 0.5) cl = wzCloudsSmooth(uv);
      else cl = texture2D(tClouds, uv);
      col = col * cl.a + cl.rgb;
    }
  }
  return col;
}

// One set of facets of the surface: those whose slope along the line of sight differs by 'tilt' from
// the pixel's mean (toward the eye when positive). They count by how many there are (w) and by how
// much of the view they fill, which is nothing for a facet that faces away.
void wzFacet(vec2 slope, float tilt, float w, vec3 V, vec2 Vh, vec3 base, float gloss, float smoothly, inout vec3 sum, inout float wsum) {
  vec2 s = slope - Vh * tilt;
  // A facet that faces away from the eye is hidden by the one in front of it: that one is seen.
  float along = dot(s, Vh);
  if (V.y - along * length(V.xz) < 0.0) s -= Vh * (2.0 * along);
  vec3 n = normalize(vec3(-s.x, 1.0, -s.y));
  float nv = max(dot(n, V), 0.0);
  float seen = w * max(V.y - dot(s, V.xz), 0.02 * V.y);
  float f = 0.02 + 0.98 * pow(1.0 - nv, 5.0);
  vec3 refl = wzSky(reflect(-V, n), smoothly);
  sum += seen * mix(base * (0.55 + 0.45 * n.y), refl, f * gloss);
  wsum += seen;
}

vec3 wzLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
}
// Inverse of the final pass's tone curve: the scene light that comes out as y.
vec3 wzUncurve(vec3 y) {
  y = clamp(y, 0.0, 0.98);
  vec3 a = 2.51 - 2.43 * y;
  vec3 b = 0.03 - 0.59 * y;
  return (-b + sqrt(b * b + 0.56 * a * y)) / (2.0 * a);
}

void main() {
  vec3 toEye = cameraPosition - vWorld;
  float dist = length(toEye);
  vec3 V = toEye / dist;
  vec2 Vh = normalize(V.xz);
  float grazing = V.y / max(length(V.xz), 1e-4); // how steeply the eye looks down on the flat (slope)

  // Where this is on the layout map (see flat.js): to the side over forward, and eye height over forward.
  vec2 rel = vWorld.xz - uCam0.xz;
  vec2 g = vec2(dot(rel, uAxes.zw), dot(rel, uAxes.xy)); // right, forward (m)
  float fwd = max(g.y, 0.01);
  vec2 luv = vec2(g.x / fwd * (0.5 / ${S_MAX.toFixed(3)}) + 0.5, uCam0.y / fwd / ${Q_MAX.toFixed(4)});
  float inMap = step(0.01, g.y) * smoothstep(0.0, 0.05, luv.x) * smoothstep(1.0, 0.95, luv.x) * smoothstep(1.0, 0.93, luv.y);

  // The small relief. The ripple marks lie across the view, turned a little.
  float cr = cos(uRipple.w), sr = sin(uRipple.w);
  vec2 gr = vec2(cr * g.x - sr * g.y, sr * g.x + cr * g.y);
  vec2 uvA = gr / uRipple.x;
  vec2 uvB = g / uLumps.x;
  vec4 A = texture2D(tRipple, uvA);
  vec4 B = texture2D(tLumps, uvB);
  // The swells, and the same picture read much larger as a slow unevenness, many strides wide:
  // where the marks are strong, where casts lie, and a wobble in every edge of the map.
  vec4 Hm = texture2D(tHummock, g / uHummock.x);
  vec4 slow = texture2D(tHummock, g.yx / (uHummock.x * 7.3) + 0.31);
  float patchy = slow.a * 6.0;
  luv += (vec2(slow.b, Hm.b) - 0.5) * vec2(0.008, 0.012) * min(luv.y * 6.0, 1.0);
  float wet = mix(uWater.w, texture2D(tLayout, clamp(luv, 0.002, 0.998)).r, inMap);
  // Far off the photo's brightness is more the low sky's sheen on wet sand than standing water.
  wet *= mix(uFar, 1.0, smoothstep(0.003, 0.022, uCam0.y / fwd));

  // How large a pixel is on the ground against one ripple mark: while marks are told apart their
  // troughs fill one by one, and once they are not, the water's edge is as wide as they are high.
  float footprint = max(length(dFdx(vWorld.xz)), length(dFdy(vWorld.xz)));
  float told = 1.0 - smoothstep(0.25, 1.2, footprint / (uRipple.x / ${KINDS.ripple.crests.toFixed(1)}));

  // Marks are strongest on sand that drains last, and fade under standing water and on the high banks.
  float markAmt = (0.35 + 0.65 * smoothstep(0.08, 0.45, wet)) * (1.0 - 0.85 * smoothstep(0.6, 0.8, wet)) * (0.55 + 0.9 * slow.b);
  float hR = uRipple.y * markAmt;
  // Casts and shells lie on drained sand, thickest in patches.
  float castAmt = uLumps.w * (1.0 - smoothstep(0.35, 0.75, wet)) * (0.5 + 0.5 * smoothstep(0.2, 0.55, 1.0 - slow.b)) * (1.0 - smoothstep(9.0, 20.0, fwd));
  float hL = uLumps.y * castAmt;
  vec2 sA = (A.rg * 2.0 - 1.0) * (${KINDS.ripple.k.toFixed(1)} * hR / uRipple.x);
  vec2 sB = (B.rg * 2.0 - 1.0) * (${KINDS.lumps.k.toFixed(1)} * hL / uLumps.x);
  float varA = max(A.a - dot(A.rg * 2.0 - 1.0, A.rg * 2.0 - 1.0), 0.0) * pow(${KINDS.ripple.k.toFixed(1)} * hR / uRipple.x, 2.0);
  float varB = max(B.a - dot(B.rg * 2.0 - 1.0, B.rg * 2.0 - 1.0), 0.0) * pow(${KINDS.lumps.k.toFixed(1)} * hL / uLumps.x, 2.0);
  // The swells stand out most where the sand is neither bank nor pool: there their hollows are puddles.
  float hH = uHummock.y * (0.5 + 0.5 * smoothstep(0.05, 0.4, wet));
  vec2 sH = (Hm.rg * 2.0 - 1.0) * (${KINDS.hummock.k.toFixed(1)} * hH / uHummock.x);
  // Flecks: whatever stands a finger high out of the wet (casts, shells, crests of marks) covers
  // more of the view than the ground it stands on, so far off it stays a fleck a few pixels wide
  // however far it is. They are read in the map's own space, where a cell is as large in the
  // picture at any distance, and still lie fixed on the ground.
  vec2 fuv = vec2(g.x / fwd, uCam0.y / fwd);
  float fleck = max(texture2D(tLumps, fuv * vec2(17.0, 41.0)).b, 0.8 * texture2D(tLumps, fuv.yx * vec2(23.0, 8.3) + 0.37).b);
  fleck = smoothstep(0.15, 0.5, fleck) * uFleck.x * (0.35 + 0.65 * smoothstep(0.25, 0.6, slow.b)) * smoothstep(1.5, 4.0, fwd);
  // The map's wetness as height. At ${EDGE} of it the water stands level with the sand: the hollows
  // of the small relief fill before that and its crests drown after, and a pool's floor falls away
  // a third faster. Marks too small to tell apart in this pixel do not move the water's edge.
  float over = ${EDGE} - wet;
  float h = (over > 0.0 ? over : 1.3 * over) * uWater.y + (Hm.b - 0.5) * hH + (A.b - 0.42) * hR * told + B.b * hL * told + fleck * uFleck.y - uWater.x;
${opts.fine ? `
  // A second, finer layer of marks and grains, close by only.
  float near = 1.0 - smoothstep(4.0, 14.0, dist);
  if (near > 0.0) {
    vec4 A2 = texture2D(tRipple, vec2(gr.y, -gr.x) / (uRipple.x * 0.31) + 0.53);
    float hF = uRipple.z * near * (0.4 + 0.6 * markAmt);
    sA += (A2.gr * vec2(-1.0, 1.0) * 2.0 - vec2(-1.0, 1.0)) * (${KINDS.ripple.k.toFixed(1)} * hF / (uRipple.x * 0.31));
    h += (A2.b - 0.42) * hF;
  }` : ''}
  // The slopes are in the pictures' own axes: turn them to the world's (x, z).
  vec2 sG = vec2(cr * sA.x + sr * sA.y, -sr * sA.x + cr * sA.y) + 0.35 * sB + sH; // right, forward
  vec2 slope = uAxes.zw * sG.x + uAxes.xy * sG.y;
  float var = varA + varB;

  // Water covers what lies below its level. Where the marks are too small for this pixel, part of
  // it is water and part is sand: as much as there are hollows under the level.
  float edge = mix(0.24 * uWater.y, 0.0012, told);
  float water = clamp(0.5 - 0.5 * h / edge, 0.0, 1.0);
  // Which part is which: the flat is a litter of puddles a hand wide. A blot of the picture a few
  // pixels wide is water or sand as a whole, as many of them water as the share of water says, so
  // half-drained sand glitters. The blots are laid out in the map's space, where they keep their
  // size in the picture at any distance and still lie fixed on the ground; two sizes, a factor two
  // apart, take over from each other as the picture is drawn larger or smaller.
  vec2 fw = fwidth(fuv);
  float lvl = log2(max(max(fw.x, fw.y), 1e-7) * uSpark.y / 6.0);
  float l0 = floor(lvl);
  // Far off, where the flat is seen all but edge on, they draw out into streaks.
  vec2 guv = fuv * vec2(mix(0.07, 0.3, smoothstep(0.0, 0.035, fuv.y)), 1.0) / (exp2(l0) * 256.0);
  float chance = mix(textureLod(tGrain, guv, 0.0).b, textureLod(tGrain, guv * 0.5 + 0.37, 0.0).b, smoothstep(0.2, 0.8, lvl - l0));
  float glitter = uSpark.x * smoothstep(1.2, 3.5, fwd);
  water = mix(water, smoothstep(chance - 0.22, chance + 0.22, water * 1.3 - 0.15), glitter);
  float wetness = ${EDGE} - h / uWater.y;
  // Where a cast lies. Higher levels also look for casts that stand between the eye and this bit
  // of sand: seen this low, a mound a finger high hides a hand's width of the sand behind it, and
  // that is most of what is seen of it.
  float castSeen = smoothstep(0.12, 0.4, B.b);
${opts.stand ? `
  if (hL > 0.001) {
    vec2 toward = vec2(dot(Vh, uAxes.zw), dot(Vh, uAxes.xy)) / uLumps.x;
    vec2 ddx = dFdx(uvB), ddy = dFdy(uvB);
    float reach = min(hL / grazing, 0.5);
    for (int i = 1; i <= ${opts.stand}; i++) {
      float t = reach * float(i) / ${opts.stand.toFixed(1)};
      float hb = textureGrad(tLumps, uvB + toward * t, ddx, ddy).b * hL;
      castSeen = max(castSeen, smoothstep(0.0, 0.3 * hL, hb - t * grazing));
    }
  }` : ''}
  float onCast = max(castSeen * castAmt, fleck);

  // Wind ripples on standing water.
  vec2 drift = uWindDir * (uTime * 0.05 * uWindSpeed / 3.0);
  vec4 W1 = texture2D(tWave, (vWorld.xz - drift) / uWave.x);
  vec4 W2 = texture2D(tWave, (vWorld.zx * vec2(1.0, -1.0) - drift.yx * 1.7) / (uWave.x * 2.3) + 0.37);
  vec2 w1 = W1.rg * 2.0 - 1.0;
  vec2 w2 = W2.rg * 2.0 - 1.0;
  float ruffle = uWave.y * (uWindSpeed / 3.0);
${opts.wind ? `
  // Gusts ruffle the water in patches that travel with the wind; between them it lies still.
  ruffle *= 0.25 + 1.5 * smoothstep(0.75, 1.5, kdWindStrength(vWorld.xz * 6.0) / max(uWindSpeed / 3.0, 0.05));` : ''}
  // The thinner the water, the less the wind moves it.
  ruffle *= 0.25 + 0.75 * smoothstep(0.0, 0.3, -over);
  // Ripples no longer told apart in this pixel are left to its roughness: drawn anyway, lines
  // that small beat against the pixel grid.
  float rippleSeen = 1.0 - smoothstep(0.2, 1.0, footprint / (uWave.x / 9.0));
  vec2 wv = (w1 + w2) * ruffle * rippleSeen;
  // Ripples too small for this pixel still tilt its mirror: what the picture's smaller copies lost.
  float lost = mix(W1.a + W2.a, max(W1.a - dot(w1, w1), 0.0) + max(W2.a - dot(w2, w2), 0.0), rippleSeen);
  // Water this shallow is never a true mirror: the lightest air wrinkles it, and thin water over
  // marks most of all.
  float sigmaW = sqrt(ruffle * ruffle * lost + uFilm.w * uFilm.w);
  sigmaW = mix(max(sigmaW, uFilm.z), sigmaW, smoothstep(0.0, 0.2, -over));
  // Seen this low, the facets that tilt toward the eye fill most of the view: the mean of what is
  // seen tilts by this much (1.25 sigma seen along the surface, sigma squared over the angle from above).
  float tiltW = sigmaW * sigmaW / (grazing + 0.8 * sigmaW);

  // What the sand is made of. Wet sand is darker than dry and shines a little, a cast is darker still.
  float shine = smoothstep(uWater.z - 0.1, uWater.z + 0.15, wetness) * (1.0 - 0.85 * onCast);
  float damp = clamp(wetness * 2.5 + 0.4, 0.0, 1.0);
  vec3 sand = uSand * mix(1.0, 0.55, damp) * mix(1.0, uLumps.z, onCast) * (0.85 + 0.3 * slow.b) * (0.82 + 0.36 * Hm.b);
  vec3 base = sand * uSkyLight;
  // Seen all but edge on, far off, only the tops of the sand's small relief show, and they lie
  // level and wet: the far flat is smoother and shinier to the eye than the same sand close by.
  float edgeOn = 1.0 - smoothstep(0.004, 0.035, grazing);
  float gloss = mix(mix(uWave.z, uFilm.y, shine), uFilm.y, 0.9 * edgeOn) * (1.0 - 0.85 * onCast);
  float rough = mix(uWave.w, uFilm.x, shine) * (1.0 - 0.75 * edgeOn);
  float sigma = min(sqrt(var + rough * rough), 0.45);

  // The sand, and the water lying on it: level but for the wind, a mirror of the low sky, with the
  // bed showing a little through what it does not mirror.
  vec3 sum = vec3(0.0);
  float wsum = 0.0;
${tapCode}
  vec3 col = sum / max(wsum, 1e-5);
  sum = vec3(0.0);
  wsum = 0.0;
${opts.taps >= 3 ? `
  wzFacet(wv, -0.9 * sigmaW, 0.27, V, Vh, base * 0.55, 1.0, 0.0, sum, wsum);
  wzFacet(wv, 0.2 * sigmaW, 0.46, V, Vh, base * 0.55, 1.0, 1.0, sum, wsum);
  wzFacet(wv, 1.3 * sigmaW, 0.27, V, Vh, base * 0.55, 1.0, 0.0, sum, wsum);` : `
  wzFacet(wv, tiltW, 1.0, V, Vh, base * 0.55, 1.0, 0.0, sum, wsum);`}
  col = mix(col, sum / max(wsum, 1e-5), water);
  slope = mix(slope, wv, water);
  gloss = mix(gloss, 1.0, water);

  // The host's birds, mirrored where the surface mirrors.
  if (uFlock.x > 0.5) {
    vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
    vec3 r = reflect(-V, n);
    r.y = max(r.y, 0.003);
    vec4 c = uFlockVP * vec4(r, 0.0);
    vec2 uv = c.xy / max(c.w, 1e-4) * 0.5 + 0.5;
    if (c.w > 1e-4 && uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) {
      vec4 birds = texture2D(tFlock, uv);
      if (birds.a > 0.004) {
        float f = (0.02 + 0.98 * pow(1.0 - max(dot(n, V), 0.0), 5.0)) * gloss;
        vec3 light = wzUncurve(wzLinear(birds.rgb / birds.a)) / max(uFlock.y, 1e-3);
        col = mix(col, mix(col, light, f), birds.a);
      }
    }
  }

  col = kdApplyHaze(col, vView, viewMatrix);
  gl_FragColor = vec4(col, 1.0);
}`;
}

// The far shore: a low dark line of land along the horizon.
export const SHORE_VERT = /* glsl */ `
uniform float uShoreHeight;
varying vec3 vView;
void main() {
  vec3 p = position;
  p.y *= uShoreHeight;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vView = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`;

export const SHORE_FRAG = /* glsl */ `
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>
uniform vec3 uShoreColor;
uniform vec3 uSkyLight;
varying vec3 vView;
void main() {
  vec3 col = kdApplyHaze(uShoreColor * uSkyLight, vView, viewMatrix);
  gl_FragColor = vec4(col, 1.0);
}`;
