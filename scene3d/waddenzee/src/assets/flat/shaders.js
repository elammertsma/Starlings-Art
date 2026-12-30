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

// opts: { taps: 1 | 3 | 5, bicubic, wind }
export function flatFrag(opts) {
  const EDGE = '0.6';
  const taps = TAPS[opts.taps] || TAPS[1];
  // The middle tap of a still pool is read smoothly where the level asks for it.
  const middle = (taps.length - 1) / 2;
  // Fewer directions mirrored cannot blur what the grain scatters: it shows as a pattern of scales
  // where more directions give an even, soft shine. So the fewer, the less the grain scatters.
  const scatter = { 1: 0.25, 3: 0.6 }[taps.length] || 1;
  const sandTaps = taps
    .map(([t, w], i) => `  wzFacet(slopeWet, ${t.toFixed(2)} * sigma, ${w.toFixed(2)}, V, Vh, base, gloss, ${opts.bicubic && i === middle ? 'step(0.9, soak)' : '0.0'}, sum, wsum);`)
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
uniform sampler2D tStreak;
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
uniform vec4 uWater;         // x: how much the grain under wet sand's film scatters its mirror image, z: how much the grain breaks up its shine, w: wetness outside the map
uniform vec4 uWave;          // x: width of the wave picture (m), y: steepness of the wind ripples, z: how strongly the low light models the sand, w: how dark soaked sand is against dry
uniform vec4 uHummock;       // x: width of the hummock picture (m), y: height of the swells (m)
uniform vec3 uSand;          // the sand's own color, dry
uniform vec2 uFleck;         // x: how many flecks stand out of the wet (0..1), y: one drawn pixel, as a slope of the line of sight
uniform vec4 uTread;         // trodden sand: x: width of a footprint-sized hollow (m), y: its depth (m), z: how sharply wet sand breaks up into film and sand (0: an even sheen), w: how many times wider than high a hollow is seen
uniform vec2 uFar;           // far off: x: wetter than the map says by this much, y: how strongly it breaks up into pools and bars
uniform vec4 uFilm;          // x: roughness of water and soaked sand (slope), y: how well soaked sand mirrors (1: as the water), z: height of the hand-wide dimples (m)
uniform vec4 uMottle;        // the sand's color: x: patchiness, y: grain, z: bits of shell
uniform vec3 uGlowDir;       // toward the bright sky low over the horizon
uniform vec3 uBed;           // the light that comes back out of shallow water: its bed under the sky overhead
uniform vec2 uVeil;          // the sea haze on the horizon: x: how thick, y: how high it reaches (slope)
uniform vec3 uVeilColor;     // its color, as light
uniform vec2 uDamp;          // damp sand: x: how much it shines, y: how rough (slope)
uniform vec3 uTint;          // what water and wet sand take out of the sky they mirror
uniform vec3 uSkyLight;      // light of the whole sky on a level surface, over pi
varying vec3 vWorld;
varying vec3 vView;

${opts.bicubic ? BICUBIC : BILINEAR}

// The sky in direction d: clear sky, and the clouds where the main view's picture of them reaches.
// Beyond its edges the cloud at the edge carries on: a mirror image should not end in open sky.
// 'smoothly' reads the cloud picture with a smooth curve between its pixels, as the sky itself
// does: for the one image a still pool shows sharp. Rough surfaces blur it anyway.
// The layout map, read smoothly. A cell of it is many pixels wide in the picture, and read
// straight (each value a blend of its four cells) its cells show as blocks with creased edges
// wherever something is cut off at a level of it, as the water's edge is. This is the smooth
// curve through the same cells, from four blended lookups.
vec4 wzLayout(vec2 uv) {
  vec2 size = vec2(textureSize(tLayout, 0));
  vec2 x = uv * size - 0.5;
  vec2 f = fract(x);
  vec2 i = x - f;
  vec2 f2 = f * f, f3 = f2 * f;
  vec2 w0 = (1.0 - 3.0 * f + 3.0 * f2 - f3) / 6.0;
  vec2 w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0;
  vec2 w3 = f3 / 6.0;
  vec2 w2 = 1.0 - w0 - w1 - w3;
  vec2 g0 = w0 + w1, g1 = w2 + w3;
  vec2 a = (i - 0.5 + w1 / g0) / size;
  vec2 b = (i + 1.5 + w3 / g1) / size;
  return g0.y * (g0.x * texture2D(tLayout, a) + g1.x * texture2D(tLayout, vec2(b.x, a.y))) +
    g1.y * (g0.x * texture2D(tLayout, vec2(a.x, b.y)) + g1.x * texture2D(tLayout, b));
}

float wzSatin; // 1 on sand that is only damp, 0 on water: see wzSky
float wzClear; // how clearly the surface shows the clouds: 1 water, little on wet sand
vec3 wzSky(vec3 d, float smoothly) {
  d.y = max(d.y, 0.003);
  d = normalize(d);
  vec3 col = kdAtmosphere(d);
  // Wet sand is too rough a mirror to show a cloud: it gives back the sky's glow, evened out.
  if (uCloudTex.z > 0.5) col *= mix(0.8, 1.0, wzClear);
  if (uCloudTex.z > 0.5 && wzClear > 0.01) {
    vec4 c = uMainVP * vec4(d, 0.0);
    if (c.w > 1e-4) {
      vec2 hp = 0.5 / uCloudTex.xy;
      vec2 uv = clamp(c.xy / c.w * 0.5 + 0.5, hp, 1.0 - hp);
      vec4 cl;
      if (smoothly > 0.5) cl = wzCloudsSmooth(uv);
      else cl = texture2D(tClouds, uv);
      col = mix(col, col * cl.a + cl.rgb, wzClear);
    }
  }
  // The lowest sliver of sky is not sky: the far shore stands there with the sea haze over it
  // (see VEIL_FRAG), and the farthest water mirrors those.
  col = kdHazeSky(col, d);
  float veil = max(1.0 - d.y / uVeil.y, 0.0);
  vec3 veilLight = kdHazeSky(uVeilColor, d);
  col = mix(col, veilLight, uVeil.x * veil * veil);
  // What mirrors the very lowest of it is water far off, seen through that same haze: it shows the
  // haze and none of the shapes of the clouds.
  col = mix(col, veilLight, 0.4 * (1.0 - smoothstep(0.015, 0.045, d.y)));
  // Water this shallow gives the sky back a little dimmer and warmer than it is.
  // Sand that is only damp is a rough mirror: what it gives back is drawn from much more of the
  // sky than the strip low over the horizon, so it has that strip's brightness and less of its
  // color. Left as it is, the yellow of the glow on mauve sand comes out green.
  col = mix(col, dot(col, vec3(0.3, 0.55, 0.15)) * vec3(1.2, 0.87, 0.93), wzSatin);
  return col * uTint;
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
  vec3 lit = base * (0.55 + 0.45 * n.y);
  if (gloss > 0.004) lit = mix(lit, wzSky(reflect(-V, n), smoothly), f * gloss);
  sum += seen * lit;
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
  // How much ground one pixel covers along its longer side (m).
  float footprint = max(length(dFdx(vWorld.xz)), length(dFdy(vWorld.xz)));

  // The small relief. The ripple marks lie across the view, turned a little.
  float cr = cos(uRipple.w), sr = sin(uRipple.w);
  vec2 gr = vec2(cr * g.x - sr * g.y, sr * g.x + cr * g.y);
  vec2 uvA = gr / uRipple.x;
  vec2 uvB = g / 2.4;
  vec4 A = texture2D(tRipple, uvA);
  vec4 B = texture2D(tLumps, uvB);
  // The swells, and the same picture read at other sizes: much larger as a slow unevenness many
  // strides wide (where the marks are strong, where casts lie, a wobble in every edge of the map),
  // and much smaller, turned, as dimples a hand wide.
  vec4 Hm = texture2D(tHummock, g / uHummock.x);
  vec4 slow = texture2D(tHummock, g.yx / (uHummock.x * 7.3) + 0.31);
  float dimpleSize = uHummock.x * 0.21;
  vec4 Hd = texture2D(tHummock, vec2(g.x + g.y, g.y - g.x) / dimpleSize + 0.61);
  luv += (vec2(slow.b, Hm.b) - 0.5) * vec2(0.008, 0.012) * min(luv.y * 6.0, 1.0);
  vec4 lay = wzLayout(clamp(luv, 0.002, 0.998));
  float wet = mix(uWater.w, lay.r, inMap);
  float glitter = lay.g * inMap;
  // Far off the flat is bars of sand between long pools, which seen this low are thin strips of
  // water stacked over each other, each a few pixels high. They are laid out in the map's own
  // space (to the side over forward, eye height over forward), where a strip keeps its size in the
  // picture, and lie fixed on the ground all the same.
  vec2 fuv = vec2(g.x / fwd, uCam0.y / fwd);
  float farK = 1.0 - smoothstep(0.01, 0.028, fuv.y);
  vec4 Hf = texture2D(tHummock, fuv * vec2(0.8, 75.0) + 0.17);
  wet = mix(wet, clamp(wet + uFar.x, 0.0, 0.45) * mix(1.0, smoothstep(0.3, 0.7, Hf.b), uFar.y), farK);
  // The creek: one narrow channel that runs in from the left, where the photo has it. The map's
  // blur would smear it over the sand beside it, so it is drawn as a line, and the sand along it
  // is wet but not under water.
  float creekQ = fuv.x < -0.4686 ? mix(0.0612, 0.0904, (fuv.x + 0.4686) / -0.2358) : mix(0.0612, 0.0451, (fuv.x + 0.4686) / 0.3073);
  creekQ += (slow.b - 0.5) * 0.002 + fuv.y * (0.02 * sin(fuv.x * 43.0) + 0.012 * sin(fuv.x * 101.0 + 1.3));
  float creekWide = 0.024 * (0.3 + 1.4 * smoothstep(0.15, 0.85, Hm.b)) * (0.3 + 0.7 * smoothstep(-0.22, -0.6, fuv.x));
  float creekOff = abs(fuv.y - creekQ) / (creekWide * fuv.y);
  float creekEnd = smoothstep(-0.17, -0.23, fuv.x);
  // What the map holds of the creek is a smear beside it: only the line counts.
  float creekFar = abs(fuv.y - creekQ) / (0.036 * fuv.y);
  wet = min(wet, mix(0.3, 1.0, max(smoothstep(2.0, 9.0, creekFar), 1.0 - creekEnd)));
  // Its banks are as wet as it is, and dry out upward and downward as the pool's do.
  wet = max(wet, ${EDGE} * 0.98 * (1.0 - smoothstep(0.3, 4.5, creekFar)) * creekEnd);
  wet = max(wet, (1.0 - smoothstep(0.3, 1.0, creekOff)) * creekEnd * 0.585);


  // Marks are strongest on sand that drains last, and fade under standing water and on the high banks.
  float markAmt = (0.35 + 0.65 * smoothstep(0.08, 0.45, wet)) * (1.0 - 0.85 * smoothstep(0.6, 0.8, wet)) * (0.55 + 0.9 * slow.b);
  float hR = uRipple.y * markAmt;
  // Casts and shells lie on drained sand, thickest in patches.
  float castAmt = uLumps.w * (1.0 - 0.6 * smoothstep(0.22, 0.42, wet)) * (1.0 - smoothstep(0.5, 0.6, wet)) * (0.6 + 0.4 * smoothstep(0.2, 0.55, 1.0 - slow.b)) * (1.0 - smoothstep(4.6, 7.0, fwd));
  float hL = uLumps.y * castAmt;
  vec2 sA = (A.rg * 2.0 - 1.0) * (${KINDS.ripple.k.toFixed(1)} * hR / uRipple.x);
  vec2 sB = (B.rg * 2.0 - 1.0) * (${KINDS.lumps.k.toFixed(1)} * hL / 2.4);
  float varA = max(A.a - dot(A.rg * 2.0 - 1.0, A.rg * 2.0 - 1.0), 0.0) * pow(${KINDS.ripple.k.toFixed(1)} * hR / uRipple.x, 2.0);
  float varB = max(B.a - dot(B.rg * 2.0 - 1.0, B.rg * 2.0 - 1.0), 0.0) * pow(${KINDS.lumps.k.toFixed(1)} * hL / 2.4, 2.0);
  // The swells stand out most where the sand is neither bank nor pool: there their hollows are puddles.
  float hH = uHummock.y * (0.5 + 0.5 * smoothstep(0.05, 0.4, wet));
  vec2 sH = (Hm.rg * 2.0 - 1.0) * (${KINDS.hummock.k.toFixed(1)} * hH / uHummock.x);
  float hD = uFilm.z * (0.5 + 0.5 * slow.a * 4.0);
  vec2 sd = (Hd.rg * 2.0 - 1.0) * (${KINDS.hummock.k.toFixed(1)} * hD / dimpleSize);
  vec2 sD = vec2(sd.x - sd.y, sd.x + sd.y);
  // Flecks: whatever stands a finger high out of the wet (casts, shells, crests of marks) covers
  // more of the view than the ground it stands on, so far off it stays a fleck a few pixels wide
  // however far it is. They are read in the map's own space, where a cell is as large in the
  // picture at any distance, and still lie fixed on the ground.
  float fleck = max(texture2D(tLumps, fuv * vec2(17.0, 41.0)).b, 0.8 * texture2D(tLumps, fuv.yx * vec2(23.0, 8.3) + 0.37).b);
  fleck = smoothstep(0.15, 0.5, fleck) * uFleck.x * (0.35 + 0.65 * smoothstep(0.25, 0.6, slow.b)) * smoothstep(1.5, 4.0, fwd);
  // The same goes for hollows: far off, the ones a pixel can show are strides long, and seen this
  // low they are dashes. They hold the last water, and where they are dry they are darker, damp sand.
  vec4 P = texture2D(tHummock, fuv * vec2(6.0, 30.0) + 0.3);
  // And for the grit of the flat, the puddles and lumps a few pixels wide that make wet sand glitter.
  vec4 Gs = texture2D(tGrain, fuv * vec2(4.4, 8.8));
  float inPicture = smoothstep(1.0, 4.0, fwd);
  // Beside the water they are full or dry, which makes its shore ragged; farther up the sand is
  // evenly damp and they hardly show.
  float hollow = ((P.b - 0.5) * 0.45 + (Gs.b - 0.5) * 0.8) * inPicture * mix(0.25, 1.0, smoothstep(0.3, 0.55, wet));
  // Trodden sand: hollows and scuffs pressed in by a day of walkers, with the sand they threw up
  // between them. Their height, 0 the floor of a hollow and 1 the top of what stands between,
  // says where a film of water lies on wet sand and where the sand is damp.
  // Seen from this low, a hollow is a level streak: many times wider in the picture than it is
  // high (uTread.w times). So the hollows are laid out where a cell is that shape at any distance:
  // across, in meters on the ground; away, in shares of the distance. They lie fixed on the ground
  // and grow toward the eye. They come in four sizes, each half the one before, and a size counts
  // only where it is drawn a few pixels high: anything smaller than the picture's own pixels shows
  // as loose pixels, not as sand. So the nearer the sand, and the more pixels a level draws, the
  // finer its detail. Beyond where the largest can be drawn, streaks a few pixels high stand in
  // for them, laid out in the picture's own space.
  float pixel = uFleck.y; // one drawn pixel, as a slope of the line of sight
  float lf = log(fwd);
  vec4 reach = vec4(0.05, 0.025, 0.0125, 0.00625); // how long a hollow of each size is, as a share of its distance
  vec4 across = reach * (uTread.w * uCam0.y); // and how wide (m)
  vec4 high = reach * (uCam0.y / (pixel * fwd)); // how many pixels high each is drawn
  // The finest that can be drawn carries the picture; the larger ones under it only gather it
  // into patches.
  // (A streak of the picture is about two of its cells high, so a layer counts from where a cell
  // is most of a pixel.)
  vec4 can = smoothstep(0.4, 0.8, high);
  vec4 wS = can * (1.0 - 0.92 * vec4(can.yzw, 0.0));
  float wF = 1.0 - can.x;
  // The streak picture holds 16 cells across and 128 up.
  float S0 = texture2D(tStreak, vec2(g.x / (across.x * 16.0), lf / (reach.x * 128.0)) + 0.21).b;
  float S1 = texture2D(tStreak, vec2(g.x / (across.y * 16.0) + 0.37, lf / (reach.y * 128.0) + 0.61)).b;
  float S2 = texture2D(tStreak, vec2(g.x / (across.z * 16.0) + 0.83, lf / (reach.z * 128.0) + 0.19)).b;
  float S3 = texture2D(tStreak, vec2(g.x / (across.w * 16.0) + 0.11, lf / (reach.w * 128.0) + 0.47)).b;
  float SF = texture2D(tStreak, fuv / (vec2(uTread.w * 16.0, 128.0) * pixel) + 0.43).b;
  float wAll = wS.x + wS.y + wS.z + wS.w + wF;
  float treadH = (wS.x * S0 + wS.y * S1 + wS.z * S2 + wS.w * S3 + wF * SF) / wAll;
  // Layers added lie mostly near the middle: spread them evenly again, as many under any level as it says.
  treadH = clamp((treadH - 0.5) * 1.15 * wAll / sqrt(dot(wS, wS) + wF * wF) + 0.5, 0.0, 1.0);
  // Close by the footprints also shape the sand, for the low light to model. Standing water has
  // smoothed them away.
  float treadSeen = 1.0 - smoothstep(0.3, 1.0, footprint / uTread.x);
  vec4 T1 = texture2D(tGrain, g / (uTread.x * 42.0) + 0.21);
  float hT = uTread.y * treadSeen * (1.0 - smoothstep(${EDGE} - 0.1, ${EDGE} + 0.02, wet));
  vec2 sT = (T1.rg * 2.0 - 1.0) * (${KINDS.grain.k.toFixed(1)} * hT / (uTread.x * 42.0));
  // How far the map's wetness is from the water's edge: under 0 is open water, deeper inward.
  float over = ${EDGE} - wet;
  // A second, finer layer of marks close by.
  float near = 1.0 - smoothstep(4.0, 14.0, dist);
  vec4 A2 = texture2D(tRipple, vec2(gr.y, -gr.x) / (uRipple.x * 0.31) + 0.53);
  float hF = uRipple.z * near * (0.4 + 0.6 * markAmt);
  sA += (A2.gr * vec2(-1.0, 1.0) * 2.0 - vec2(-1.0, 1.0)) * (${KINDS.ripple.k.toFixed(1)} * hF / (uRipple.x * 0.31));
  // Marks too small for this pixel to tell apart are left out: drawn anyway, lines that small beat
  // against the pixel grid, and on wet sand that shows as scales.
  sA *= 1.0 - smoothstep(0.2, 0.8, footprint / (uRipple.x / ${KINDS.ripple.crests.toFixed(1)}));
  // The slopes are in the pictures' own axes: turn them to the world's (x, z).
  vec2 sG = vec2(cr * sA.x + sr * sA.y, -sr * sA.x + cr * sA.y) + 0.35 * sB + sH + sD + sT; // right, forward
  vec2 slope = uAxes.zw * sG.x + uAxes.xy * sG.y;

  // Clods and casts. Seen this low, what shows of one is its side, not the ground it covers: it
  // stands a hand high and hides a stride of sand behind it. So they are laid out where a cell is as
  // wide as a clod and as long as the sand one hides (a share of its distance, which is how far it
  // reaches up the picture), and each fills its cell as it would the view. They lie fixed on the
  // ground and grow toward the eye as anything does. Two sizes, the small ones many more.
  float along = log(fwd);
  // No two are the same shape: the swells' small picture bends each out of round.
  vec2 bend = (Hd.rg - 0.5) * 0.1;
  vec4 C1 = texture2D(tLumps, vec2(g.x / (uLumps.x * 1.5), along * 0.75) + 0.13 + bend, -0.7);
  vec4 C2 = texture2D(tLumps, vec2(g.x / (uLumps.x * 0.38) + 0.57, along * 2.9 + 0.29) + bend * 1.6);
  vec4 C3 = texture2D(tLumps, vec2(g.x / (uLumps.x * 0.75) + 0.31, along * 1.5 + 0.77) - bend.yx * 1.3);
  float clodH = max(max(C1.b, C3.b), 0.7 * C2.b);
  float castSeen = max(max(smoothstep(0.09, 0.2, C1.b), smoothstep(0.09, 0.2, C3.b)), smoothstep(0.13, 0.25, C2.b));
  // Its top, toward the far side, catches the glow.
  float rim = castSeen * (1.0 - castSeen) * 4.0 * castAmt * smoothstep(0.1, 0.5, max(max(1.0 - 2.0 * C1.g, 1.0 - 2.0 * C3.g), 1.0 - 2.0 * C2.g));
  float onCast = max(castSeen * castAmt, fleck);
  // How wet the sand is. Under the water's edge it is water. Beside it the sand is as wet as the
  // water and mirrors as much, and from there it dries: the map says how much of its shine is left.
  // Wet sand is not evenly wet. Its hollows hold a film of water, which mirrors, and what stands
  // between them is sand: the share says how high the film stands in the small relief, so that
  // much of the sand is film, in the shapes of its hollows. Almost dry, only the deepest of them
  // still glint; at the water's edge only the tops stand out, which makes the shore ragged.
  float share = clamp(wet / ${EDGE}, 0.0, 1.0);
  share *= share;
  float ph = fuv.y * 250.0 + 0.5 * slow.b + 0.25 * P.b;
  float seen = 1.0 - smoothstep(0.25, 0.5, fwidth(ph));
  float grit = (Gs.b - 0.5) * (0.5 + 0.7 * min(glitter, 1.0)) + 0.12 * sin(6.2832 * ph) * seen;
  float pooled = smoothstep(${EDGE} - 0.03, ${EDGE} + 0.015, wet + (0.5 - treadH) * 0.06 * uTread.z);
  float even = clamp(share * (1.0 + 2.0 * uWater.z * grit * (1.0 - share)), 0.0, 1.0);
  // The edge of the film is as soft as a pixel is wide in that relief: no stair steps.
  float soft = clamp(1.5 * fwidth(treadH), 0.1, 0.4);
  float film = smoothstep(-soft, soft, even * (0.75 + 0.25 * even) * (1.0 + 2.0 * soft) - soft - treadH);
  // Sand that is all but dry has no film left: a last few full hollows would be single bright
  // specks, which read as faults in the picture, not as water.
  film *= smoothstep(0.08, 0.3, even);
  float wetS = mix(even, film, uTread.z) * (1.0 - 0.9 * onCast);
  wetS = max(wetS, pooled);

  // Wind ripples on standing water: faint, the water is a mirror.
  vec2 blown = uWindDir * (uTime * 0.05 * uWindSpeed / 3.0);
  vec4 W1 = texture2D(tWave, (vWorld.xz - blown) / uWave.x);
  vec4 W2 = texture2D(tWave, (vWorld.zx * vec2(1.0, -1.0) - blown.yx * 1.7) / (uWave.x * 2.3) + 0.37);
  vec2 w1 = W1.rg * 2.0 - 1.0;
  vec2 w2 = W2.rg * 2.0 - 1.0;
  float ruffle = uWave.y * (uWindSpeed / 3.0)${opts.wind ? '' : ' * 0.5'};
${opts.wind ? `
  // Gusts ruffle the water in patches that travel with the wind; between them it lies still.
  ruffle *= 0.4 + 1.5 * smoothstep(0.75, 1.5, kdWindStrength(vWorld.xz * 6.0) / max(uWindSpeed / 3.0, 0.05));` : ''}
  // The thinner the water, the less the wind moves it.
  ruffle *= 0.25 + 0.75 * smoothstep(0.0, 0.3, -over);
  // Ripples no longer told apart in this pixel are left to its roughness: drawn anyway, lines
  // that small beat against the pixel grid.
  float rippleSeen = 1.0 - smoothstep(0.2, 1.0, footprint / (uWave.x / 9.0));
  vec2 wv = (w1 + w2) * ruffle * rippleSeen;

  // The sand's own color. Wet sand is darker than dry, a cast darker still. It is patchy at every
  // size, from the slow unevenness down to grains, and strewn with pale bits of shell; all of that
  // less where it is soaked and smoothed.
  float detail = 1.0 - 0.7 * wetS;
  float dark = max(wetS, smoothstep(0.0, 0.6, share) * (1.0 - onCast));
  vec4 Gr = texture2D(tGrain, g / 0.43);
  vec4 Gr2 = texture2D(tGrain, g.yx / 2.9 + 0.19);
  float patches = (slow.b - 0.5) * 0.8 + (Gr2.b - 0.5) * 0.4 + (Hm.b - 0.5) * 0.8 + (Hd.b - 0.5) * 0.4 + hollow * 0.3 + (treadH - 0.5) * 0.9 * min(uTread.y / 0.01, 1.5);
  float mottle = max(1.0 + uMottle.x * detail * patches, 0.3) * (1.0 + uMottle.y * detail * (Gr.b - 0.5));
  float shell = smoothstep(0.62, 0.85, texture2D(tLumps, g.yx / 0.71 + 0.23).b) * uMottle.z * (1.0 - 0.6 * wetS) * (1.0 - onCast);
  vec3 albedo = uSand * mix(1.0, uWave.w, dark) * mix(1.0, uLumps.z, onCast) * mottle * (1.0 + 2.0 * rim);
  albedo = mix(albedo, vec3(0.42, 0.38, 0.34), shell);
  // Its light: the whole sky, and the bright sky low ahead, which models the relief. A slope that
  // faces the glow is lit, the near side of every mark and cast lies in its own shade.
  vec3 nS = normalize(vec3(-slope.x, 1.0, -slope.y));
  float lit = min(max(dot(nS, uGlowDir), 0.0) / uGlowDir.y, 3.0);
  vec3 base = albedo * uSkyLight * mix(1.0, lit, uWave.z);

  // Wet sand carries a film of water and mirrors the low sky as the pools do, dimmer and broken
  // up by the sand's own relief; the wetter, the more and the smoother. Dry sand mirrors nothing.
  // Farther from the water the sand is only damp: a faint, rough shine that takes its color from
  // higher in the sky, and none at all on the driest banks.
  // The hollows between the swells stay damp longest.
  float damp = max(smoothstep(0.1, 0.5, wet), 0.25 * (1.0 - smoothstep(0.2, 0.45, Hm.b)) * smoothstep(0.03, 0.25, wet)) * (1.0 - 0.8 * onCast);
  // The floors of the trodden hollows stay damp, what stands between them dries first.
  damp *= mix(1.0, 1.0 - smoothstep(0.3, 0.75, treadH), 0.6 * uTread.z);
  // At the water's edge the film is the water's own surface: soaked sand there mirrors as fully as
  // the pool beside it, with the same ripples and the same light from below, so no shoreline shows.
  // From there the mirror fades out with height over the water, through damp, to dry.
  float soak = wetS * wetS;
  float gloss = max(uFilm.y * wetS * (0.6 + 0.4 * wetS), uDamp.x * damp);
  base = mix(base, uBed, soak);
  // The film lies level over the sand's small relief: little of its slopes shows in the mirror, and
  // its roughness is the film's own, whatever the sand under it is like.
  float sigma = mix(uDamp.y, uFilm.x, wetS);
  // The film on sand lies over its grain, which tilts every bit of it another way: no image of the
  // sky holds together in it, only its light and color. That is what tells wet sand from water,
  // which lies level. At the water's edge, where the grain drowns, the two are the same.
  vec2 slopeWet = mix(slope * 0.3 * (1.0 - wetS) + (Gs.rg - 0.5) * (${scatter.toFixed(2)} * uWater.x * (1.0 - share * share)), wv, pooled);
  wzSatin = 0.7 * (1.0 - wetS);
  wzClear = mix(0.45, 1.0, max(share, wetS));
  vec3 sum = vec3(0.0);
  float wsum = 0.0;
${sandTaps}
  vec3 col = sum / max(wsum, 1e-5);
  // A glint is the brightest the sky has to give: the facet that catches the glow.
  // Where the photo glitters the hollows are small and catch the brightest of the sky.
  col *= 1.0 + 0.3 * glitter * soak;
  vec2 slopeSeen = slopeWet;
  float mirror = gloss;

  // The host's birds, mirrored where the surface mirrors.
  if (uFlock.x > 0.5 && mirror > 0.02) {
    vec3 n = normalize(vec3(-slopeSeen.x, 1.0, -slopeSeen.y));
    vec3 r = reflect(-V, n);
    r.y = max(r.y, 0.003);
    vec4 c = uFlockVP * vec4(r, 0.0);
    vec2 uv = c.xy / max(c.w, 1e-4) * 0.5 + 0.5;
    if (c.w > 1e-4 && uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) {
      vec4 birds = texture2D(tFlock, uv);
      if (birds.a > 0.004) {
        float f = (0.02 + 0.98 * pow(1.0 - max(dot(n, V), 0.0), 5.0)) * mirror;
        vec3 light = wzUncurve(wzLinear(birds.rgb / birds.a)) / max(uFlock.y, 1e-3);
        col = mix(col, mix(col, light, f), birds.a);
      }
    }
  }

  col = kdHazeOver(col, vView, viewMatrix, uHaze.x - kdHazeAdded());
  // The farthest of the flat dissolves in the sea haze that stands on the horizon.
  col = mix(col, uVeilColor, uVeil.x * (0.5 * smoothstep(8.0, 60.0, fwd) + 0.5 * smoothstep(30.0, 400.0, fwd)));
  if (uHazeSky > 0.0) col = kdHazeOver(col, vView, viewMatrix, kdHazeAdded());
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

// The sea haze: a veil that stands on the horizon and thins out upward. The sky's own formula stays
// luminous down to the land; over a tidal flat the last degree or two is dulled by the air over
// the water, and the far shore and the farthest pools dissolve in it.
export const VEIL_VERT = /* glsl */ `
uniform vec2 uVeil;
uniform float uVeilFar;
varying float vUp;
varying vec3 vView;
void main() {
  vec3 p = position;
  vUp = p.y;
  p.y *= uVeil.y * uVeilFar;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vView = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`;

export const VEIL_FRAG = /* glsl */ `
#include <kd_shared_pars>
#include <kd_atmosphere>
#include <kd_haze>
varying vec3 vView;
uniform vec2 uVeil;
uniform vec3 uVeilColor;
varying float vUp;
void main() {
  float veil = 1.0 - vUp;
  vec3 col = uVeilColor;
  if (uHazeSky > 0.0) col = kdHazeOver(col, vView, viewMatrix, kdHazeAdded());
  gl_FragColor = vec4(col, uVeil.x * veil * veil);
}`;
