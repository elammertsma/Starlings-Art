// Temporal upscaling: the scene is drawn small, shifted by a part of a pixel in every frame, and the
// frames are gathered into one picture at full size.
//
// Each frame's pixels land at slightly different places of the full picture, so over some sixteen
// frames nearly every full-size pixel has been hit close to its middle. The gathered picture is as
// sharp as one drawn at full size, and its edges are smooth, for the price of the small one.
//
// The gathered picture is looked up where each thing was a frame ago. Plants write how far the wind
// moved them sideways into the small picture's alpha channel (1 plus a sixteenth per pixel), and sails
// write 3 there: their motion is a turn about the hub, worked out here per mill. When the camera moves,
// everything below the horizon is taken to stand on the water plane and everything above it to be far
// away. What is then still wrong (water, whatever comes out from behind something) is found out: a
// gathered color that no longer fits the colors around that spot in the last two frames is pulled in to
// them, so nothing leaves a trail. Two frames, because a stalk thinner than a pixel is missed by many.
import * as THREE from 'three';

export const PHASES = 16; // different shifts before they repeat
const FRESH = 0.2; // the share a fresh sample gets when it falls on the middle of a pixel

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
const SHIFTS = Array.from({ length: PHASES }, (_, i) => [halton(i + 1, 2) - 0.5, halton(i + 1, 3) - 0.5]);

const VERT = /* glsl */ `
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

const FRAG = /* glsl */ `
precision highp float;
precision highp int;
#define MILLS 5
uniform sampler2D tNow;     // this frame, small
uniform sampler2D tBefore;  // the frame before, small
uniform vec3 uShiftBefore;  // its shift, and 1 when it can be used
uniform vec2 uHub[MILLS];   // per mill: the hub on screen, pixels of the full picture
uniform vec4 uTurn[MILLS];  // per mill: 2 x 2 matrix from a place (from the hub) to how far it was off a frame ago
uniform sampler2D tPast;    // gathered so far, full size
uniform vec2 uFull;         // size of the full picture
uniform vec2 uSmall;        // size of the part of tNow that is in use
uniform vec2 uShift;        // how far this frame was shifted, in its own pixels
uniform vec4 uTake;         // x: share a fresh sample gets when it falls on the middle of the pixel, y: least share (after a start), z: 1 = the camera moved, w: how far gathered colors may stray
uniform mat4 uUnproject;    // screen to world direction, this frame
uniform mat4 uPastVP;       // world to screen, the frame before
uniform vec3 uEye;          // the camera's place now
uniform highp sampler2D tDepth; // depth of this frame, small (only with uSky)
uniform float uSky;         // 1: alpha gathers the share of each pixel that is open (for a host page, see embed.js); 0: alpha is 1
uniform vec2 uRange;        // the camera's near and far

// 1 where the view is open: nothing was drawn but the sky, which lies on the far plane, or nothing
// stands in front of the water. A host's birds show there, and are hidden everywhere else. The water
// counts as open because nothing can fly behind it: what is seen at or beyond the place where the
// line of sight meets the water plane (y = 0) is the water itself, or its bed. 2% short of it still
// counts, which is some 5 cm of height from this camera.
float skyAt(ivec2 p) {
  float d = texelFetch(tDepth, p, 0).r;
  if (d >= 1.0) return 1.0;
  vec4 far = uUnproject * vec4((vec2(p) + 0.5 - uShift) / uSmall * 2.0 - 1.0, 1.0, 1.0);
  vec3 dir = far.xyz / far.w - uEye;
  if (dir.y >= 0.0) return 0.0;
  float plane = uEye.y / -dir.y * uRange.y;
  float seen = uRange.x * uRange.y / (uRange.y - d * (uRange.y - uRange.x));
  return seen >= plane * 0.98 ? 1.0 : 0.0;
}

// Brightness and two color differences: colors around a spot fill a tighter box in these than in red, green, blue.
vec3 toY(vec3 c) { return vec3(0.25 * c.r + 0.5 * c.g + 0.25 * c.b, 0.5 * (c.r - c.b), -0.25 * c.r + 0.5 * c.g - 0.25 * c.b); }
vec3 fromY(vec3 c) { return vec3(c.x + c.y - c.z, c.x + c.z, c.x - c.y - c.z); }

// A sharp (Catmull-Rom) lookup in five taps: plain ones, repeated frame after frame, blur the picture away.
vec3 pastAt(vec2 uv) {
  vec2 p = uv * uFull;
  vec2 c = floor(p - 0.5) + 0.5;
  vec2 f = p - c;
  vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
  vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  vec2 w3 = f * f * (-0.5 + 0.5 * f);
  vec2 w2 = 1.0 - w0 - w1 - w3;
  vec2 w12 = w1 + w2;
  vec2 t0 = (c - 1.0) / uFull;
  vec2 t3 = (c + 2.0) / uFull;
  vec2 t12 = (c + w2 / w12) / uFull;
  vec4 s = vec4(textureLod(tPast, vec2(t12.x, t0.y), 0.0).rgb, 1.0) * (w12.x * w0.y)
    + vec4(textureLod(tPast, vec2(t0.x, t12.y), 0.0).rgb, 1.0) * (w0.x * w12.y)
    + vec4(textureLod(tPast, t12, 0.0).rgb, 1.0) * (w12.x * w12.y)
    + vec4(textureLod(tPast, vec2(t3.x, t12.y), 0.0).rgb, 1.0) * (w3.x * w12.y)
    + vec4(textureLod(tPast, vec2(t12.x, t3.y), 0.0).rgb, 1.0) * (w12.x * w3.y);
  return max(s.rgb / s.a, vec3(0.0));
}

void main() {
  vec2 at = gl_FragCoord.xy / uFull;
  // Where this pixel's middle lies among the small frame's pixels, and the nearest of those.
  vec2 q = at * uSmall + uShift;
  vec2 c = floor(q);
  vec2 grow = uFull / uSmall;
  ivec2 top = ivec2(uSmall) - 1;
  vec4 mid = texelFetch(tNow, clamp(ivec2(c), ivec2(0), top), 0);
  vec3 s = toY(mid.rgb);
  vec2 d = (c + 0.5 - q) * grow; // from this pixel's middle, in full-size pixels
  float hit = exp(-2.29 * dot(d, d));
  vec3 m1 = s;
  vec3 m2 = s * s;
  vec3 lo = s;
  vec3 hi = s;
  vec3 fresh = s * hit;
  float sum = hit;
  float move = mid.a - 1.0;
  float count = 1.0;
  float sky = 0.0, skyLo = 0.0, skyHi = 1.0;
  if (uSky > 0.5) {
    sky = skyAt(clamp(ivec2(c), ivec2(0), top));
    skyLo = skyHi = sky;
    sky *= hit;
  }
  for (int i = 0; i < 4; i++) {
    vec2 o = i == 0 ? vec2(-1.0, 0.0) : i == 1 ? vec2(1.0, 0.0) : i == 2 ? vec2(0.0, -1.0) : vec2(0.0, 1.0);
    vec4 n = texelFetch(tNow, clamp(ivec2(c + o), ivec2(0), top), 0);
    s = toY(n.rgb);
    d = (c + o + 0.5 - q) * grow;
    float w = exp(-2.29 * dot(d, d));
    fresh += s * w;
    sum += w;
    m1 += s;
    m2 += s * s;
    lo = min(lo, s);
    hi = max(hi, s);
    count += 1.0;
    // The motion of the thing that moves most: the edge of a sail belongs to the sail.
    if (abs(n.a - 1.0) > abs(move)) move = n.a - 1.0;
    if (uSky > 0.5) {
      float k = skyAt(clamp(ivec2(c + o), ivec2(0), top));
      sky += k * w;
      skyLo = min(skyLo, k);
      skyHi = max(skyHi, k);
    }
  }
  fresh /= sum;
  sky /= sum;
  if (uShiftBefore.z > 0.5) {
    vec2 b = floor(at * uSmall + uShiftBefore.xy);
    for (int i = 0; i < 5; i++) {
      vec2 o = i == 0 ? vec2(-1.0, 0.0) : i == 1 ? vec2(1.0, 0.0) : i == 2 ? vec2(0.0, -1.0) : i == 3 ? vec2(0.0, 1.0) : vec2(0.0);
      s = toY(texelFetch(tBefore, clamp(ivec2(b + o), ivec2(0), top), 0).rgb);
      m1 += s;
      m2 += s * s;
      lo = min(lo, s);
      hi = max(hi, s);
      count += 1.0;
    }
  }

  // How far what is seen here was off a frame ago, in full-size pixels.
  vec2 off = vec2(0.0);
  if (move > 0.6) {
    float near = 1e9;
    for (int i = 0; i < MILLS; i++) {
      vec2 r = gl_FragCoord.xy - uHub[i];
      float l = dot(r, r);
      if (l < near) {
        near = l;
        off = vec2(dot(uTurn[i].xy, r), dot(uTurn[i].zw, r));
      }
    }
  } else if (abs(move) > 0.001) {
    off.x = -move * 16.0;
  }

  vec3 past;
  float skyPast = 1.0;
  float known = 1.0;
  if (uTake.z < 0.5) {
    past = dot(off, off) < 0.0004 ? texelFetch(tPast, ivec2(gl_FragCoord.xy), 0).rgb : pastAt(at + off / uFull);
    if (uSky > 0.5) skyPast = dot(off, off) < 0.0004 ? texelFetch(tPast, ivec2(gl_FragCoord.xy), 0).a : textureLod(tPast, at + off / uFull, 0.0).a;
  } else {
    vec4 far = uUnproject * vec4(at * 2.0 - 1.0, 1.0, 1.0);
    vec3 dir = far.xyz / far.w - uEye;
    // On the water plane where the line of sight goes down, else far away.
    vec4 was = dir.y < 0.0 ? uPastVP * vec4(uEye + dir * (uEye.y / -dir.y), 1.0) : uPastVP * vec4(dir, 0.0);
    vec2 uv = was.xy / max(was.w, 1e-5) * 0.5 + 0.5 + off / uFull;
    known = (was.w > 0.0 && uv.x > 0.0 && uv.y > 0.0 && uv.x < 1.0 && uv.y < 1.0) ? 1.0 : 0.0;
    past = pastAt(clamp(uv, 0.0, 1.0));
    if (uSky > 0.5) skyPast = textureLod(tPast, clamp(uv, 0.0, 1.0), 0.0).a;
  }
  past = toY(past);

  // The colors around this spot in the new frame: their mean and spread. What was gathered may stray from
  // them by so much and no more.
  m1 /= count;
  vec3 spread = sqrt(max(m2 / count - m1 * m1, vec3(0.0))) * uTake.w + 0.004 * m1.x;
  vec3 low = max(lo, m1 - spread);
  vec3 high = min(hi, m1 + spread);
  vec3 held = clamp(past, min(low, high), max(low, high));
  float a = max(uTake.x * hit, uTake.y);
  a = mix(1.0, a, known);
  // The open share is gathered like a color: all open or all closed around the spot in the new frame
  // settles it at once, so a turning sail leaves no trail in it.
  float alpha = uSky > 0.5 ? mix(clamp(skyPast, skyLo, skyHi), sky, a) : 1.0;
  gl_FragColor = vec4(max(fromY(mix(held, fresh, a)), vec3(0.0)), alpha);
}`;

export function createTemporal(pass) {
  const material = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms: {
      tNow: { value: null },
      tPast: { value: null },
      tBefore: { value: null },
      uShiftBefore: { value: new THREE.Vector3() },
      uHub: { value: Array.from({ length: 5 }, () => new THREE.Vector2()) },
      uTurn: { value: Array.from({ length: 5 }, () => new THREE.Vector4()) },
      uFull: { value: new THREE.Vector2(1, 1) },
      uSmall: { value: new THREE.Vector2(1, 1) },
      uShift: { value: new THREE.Vector2() },
      uTake: { value: new THREE.Vector4(FRESH, 1, 0, 1.25) },
      uUnproject: { value: new THREE.Matrix4() },
      uPastVP: { value: new THREE.Matrix4() },
      uEye: { value: new THREE.Vector3() },
      tDepth: { value: null },
      uSky: { value: 0 },
      uRange: { value: new THREE.Vector2(0.25, 12000) },
    },
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
  });
  const u = material.uniforms;
  let past = [];
  let index = 0;
  let age = 0; // frames gathered since the last start
  let phase = 0;
  const vp = new THREE.Matrix4();
  const m = new THREE.Matrix4();
  const angles = []; // per mill, in the frame before

  // Per mill: where its hub is on screen, and what a turn back by the angle since the frame before does there.
  function turns(rotors) {
    const { x: w, y: h } = u.uFull.value;
    rotors.forEach((sails, i) => {
      if (i >= u.uHub.value.length) return;
      const now = sails.rotation.z;
      const back = Math.atan2(Math.sin((angles[i] ?? now) - now), Math.cos((angles[i] ?? now) - now));
      angles[i] = now;
      // The plane the sails turn in: the hub and, from it, one step along each of its two axes.
      const e = m.multiplyMatrices(vp, sails.parent.matrixWorld).elements;
      const at = (x, y) => {
        const k = e[3] * x + e[7] * y + e[15];
        return [((e[0] * x + e[4] * y + e[12]) / k * 0.5 + 0.5) * w, ((e[1] * x + e[5] * y + e[13]) / k * 0.5 + 0.5) * h];
      };
      const o = at(0, 0), px = at(1, 0), py = at(0, 1);
      const a = px[0] - o[0], b = py[0] - o[0], c = px[1] - o[1], d = py[1] - o[1];
      const det = a * d - b * c || 1e-9;
      const cs = Math.cos(back) - 1, sn = Math.sin(back);
      // screen to plane, turn (less the place itself), plane to screen
      const ia = d / det, ib = -b / det, ic = -c / det, id = a / det;
      const ra = cs * ia - sn * ic, rb = cs * ib - sn * id, rc = sn * ia + cs * ic, rd = sn * ib + cs * id;
      u.uHub.value[i].set(o[0], o[1]);
      u.uTurn.value[i].set(a * ra + b * rc, a * rb + b * rd, c * ra + d * rc, c * rb + d * rd);
    });
  }

  return {
    material,
    uniforms: u,
    setSize(w, h) {
      this.release();
      const opt = { type: THREE.HalfFloatType, depthBuffer: false, stencilBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false };
      past = [new THREE.WebGLRenderTarget(w, h, opt), new THREE.WebGLRenderTarget(w, h, opt)];
      u.uFull.value.set(w, h);
    },
    // This frame's part of the dither of edges (core/shared.js), 0 to 1: steps by the golden section, which fill it evenly.
    get dither() {
      return (phase * 0.6180340) % 1;
    },
    // How long frames are gathered, against the usual 1: the share a fresh sample gets goes down as it goes up.
    set smoothing(k) {
      u.uTake.value.x = Math.min(1, FRESH / k);
    },
    // Forget what was gathered. frames: as if so many had been gathered already.
    restart(frames = 0) {
      age = Math.min(age, frames);
    },
    // The shift of the next frame, in pixels of the small picture. Shifts the camera's projection; undo with camera.updateProjectionMatrix().
    shift(camera, w, h) {
      const s = SHIFTS[phase % PHASES];
      phase++;
      u.uShift.value.set(s[0], s[1]);
      u.uSmall.value.set(w, h);
      const p = camera.projectionMatrix.elements;
      p[8] -= (2 * s[0]) / w;
      p[9] -= (2 * s[1]) / h;
      return u.uShift.value;
    },
    // Adds the small picture and gives back the gathered one. camera: with its projection unshifted.
    // depth: this frame's depth texture, to gather the open share of each pixel into alpha as well (null: alpha is 1).
    gather(texture, before, camera, moved, rotors, depth = null) {
      u.tNow.value = texture;
      u.tDepth.value = depth;
      u.uSky.value = depth ? 1 : 0;
      u.uRange.value.set(camera.near, camera.far);
      u.tPast.value = past[index].texture;
      u.uTake.value.y = 1 / (age + 1) > 0.06 ? 1 / (age + 1) : 0;
      u.uTake.value.z = moved && age > 0 ? 1 : 0;
      vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      turns(rotors);
      u.tBefore.value = before;
      u.uShiftBefore.value.z = moved || age === 0 || !before ? 0 : 1;
      u.uUnproject.value.copy(vp).invert();
      u.uEye.value.setFromMatrixPosition(camera.matrixWorld);
      pass(material, past[1 - index]);
      u.uPastVP.value.copy(vp);
      u.uShiftBefore.value.set(u.uShift.value.x, u.uShift.value.y, 0);
      index = 1 - index;
      age++;
      return past[index].texture;
    },
    release() {
      for (const t of past) t.dispose();
      past = [];
      age = 0;
    },
    dispose() {
      this.release();
      material.dispose();
    },
  };
}
