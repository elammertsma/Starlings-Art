// Final image chain: the scene renders into a floating-point target, then bloom,
// exposure, tone curve, contrast, saturation, vignette and grain are applied once.
// Asset modules never tone map or grade on their own.
import * as THREE from 'three';
import { createTemporal } from './temporal.js';

const VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

const BRIGHT_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D tSrc;
uniform float uThreshold;
uniform float uBloom; // strength of the bloom from very bright areas
uniform float uGlare; // share of all light that the lens scatters into a soft halo
varying vec2 vUv;
void main() {
  vec3 c = clamp(texture2D(tSrc, vUv).rgb, vec3(0.0), vec3(64.0));
  float l = max(c.r, max(c.g, c.b));
  float k = smoothstep(uThreshold, uThreshold * 2.0, l);
  gl_FragColor = vec4(c * (k * uBloom + uGlare), 1.0);
}`;

const DOWN_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(c * 0.25, 1.0);
}`;

const UP_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D tSrc;
uniform sampler2D tAdd;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-1.0, 0.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 0.0)).rgb
         + texture2D(tSrc, vUv + uTexel * vec2(0.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(0.0, 1.0)).rgb;
  c = c * 0.125 + texture2D(tSrc, vUv).rgb * 0.5;
  gl_FragColor = vec4(c * 0.6 + texture2D(tAdd, vUv).rgb, 1.0);
}`;

const FINAL_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform float uExposure;
uniform float uContrast;
uniform float uSaturation;
uniform float uRedLimit;
uniform float uGlare;
uniform float uHalo; // 1 when the bloom and glare image is in use
uniform float uSharp; // how much of the detail that gathering frames softened is put back
uniform float uSoft; // lens softness: blur radius in pixels of this image
uniform float uSmooth; // noise reduction: reach in pixels of this image
uniform float uVignette;
uniform float uGrain;
uniform float uGrainColor;
uniform float uSeed;
uniform float uSky; // 1: the picture's alpha holds the share of open sky in each pixel, and is handed on
uniform vec2 uResolution;
varying vec2 vUv;

vec3 curve(vec3 x) {
  // Filmic shoulder and toe (Narkowicz fit).
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
void main() {
  vec4 c4 = texture2D(tScene, vUv);
  vec3 c = c4.rgb;
  if (uSharp > 0.0) {
    vec2 d = 1.0 / uResolution;
    vec4 n = texture2D(tScene, vUv + vec2(0.0, d.y));
    vec4 s = texture2D(tScene, vUv - vec2(0.0, d.y));
    vec4 e = texture2D(tScene, vUv + vec2(d.x, 0.0));
    vec4 w = texture2D(tScene, vUv - vec2(d.x, 0.0));
    vec3 most = max(c, max(max(n.rgb, s.rgb), max(e.rgb, w.rgb)));
    // The floor is black, or lower where a host's drawing holds light below zero (see veil() below).
    vec3 least = min(vec3(0.0), min(c, min(min(n.rgb, s.rgb), min(e.rgb, w.rgb))));
    // Less of it the stronger the contrast: a dark outline against the sky needs its in-between tones, and
    // sharpened as much as a faint texture it turns back into stairs.
    const vec3 toL = vec3(0.2126, 0.7152, 0.0722);
    float up = max(dot(c, toL), max(max(dot(n.rgb, toL), dot(s.rgb, toL)), max(dot(e.rgb, toL), dot(w.rgb, toL))));
    float dn = max(min(dot(c, toL), min(min(dot(n.rgb, toL), dot(s.rgb, toL)), min(dot(e.rgb, toL), dot(w.rgb, toL)))), 0.0);
    float amount = uSharp * (1.0 - 0.85 * smoothstep(0.3, 0.8, (up - dn) / max(up, 1e-4)));
    c = clamp(c + amount * (c - 0.25 * (n.rgb + s.rgb + e.rgb + w.rgb)), least, most * 1.05);
  } else if (uSoft > 0.01) {
    // A real lens and sensor never resolve single pixels: a small blur in scene light, so bright sky
    // eats a little into thin dark shapes.
    vec2 d = uSoft / uResolution;
    c = c * 0.25
      + (texture2D(tScene, vUv + vec2(d.x, 0.0)).rgb + texture2D(tScene, vUv - vec2(d.x, 0.0)).rgb
       + texture2D(tScene, vUv + vec2(0.0, d.y)).rgb + texture2D(tScene, vUv - vec2(0.0, d.y)).rgb) * 0.125
      + (texture2D(tScene, vUv + d).rgb + texture2D(tScene, vUv - d).rgb
       + texture2D(tScene, vUv + vec2(d.x, -d.y)).rgb + texture2D(tScene, vUv + vec2(-d.x, d.y)).rgb) * 0.0625;
  }
  if (uSmooth > 0.01) {
    // A camera's noise reduction in the dark parts of the picture: it smears whatever differs by less than
    // the noise it expects at that brightness and leaves strong edges alone. Turf, gravel and the inside of a reed bed go soft and
    // painterly, while a stalk in front of bright water or a sail against the sky keeps its edge.
    vec2 e = uSmooth / uResolution;
    float lc = dot(c, vec3(0.2126, 0.7152, 0.0722)) * uExposure;
    float inv = 1.0 / (0.012 + 0.1 * sqrt(max(lc, 0.0)));
    vec3 acc = c;
    float wsum = 1.0;
    for (int k = 0; k < 3; k++) {
      float ring = (float(k) + 1.0) / 3.0;
      float ws = 1.0 - 0.45 * ring * ring;
      for (int i = 0; i < 8; i++) {
        float a = 0.7853982 * float(i) + 0.39 * float(k);
        vec3 s = texture2D(tScene, vUv + vec2(cos(a), sin(a)) * e * ring).rgb;
        float d = (dot(s, vec3(0.2126, 0.7152, 0.0722)) * uExposure - lc) * inv;
        float w = ws * exp(-d * d);
        acc += s * w;
        wsum += w;
      }
    }
    // Only where little light arrived: bright sky and bright water keep all their fine detail.
    c = mix(acc / wsum, c, smoothstep(0.08, 0.25, lc));
  }
  // Bloom and lens glare were weighted when they were gathered; the glare's light is taken from the picture.
  c = c * (1.0 - uGlare * 2.3) + texture2D(tBloom, vUv).rgb * uHalo;
  c = max(c, vec3(0.0)) * uExposure;
  // Vignette in scene light, like a lens.
  vec2 q = (vUv - 0.5) * vec2(1.0, uResolution.y / uResolution.x) * 2.0;
  float v = 1.0 - uVignette * smoothstep(0.35, 1.25, length(q));
  c *= v;
  // Tone curve: half per channel, half on luminance so strong reds stay red.
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  vec3 perChannel = curve(c);
  vec3 onLuma = c * (curve(vec3(l)).r / max(l, 1e-5));
  c = mix(perChannel, min(onLuma, vec3(1.0)), 0.5);
  // Contrast around mid gray, then saturation.
  c = pow(max(c, vec3(0.0)), vec3(uContrast)) * pow(0.5, 1.0 - uContrast);
  float g = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(g), c, uSaturation);
  c = clamp(c, 0.0, 1.0);
  // Linear to sRGB.
  c = mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  if (uRedLimit < 0.999) {
    // Red limit: the most that red may stand out over green and blue, as a share of the red itself
    // (1: pure red is allowed, 0.6: red at most 2.5 times the stronger of the two). Colors well under
    // the limit pass unchanged, and above its knee they are pressed toward it, so reds keep their
    // order: the reddest stays the reddest. Red is left alone and green is raised, blue half as
    // far, which turns scarlet toward orange and coral without darkening it or turning it pink.
    float over = (c.r - max(c.g, c.b)) / max(c.r, 1e-4);
    float knee = 0.6 * uRedLimit;
    if (over > knee) {
      float room = max(uRedLimit - knee, 1e-4);
      float pressed = knee + room * (1.0 - exp(-(over - knee) / room));
      c.gb = c.r - (c.r - c.gb) * vec2(pressed / over, 0.5 + 0.5 * pressed / over);
    }
  }
  // Film grain, nearly even over all tones (as measured in the photo's dark and bright sky): per
  // pixel, plus a coarser mottle a few pixels wide.
  float n = hash(gl_FragCoord.xy + uSeed * 91.7) + hash(gl_FragCoord.yx * 1.37 + uSeed * 13.1) - 1.0;
  vec2 gc = gl_FragCoord.xy / 2.6;
  vec2 gi = floor(gc), gf = gc - gi;
  gf = gf * gf * (3.0 - 2.0 * gf);
  float coarse = mix(mix(hash(gi + uSeed * 7.3), hash(gi + vec2(1.0, 0.0) + uSeed * 7.3), gf.x),
                     mix(hash(gi + vec2(0.0, 1.0) + uSeed * 7.3), hash(gi + vec2(1.0, 1.0) + uSeed * 7.3), gf.x), gf.y) - 0.5;
  n = n * 0.85 + coarse * 0.7;
  float lum = dot(c, vec3(0.299, 0.587, 0.114));
  c += n * uGrain * (0.8 + 0.2 * (1.0 - abs(lum * 2.0 - 1.0)));
  // Color noise: the photo's flat sky carries about twice the color noise that brightness grain alone
  // leaves, so each channel also gets a little grain of its own.
  vec2 gq = gl_FragCoord.xy + uSeed * 57.3;
  vec3 cn = vec3(hash(gq * 1.13 + 11.0), hash(gq.yx * 0.97 + 23.0), hash(gq * 1.31 + 37.0)) - 0.5;
  c += cn * uGrain * uGrainColor;
  // For a page that draws the scene as its backdrop (embed.js): alpha is the share of open sky in the
  // pixel, so that page can hide what it draws in the sky behind everything that stands in front of it.
  gl_FragColor = vec4(clamp(c, 0.0, 1.0), uSky > 0.5 ? c4.a : 1.0);
}`;

// The Quality tab's settings of the picture, the same in every scene. What the host decides (the
// picture's size and the edge smoothing) is hidden, and not in an export: the host's panel has its own.
export function definePictureParams({ params, quality }) {
  const P = (def) => params.define({ tab: 'Quality', order: 10, group: '3D scene', ...def });
  P({ id: 'quality.pixelRatio', label: 'Picture size', min: 0.5, max: 2, step: 0.05, value: quality.pixelRatio, hidden: true, noExport: true });
  P({ id: 'quality.msaa', label: 'Edge smoothing', type: 'select', value: { 0: 'off', 2: '2x', 4: '4x' }[quality.msaa] || 'off', options: ['off', '2x', '4x'], hidden: true, noExport: true });
  P({ id: 'quality.temporal', label: 'Draw small, gather frames to full size', type: 'toggle', value: quality.drawScale !== null });
  P({ id: 'quality.drawScale', label: 'Drawn size before gathering', min: 0.4, max: 1, step: 0.05, value: quality.drawScale ?? 0.7 });
  P({ id: 'quality.gather', label: 'Anti-aliasing over frames (TAA)', min: 0.2, max: 3, step: 0.05, value: quality.gather ?? 1, note: 'Of the scene and the birds. Higher gathers more frames: smoother edges, and slower to follow what moves.' });
  P({ id: 'quality.sharpen', label: 'Sharpening', min: 0, max: 2, step: 0.01, value: 0.6, note: 'Puts back the detail that gathering frames softens. At 0 the Lighting tab\'s lens softness shows instead.' });
}

// The picture's pixels to a CSS pixel at level q (an entry of a scene's QUALITY), in a window of this size
// on this screen: the screen's own ratio (2 at most) times the level's share, three quarters of that on a
// phone, and no picture wider than 2560. In a window wider than that, a level's `full` says how far it
// goes on from there to one pixel for every CSS pixel (1: all the way).
export function pictureRatio(q, view) {
  if (!q || !view) return null;
  const own = Math.min(view.dpr || 1, 2) * q.pixelRatio * (view.coarse ? 0.75 : 1);
  const cap = 2560 / Math.max(view.width || 1, view.height || 1, 1);
  return Math.min(own, cap < 1 ? cap + (1 - cap) * (q.full || 0) : cap, 4);
}

// more.skyMask: keep each frame's depth and gather the share of open sky into the picture's alpha.
export function createPost(renderer, params, more = {}) {
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), null);
  quad.frustumCulled = false;
  const quadScene = new THREE.Scene();
  quadScene.add(quad);
  const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const mk = (frag, uniforms) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false, toneMapped: false });
  const bright = mk(BRIGHT_FRAG, { tSrc: { value: null }, uThreshold: { value: 0.85 }, uBloom: { value: 0 }, uGlare: { value: 0 } });
  const down = mk(DOWN_FRAG, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() } });
  const up = mk(UP_FRAG, { tSrc: { value: null }, tAdd: { value: null }, uTexel: { value: new THREE.Vector2() } });
  const final = mk(FINAL_FRAG, {
    tScene: { value: null },
    tBloom: { value: null },
    uExposure: { value: 1 },
    uContrast: { value: 1 },
    uSaturation: { value: 1 },
    uRedLimit: { value: 1 },
    uGlare: { value: 0 },
    uHalo: { value: 0 },
    uSharp: { value: 0 },
    uSoft: { value: 0 },
    uSmooth: { value: 0 },
    uVignette: { value: 0.25 },
    uGrain: { value: 0.02 },
    uGrainColor: { value: 0.5 },
    uSeed: { value: 0 },
    uSky: { value: 0 },
    uResolution: { value: new THREE.Vector2(1, 1) },
  });

  let sceneRT = null;
  let otherRT = null; // while frames are gathered: the frame before (the two change places)
  let bloomTex = null; // the glare of the last frame that worked it out
  let mips = [];
  let ups = [];
  let size = { w: 0, h: 0, msaa: -1, scale: 1 };
  let drawn = null; // the texture of the frame before, when it can still be used
  let small = { w: 0, h: 0 }; // the part of sceneRT the scene is drawn into: all of it, or less with a share below 1
  let temporal = null; // gathers small frames into the full picture (core/temporal.js); null when they are drawn at full size
  const LEVELS = 5;

  // w, h: the picture. scale: null to draw the scene at that size, or the share of its width the scene is
  // drawn at when frames are gathered.
  function setSize(w, h, msaa, scale = null) {
    bloomTex = null;
    if (size.w === w && size.h === h && size.msaa === msaa && size.scale === scale) return;
    size = { w, h, msaa, scale };
    dispose();
    small = { w: Math.max(2, Math.round(w * (scale ?? 1))), h: Math.max(2, Math.round(h * (scale ?? 1))) };
    if (scale !== null) {
      temporal = createTemporal(pass);
      temporal.setSize(w, h);
    }
    sceneRT = new THREE.WebGLRenderTarget(small.w, small.h, { type: THREE.HalfFloatType, samples: msaa, depthBuffer: true, stencilBuffer: false, depthTexture: more.skyMask ? new THREE.DepthTexture(small.w, small.h) : null });
    sceneRT.texture.minFilter = THREE.LinearFilter;
    sceneRT.texture.magFilter = THREE.LinearFilter;
    otherRT = temporal ? sceneRT.clone() : null;
    drawn = null;
    let mw = Math.max(2, Math.floor(w / 2));
    let mh = Math.max(2, Math.floor(h / 2));
    for (let i = 0; i < LEVELS; i++) {
      const opt = { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
      mips.push(new THREE.WebGLRenderTarget(mw, mh, opt));
      if (i < LEVELS - 1) ups.push(new THREE.WebGLRenderTarget(mw, mh, opt));
      mw = Math.max(2, Math.floor(mw / 2));
      mh = Math.max(2, Math.floor(mh / 2));
    }
    final.uniforms.uResolution.value.set(w, h);
  }

  // Draws the scene into a share of its target, by width: a smaller picture without making anything anew.
  // Only while frames are gathered (the rest of the chain reads the gathered picture).
  function setShare(k) {
    if (!temporal) return;
    small.w = Math.max(2, Math.round(sceneRT.width * k));
    small.h = Math.max(2, Math.round(sceneRT.height * k));
    for (const rt of [sceneRT, otherRT]) {
      rt.viewport.set(0, 0, small.w, small.h);
      rt.scissor.set(0, 0, small.w, small.h);
      rt.scissorTest = k < 1;
    }
    drawn = null; // the frame before had another size
  }

  function pass(material, target) {
    quad.material = material;
    renderer.setRenderTarget(target);
    renderer.render(quadScene, quadCam);
  }

  // Renders scene with camera through the whole chain to the canvas (or to `output`).
  function render(scene, camera, opts = {}) {
    const u = final.uniforms;
    u.uExposure.value = params.get('light.exposure');
    u.uContrast.value = params.get('light.contrast');
    u.uSaturation.value = params.get('light.saturation');
    u.uRedLimit.value = more.redLimit ? params.get(more.redLimit) : 1;
    u.uVignette.value = params.get('light.vignette');
    u.uGrain.value = params.get('light.grain');
    u.uGrainColor.value = params.get('light.grainColor');
    u.uSeed.value = opts.grainSeed ?? 0;
    const glare = params.get('light.glare');
    const bloomOn = opts.bloom !== false && (params.get('light.bloom') > 0 || glare > 0);
    u.uGlare.value = bloomOn ? glare : 0;
    u.uHalo.value = bloomOn ? 1 : 0;
    // The softness is set in pixels of the 2752 pixel wide photo and scales with the image.
    u.uSoft.value = (params.get('light.softness') * size.w) / 2752;
    u.uSharp.value = temporal ? params.get('quality.sharpen') : 0;
    u.uSmooth.value = (params.get('light.smoothing') * size.w) / 2752;

    if (temporal && opts.restart !== undefined) temporal.restart(opts.restart);
    if (temporal) {
      temporal.smoothing = params.get('quality.gather');
      [sceneRT, otherRT] = [otherRT, sceneRT];
      temporal.shift(camera, small.w, small.h);
      opts.gathering.value = 1 + temporal.dither;
    }
    renderer.setRenderTarget(sceneRT);
    renderer.clear();
    renderer.render(scene, camera);
    let picture = sceneRT.texture;
    if (temporal) {
      camera.updateProjectionMatrix(); // takes the shift out again
      opts.gathering.value = 0; // not in the mirror image
      picture = temporal.gather(sceneRT.texture, drawn, camera, opts.moved, opts.rotors || [], sceneRT.depthTexture);
      drawn = sceneRT.texture;
    }

    if (opts.hold) {
      // A host draws into the picture before the glare and the final pass: finish() goes on from here.
      held = { picture, opts, bloomOn, glare };
      renderer.setRenderTarget(null);
      return;
    }
    finishWith(picture, opts, bloomOn, glare, temporal && sceneRT.depthTexture ? 1 : 0, 0);
  }

  // The second half of a held render: the glare, the sharpening and the rest of the final pass, over
  // the gathered picture or over the one the host made of it (the same scene light, with what the
  // host drew in it). They work on what the host drew as on the scene.
  let held = null;
  function finish(picture) {
    if (!held) return false;
    const h = held;
    held = null;
    finishWith(picture || h.picture, h.opts, h.bloomOn, h.glare, picture ? 0 : temporal && sceneRT.depthTexture ? 1 : 0);
    return true;
  }

  // The glare of a picture's light: bloom from its brightest parts and the lens's veil, a small
  // soft picture in scene light, weighted as the final pass adds it.
  function glareOf(lightSource, opts, bloomOn, glare) {
    if (bloomOn && opts.keepBloom && bloomTex) {
      // The glare of the frame before: it is a wide soft halo of a scene that hardly changes.
      return bloomTex;
    }
    if (bloomOn) {
      bright.uniforms.tSrc.value = lightSource;
      bright.uniforms.uThreshold.value = params.get('light.bloomThreshold');
      bright.uniforms.uBloom.value = params.get('light.bloom');
      bright.uniforms.uGlare.value = glare;
      pass(bright, mips[0]);
      for (let i = 1; i < LEVELS; i++) {
        down.uniforms.tSrc.value = mips[i - 1].texture;
        down.uniforms.uTexel.value.set(0.5 / mips[i - 1].width, 0.5 / mips[i - 1].height);
        pass(down, mips[i]);
      }
      let src = mips[LEVELS - 1];
      for (let i = LEVELS - 2; i >= 0; i--) {
        up.uniforms.tSrc.value = src.texture;
        up.uniforms.tAdd.value = mips[i].texture;
        up.uniforms.uTexel.value.set(1 / src.width, 1 / src.height);
        pass(up, ups[i]);
        src = ups[i];
      }
      bloomTex = src.texture;
      return bloomTex;
    }
    bloomTex = null;
    return mips[0].texture;
  }

  // The glare that finish() will lay over the picture, for a host that lays its own drawing into it
  // and wants a thing in it to keep its color. The final pass makes light * keep + glare of every
  // pixel, so the host hands over (what it wants graded - glare) / keep, which may be below zero
  // where a dark shape stands in a bright veil. It is the frame before's: this frame's is made of
  // the whole picture, the host's drawing with it, and a halo this wide hardly changes from one to
  // the next. (The first frame has none yet, and works out the held picture's.) null: no glare.
  function veil() {
    if (!held || !held.bloomOn) return null;
    const texture = bloomTex || glareOf(held.picture, held.opts, held.bloomOn, held.glare);
    renderer.setRenderTarget(null);
    return { texture, keep: 1 - held.glare * 2.3 };
  }

  function finishWith(picture, opts, bloomOn, glare, sky) {
    const u = final.uniforms;
    u.tBloom.value = glareOf(picture, opts, bloomOn, glare);
    u.tScene.value = picture;
    u.uSky.value = sky;
    pass(final, opts.output ?? null);
    renderer.setRenderTarget(null);
  }

  function dispose() {
    for (const rt of [sceneRT, otherRT]) {
      if (!rt) continue;
      if (rt.depthTexture) rt.depthTexture.dispose();
      rt.dispose();
    }
    otherRT = null;
    if (temporal) temporal.dispose();
    temporal = null;
    for (const m of mips) m.dispose();
    for (const m of ups) m.dispose();
    mips = [];
    ups = [];
  }

  // What is drawn full-screen on every frame, for its shaders to be built ahead (embed.js).
  const passes = () => [{ root: quadScene, camera: quadCam, mesh: quad, materials: [bright, down, up, final, ...(temporal ? [temporal.material] : [])] }];

  return { passes, setSize, setShare, render, finish, veil, get held() { return held; }, dispose, get temporal() { return temporal; }, get small() { return small; }, get sceneTarget() { return sceneRT; }, get bloomTexture() { return bloomTex; } };
}
