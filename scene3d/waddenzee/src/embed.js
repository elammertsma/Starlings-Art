// The Waddenzee at low tide as a backdrop inside another page (Starlings).
//
// The same interface as the Kinderdijk scene's embed.js, which describes it in full: the host hands
// over the three.js renderer it draws with (this file's `three` is the host's own copy, the global
// THREE, see scripts/build-scene3d.js), calls world() and finish() (or frame()) from its own loop,
// and gets the finished picture back as a texture of that renderer:
//
//   const wz = await WaddenzeeScene.create({ renderer, quality });
//   wz.resize(cssWidth, cssHeight, devicePixelRatio, canvasPixelsPerCssPixel);
//   wz.frame(seconds since the last frame);        // draws into wz.output
//   wz.output.texture                              // THREE.Texture, rgb = picture, a = 1 where the view is open
//   wz.dispose();
//
// What is shared with the Kinderdijk scene is imported from its source, not copied: the sky and its
// clouds (assets/sky.js, untouched, with this scene's values in its own settings), the shared
// uniforms and shader chunks, the settings registry and panel, and the final image chain with its
// gathering of small frames. What is this scene's own is the tidal flat (assets/flat.js) and this
// file, which is that scene's embed.js without what only Kinderdijk needs (its land, mills and
// plants, their culling and stored still picture, the mirror image's own render).
//
// The whole flat counts as open view for the host (the output's alpha): nothing stands on it, so a
// bird is never hidden, as over the photo.
import * as THREE from 'three';
import * as CONFIG from './config.js';
import { createShared, registerChunks, makeRng, setHaze, hazeReach } from '../../kinderdijk/src/core/shared.js';
import { createParams } from '../../kinderdijk/src/core/params.js';
import { createPanel } from '../../kinderdijk/src/core/panel.js';
import PANEL_CSS from '../../kinderdijk/src/core/panel.css';
import { createPost } from '../../kinderdijk/src/core/post.js';
import { ATMOSPHERE_GLSL } from '../../kinderdijk/src/shaders/atmosphere.glsl.js';
import * as skyModule from '../../kinderdijk/src/assets/sky.js';
import * as flatModule from './assets/flat.js';

const { FRAME, CAMERA, SUN, WIND, ATMOSPHERE, LIGHT, POST, QUALITY, SKY_LOOK } = CONFIG;
const DEG = Math.PI / 180;
const MODULE_ORDER = ['sky', 'flat'];
const MODULES = { sky: skyModule, flat: flatModule };

export const REVISION = THREE.REVISION;
export const QUALITY_NAMES = ['low', 'medium', 'high'];

// The picture's pixels to a CSS pixel at a quality level, in a window of this size on this screen:
// the screen's own ratio (2 at most) times the level's share, three quarters of that on a phone,
// and never a picture wider than 2560. The host sizes its own canvas with it, so what it draws on
// top is as sharp as the scene and no sharper.
export function pictureScale(level, view) {
  const q = QUALITY[level];
  if (!q || !view) return null;
  const dpr = Math.min(view.dpr || 1, 2) * q.pixelRatio * (view.coarse ? 0.75 : 1);
  return Math.min(dpr, 2560 / Math.max(view.width || 1, view.height || 1, 1), 4);
}

// host: {
//   renderer      the host's THREE.WebGLRenderer (of the same THREE this file runs on)
//   quality       'low' | 'medium' | 'high'
//   coarse        true on a touch device (the scene draws three quarters of the size there)
//   view          the window to start with: { width, height, dpr, most, out, soft }, as resize() takes them
//   onProgress    called with (done, total) as the scene's parts are built
//   yieldFrame    async function the build awaits between parts, so the host can draw a frame
//   cancelled     asked after each pause in the build: true stops it, and create() rejects
//   onTeardown    given the function that ends the build at once and frees what it made
// }
export async function create(host) {
  const renderer = host.renderer;
  if (!renderer || !renderer.isWebGLRenderer) throw new Error('Waddenzee scene: the host\'s three.js renderer is needed');
  const yieldFrame = host.yieldFrame || (() => new Promise((r) => setTimeout(r, 0)));
  const progress = host.onProgress || (() => {});
  const cancelled = host.cancelled || (() => false);
  let qualityName = QUALITY[host.quality] ? host.quality : 'medium';
  // The edges are smoothed with the host's sample count where it names one (host.samples, and
  // setQuality's second argument; 0 or 1 for none), not with the level's own.
  let hostSamples = host.samples;
  const hostPicture = () => {
    if (hostSamples !== undefined && hostSamples !== null) ctx.quality.msaa = hostSamples > 1 ? Math.min(4, Math.round(hostSamples)) : 0;
  };
  let panel = null;
  let panelRoot = null;

  registerChunks(ATMOSPHERE_GLSL);
  const shared = createShared();
  const u = shared.uniforms;
  const params = createParams();
  for (const def of host.settings || []) params.define(def); // the host's own, on the panel's Birds tab

  // The renderer while the scene draws, and as the host had it (see the top of this file).
  const hostHad = { taken: false, color: new THREE.Color(), alpha: 1, autoClear: true, autoReset: true, toneMapping: THREE.NoToneMapping, target: null };
  function take() {
    if (hostHad.taken) return;
    hostHad.taken = true;
    hostHad.autoClear = renderer.autoClear;
    renderer.getClearColor(hostHad.color);
    hostHad.alpha = renderer.getClearAlpha();
    hostHad.autoReset = renderer.info.autoReset;
    hostHad.toneMapping = renderer.toneMapping;
    hostHad.target = renderer.getRenderTarget();
    renderer.autoClear = true;
    renderer.setClearColor(0x000000, 1);
    renderer.info.autoReset = false;
    renderer.toneMapping = THREE.NoToneMapping;
  }
  function give() {
    if (!hostHad.taken) return;
    hostHad.taken = false;
    renderer.autoClear = hostHad.autoClear;
    renderer.setClearColor(hostHad.color, hostHad.alpha);
    renderer.info.autoReset = hostHad.autoReset;
    renderer.toneMapping = hostHad.toneMapping;
    renderer.setRenderTarget(hostHad.target);
  }
  take();

  const scene = new THREE.Scene();
  // A host's own things in this tree (adopt()), and the scene's own things without them: what
  // the scene does to everything in it (its haze on every material, letting go of every geometry)
  // is not for the host's.
  let guest = null;
  const own = (fn) => {
    const visit = (o) => {
      if (o === guest) return;
      fn(o);
      for (const child of o.children) visit(child);
    };
    visit(scene);
  };
  const camera = new THREE.PerspectiveCamera(CAMERA.fovY, FRAME.aspect, CAMERA.near, CAMERA.far);
  camera.rotation.order = 'YXZ';

  const post = createPost(renderer, params, { skyMask: true, redLimit: 'light.redLimit' });
  // Pictures that are still being read in (the flat's layout): the first frame waits for them.
  const pending = [];

  const ctx = {
    THREE,
    CONFIG,
    renderer,
    scene,
    camera,
    params,
    shared,
    uniforms: u,
    options: {},
    isShot: false,
    embedded: true,
    pass: 'main',
    quality: { ...QUALITY[qualityName] },
    time: 0,
    frame: 0,
    accumFrame: 0,
    size: { width: 1, height: 1 },
    modules: {},
    rng: makeRng,
    pending,
    // Full-screen passes whose shaders are to be built ahead (see buildShaders): the parts add
    // { root, camera, mesh, materials } here, root being what they hand to the renderer, or
    // { compile } with a function that does it.
    passes: [],
    envDirty: true,
    envEpoch: 0,
    accumEpoch: 0,
    lookEpoch: 0,
    invalidate() {
      ctx.accumEpoch++;
      ctx.accumFrame = 0;
    },
  };

  hostPicture();
  defineCoreParams(ctx);
  // The shared uniforms start out with the Kinderdijk scene's values (its core/shared.js): every
  // setting hands them this scene's own.
  for (const def of params.list()) if (def.onChange && def.tab !== 'Birds' && def.type !== 'button') def.onChange(def.value);
  let leveling = false;
  ctx.leveling = () => leveling;
  ctx.showQuality = (id, value) => {
    params.setDefault(id, value);
    const was = leveling;
    leveling = true;
    params.set(id, value);
    leveling = was;
  };

  // --- Sizes ------------------------------------------------------------------
  // The picture the scene makes, in pixels: the window's size times the screen's pixel ratio (2 at
  // most), times the quality level's share, as on the scene's own page. The scene is drawn smaller
  // than that and its frames are gathered to the full picture (core/temporal.js); `share` makes
  // that drawing smaller still, without making anything anew, and is the host's to lower when its
  // frame rate is short (setShare).
  // It is never larger than the host's own canvas (view.most canvas pixels to a CSS pixel).
  // The finished picture (output) can be larger than the scene's own: a host that draws into the
  // scene names its canvas's size (view.out), and the final pass then runs at that size, over the
  // scene's picture enlarged in light and over the host's drawing as sharp as the host made it.
  const first = host.view || {};
  const softOf = (v) => Math.min(1, Math.max(0.25, v > 0 ? v : 1));
  const outSize = (o) => (o && o.width > 0 && o.height > 0 ? { w: Math.round(o.width), h: Math.round(o.height) } : null);
  const view = { cssW: first.width > 0 ? first.width : 2, cssH: first.height > 0 ? first.height : 2, dpr: first.dpr || 1, most: first.most > 0 ? first.most : Infinity, share: 1, soft: softOf(first.soft), out: outSize(first.out) };
  const picture = { w: 0, h: 0 }; // the gathered picture. ctx.size is that times view.soft: what the parts size their own drawing by
  let output = null; // the finished picture: display color in rgb, the share of open sky in alpha
  function layout(force) {
    const own = pictureScale(qualityName, { width: view.cssW, height: view.cssH, dpr: view.dpr, coarse: host.coarse });
    const scale = Math.min(own, view.most);
    // Drawn at full size (nothing gathered), the picture itself is the smaller one.
    const full = ctx.quality.drawScale === null ? scale * view.soft : scale;
    const w = Math.max(2, Math.round(view.cssW * full));
    const h = Math.max(2, Math.round(view.cssH * full));
    const pw = Math.max(2, Math.round(view.cssW * scale * view.soft));
    const ph = Math.max(2, Math.round(view.cssH * scale * view.soft));
    const ow = view.out ? Math.max(w, view.out.w) : w;
    const oh = view.out ? Math.max(h, view.out.h) : h;
    if (!force && w === picture.w && h === picture.h && pw === ctx.size.width && ph === ctx.size.height && post.sceneTarget) {
      post.setShare(view.share);
      if (output && (output.width !== ow || output.height !== oh)) output.setSize(ow, oh);
      return;
    }
    picture.w = w;
    picture.h = h;
    ctx.size.width = pw;
    ctx.size.height = ph;
    post.setSize(w, h, ctx.quality.msaa, ctx.quality.drawScale === null ? null : ctx.quality.drawScale * view.soft);
    post.setShare(view.share);
    if (!output) {
      output = new THREE.WebGLRenderTarget(ow, oh, { type: THREE.UnsignedByteType, depthBuffer: false, stencilBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false });
      output.texture.name = 'waddenzee output';
    } else {
      output.setSize(ow, oh);
    }
    camera.aspect = view.cssW / view.cssH;
    for (const name of MODULE_ORDER) ctx.modules[name]?.resize?.(pw, ph);
    ctx.invalidate();
  }

  // The photo laid over the window as the host lays it (cover, centered): a window narrower than
  // the photo shows the middle of its width at full height, a wider one the middle of its height
  // at full width.
  const coverFov = (base) => (camera.aspect > FRAME.aspect ? (2 * Math.atan((Math.tan((base * DEG) / 2) * FRAME.aspect) / camera.aspect)) / DEG : base);
  function updateCamera() {
    camera.position.set(params.get('cam.x'), params.get('cam.y'), params.get('cam.z'));
    camera.rotation.set(params.get('cam.pitch') * DEG, params.get('cam.yaw') * DEG, 0);
    const base = params.get('cam.fov');
    let fov = base;
    if (camera.aspect > FRAME.aspect) fov = (2 * Math.atan((Math.tan((base * DEG) / 2) * FRAME.aspect) / camera.aspect)) / DEG;
    if (camera.fov !== fov) camera.fov = fov;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld(true);
  }

  // The sky's cloud settings are defined by the sky itself, at the Kinderdijk scene's values. This
  // scene's values go in right after it is made, as the values Reset goes back to as well.
  function skyLook() {
    for (const [id, value] of Object.entries(SKY_LOOK)) {
      if (!params.has(id)) continue;
      params.setDefault(id, value);
      params.set(id, value);
    }
  }

  // --- Modules ----------------------------------------------------------------
  // Everything made from here on is undone by teardown(), which a build that fails or is called
  // off runs as well.
  let disposed = false;
  function teardown() {
    if (disposed) return;
    disposed = true;
    if (panelRoot) {
      panelRoot.textContent = '';
      panelRoot.classList.remove('kd-root');
      panel = panelRoot = null;
    }
    take();
    for (const name of MODULE_ORDER) ctx.modules[name]?.dispose?.();
    if (guest) scene.remove(guest); // the host's own things are the host's to dispose of
    guest = null;
    own((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) for (const m of Array.isArray(o.material) ? o.material : [o.material]) m && m.dispose();
    });
    post.dispose();
    if (output) output.dispose();
    take();
    give();
  }
  // The host can end a build in flight at once (a lost context, a scene switched away): the build
  // is always waiting when the host runs, and finds out at its next step.
  if (host.onTeardown) host.onTeardown(teardown);
  // A pause in the build: the host draws a frame of its own, and the scene takes the context up again.
  const pause = async () => {
    give();
    await yieldFrame();
    if (disposed || cancelled()) throw new Error('Waddenzee scene: the build was called off');
    take();
  };

  // The shaders, ahead of the first frame (as in the Kinderdijk scene's embed.js): each is started
  // as soon as its part of the scene is there, so the driver works on all of them at once while the
  // next part is still being built here. Programs are made, nothing is bound or drawn.
  const built = new Set(); // the materials whose shaders were started
  function buildShaders() {
    try {
      renderer.setRenderTarget(post.sceneTarget);
      for (const m of renderer.compile(scene, camera)) built.add(m);
      for (const { root, camera: cam, mesh, materials, compile } of [...ctx.passes.splice(0), ...post.passes()]) {
        if (compile) {
          compile();
          continue;
        }
        const had = mesh.material;
        for (const m of materials) {
          if (built.has(m)) continue;
          mesh.material = m;
          renderer.compile(root, cam);
          built.add(m);
        }
        mesh.material = had;
      }
    } catch (e) {
      console.warn('Waddenzee scene: shaders are built by the first frame instead', e);
    }
    renderer.setRenderTarget(null);
  }
  // Until all of them are done, the host drawing meanwhile. (Without the extension a program counts
  // as ready at once, and the first frame waits for it.)
  async function shadersReady() {
    const waiting = new Set(built);
    for (;;) {
      for (const m of waiting) if (renderer.properties.get(m).currentProgram?.isReady() ?? true) waiting.delete(m);
      if (!waiting.size) return;
      await pause();
    }
  }

  try {
    layout(true);
    updateCamera();
    let done = 0;
    progress(done, MODULE_ORDER.length + 1);
    buildShaders();
    for (const name of MODULE_ORDER) {
      await pause();
      ctx.modules[name] = (await MODULES[name].create(ctx)) || {};
      if (name === 'sky') skyLook();
      buildShaders();
      progress(++done, MODULE_ORDER.length + 1);
    }
  } catch (e) {
    teardown();
    throw e;
  }

  // The panel's picture controls that stay the scene's own (the level, the picture's size and the
  // edge smoothing are the host's, and are not shown).
  const gathering = () => {
    if (leveling) return;
    ctx.quality.drawScale = params.get('quality.temporal') ? params.get('quality.drawScale') : null;
    take();
    layout(true);
    give();
  };
  params.on('quality.temporal', gathering);
  params.on('quality.drawScale', gathering);

  params.onAny((id) => {
    if (id.startsWith('birds.')) return; // the host's: nothing in the scene's picture hangs on them
    ctx.invalidate();
    if (!id.startsWith('cam.')) ctx.lookEpoch++;
    if (id.startsWith('light.sun') || id.startsWith('sky.') || id === 'light.ambient') ctx.envDirty = true;
  });

  const EDGES = { 0: 'off', 2: '2x', 4: '4x' };
  function setQuality(name, more) {
    if (!QUALITY[name]) return false;
    if (more && more.samples !== undefined) hostSamples = more.samples;
    qualityName = name;
    Object.assign(ctx.quality, QUALITY[name]);
    hostPicture();
    ctx.showQuality('quality.pixelRatio', ctx.quality.pixelRatio);
    ctx.showQuality('quality.msaa', EDGES[ctx.quality.msaa] || 'off');
    ctx.showQuality('quality.temporal', ctx.quality.drawScale !== null);
    if (ctx.quality.drawScale !== null) ctx.showQuality('quality.drawScale', ctx.quality.drawScale);
    take();
    for (const n of MODULE_ORDER) ctx.modules[n]?.setQuality?.(ctx.quality);
    layout(true);
    return true;
  }

  // --- One frame ----------------------------------------------------------------
  const seenCamera = new THREE.Matrix4().set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  const seenProjection = new THREE.Matrix4();
  let seenEpoch = -1;
  let seenLook = -1;
  let seenTime = 0;
  let time = 0;
  const drawn = { calls: 0, triangles: 0 };
  function renderFrame(dt, t, hold = false) {
    ctx.time = t;
    u.uTime.value = t;
    updateCamera();
    camera.updateMatrixWorld();
    const moved = !seenCamera.equals(camera.matrixWorld) || !seenProjection.equals(camera.projectionMatrix);
    const steady = seenEpoch === ctx.accumEpoch && !moved;
    // Gathered frames (core/temporal.js): a jump in time leaves nothing to go on with, a changed setting little.
    const restart = Math.abs(t - seenTime) > 0.5 ? 0 : seenLook !== ctx.lookEpoch ? 3 : undefined;
    seenLook = ctx.lookEpoch;
    u.uMoved.value.set(seenTime, picture.w);
    seenTime = t;
    seenCamera.copy(camera.matrixWorld);
    seenProjection.copy(camera.projectionMatrix);
    seenEpoch = ctx.accumEpoch;
    renderer.info.reset();
    for (const name of MODULE_ORDER) ctx.modules[name]?.update?.(dt, t);
    for (const name of MODULE_ORDER) ctx.modules[name]?.prerender?.(ctx);
    post.render(scene, camera, { grainSeed: ctx.frame % 97, bloom: ctx.quality.bloom, keepBloom: steady && (ctx.frame & 1) === 0, moved, restart, gathering: u.uGather, rotors: [], output, hold });
    // What the frame drew, kept here: the host's own drawing counts on the same renderer.
    drawn.calls = renderer.info.render.calls;
    drawn.triangles = renderer.info.render.triangles;
    ctx.frame++;
    ctx.accumFrame++;
  }

  try {
    give();
    await Promise.all(pending);
    if (disposed || cancelled()) throw new Error('Waddenzee scene: the build was called off');
    take();
    await shadersReady();
    await pause();
    renderFrame(0, 0); // builds what is left and fills the stored pictures, before the host shows anything
    progress(MODULE_ORDER.length + 1, MODULE_ORDER.length + 1);
    give();
  } catch (e) {
    teardown();
    throw e;
  }

  const readLight = () => {
    const dir = u.uSunDir.value;
    const inView = dir.clone().transformDirection(camera.matrixWorldInverse);
    return {
      sunDir: [dir.x, dir.y, dir.z],
      sunView: [inView.x, inView.y, inView.z],
      sun: [u.uSunColor.value.r, u.uSunColor.value.g, u.uSunColor.value.b],
      ambient: u.uAmbient.value,
      haze: u.uHaze.value.x,
      glare: params.has('light.glare') ? params.get('light.glare') : POST.glare,
    };
  };
  updateCamera();
  camera.updateMatrixWorld();
  const light0 = readLight();
  // The camera as built: where the photo was taken from.
  const camera0 = { fov: CONFIG.CAMERA.fovY, matrixWorld: camera.matrixWorld.clone() };
  const seenDelta = new THREE.Matrix4();
  const api = {
    ctx,
    params,
    get quality() {
      return qualityName;
    },
    // more: { samples }, the host's sample count for the edges (see host.samples).
    setQuality(name, more) {
      if (disposed) return false;
      const ok = setQuality(name, more);
      give();
      return ok;
    },
    // The window in CSS pixels, the screen's pixel ratio, and how many pixels of the host's canvas
    // go to a CSS pixel: the scene's picture is made no larger than that canvas. out: the size of
    // the finished picture in pixels ({ width, height }, the host's canvas), where it is larger.
    // soft: how soft the host wants the picture, as the share of its width it is drawn from (1 or less).
    resize(cssW, cssH, dpr, most, out, soft) {
      if (disposed || !(cssW > 0 && cssH > 0)) return;
      view.cssW = cssW;
      view.cssH = cssH;
      view.dpr = dpr || 1;
      view.most = most > 0 ? most : Infinity;
      view.out = outSize(out);
      view.soft = softOf(soft);
      take();
      layout(false);
      give();
    },
    // The share of its full size the scene is drawn at, 1 or less (the host's frame-rate governor).
    setShare(share) {
      share = Math.round(Math.min(1, Math.max(0.5, share)) * 100) / 100;
      if (share === view.share) return;
      view.share = share;
      post.setShare(share);
    },
    get share() {
      return view.share;
    },
    // The host's birds, as the host draws them: a texture with premultiplied color as it goes to
    // the screen, laid over the window like the output. null: none.
    setFlock(texture) {
      ctx.modules.flat.setFlock(texture);
    },
    // One frame in two halves, for a host that draws INTO the scene: world() draws the scene and
    // gathers it, and stops before the glare and the final pass. The host then has the picture as
    // scene light (hdr), its depth (depth) and its light (light), draws what it adds in that same
    // light, and hands the result to finish(), which lays the one glare, tone curve, vignette and
    // grain over all of it into output. finish(null) finishes the scene's own picture.
    world(real) {
      if (disposed) return;
      const dt = Math.min(0.1, Math.max(0, real || 0));
      time += dt;
      take();
      renderFrame(dt, time, true);
      give();
    },
    // The glare that finish() will lay over the picture: { texture (scene light, a small soft
    // picture, the frame before's), keep }. The final pass makes light * keep + glare of every
    // pixel. A host that wants a thing it draws in to keep its own color, unveiled, hands over
    // (the light that grades to that color - glare) / keep for it. null: no glare in this frame.
    veil() {
      if (disposed || !post.held) return null;
      take();
      const v = post.veil();
      give();
      return v;
    },
    finish(texture) {
      if (disposed || !post.held) return;
      take();
      renderer.info.reset();
      post.finish(texture || null);
      drawn.calls += renderer.info.render.calls;
      drawn.triangles += renderer.info.render.triangles;
      give();
    },
    // The gathered picture of the frame world() drew: scene light before exposure (half floats),
    // with the share of each pixel where the view is open (sky or water) in alpha.
    hdr: {
      get texture() {
        return post.held ? post.held.picture : null;
      },
      get width() {
        return picture.w;
      },
      get height() {
        return picture.h;
      },
    },
    // The depth of that frame as the camera saw it (0 near to 1 far, not linear), drawn smaller
    // than the picture and a fraction of a pixel aside (the gathering's shift), and the camera's
    // near and far in meters to read it with.
    depth: {
      get texture() {
        const t = post.sceneTarget && post.sceneTarget.depthTexture;
        return t ? t : null;
      },
      get width() {
        return post.sceneTarget ? post.sceneTarget.width : 0;
      },
      get height() {
        return post.sceneTarget ? post.sceneTarget.height : 0;
      },
      near: CONFIG.CAMERA.near,
      far: CONFIG.CAMERA.far,
    },
    // The scene's light now, and as it was built (`was`): the sun's direction in the world and as
    // the camera sees it (view space), its color times its strength, the sky's ambient strength
    // and the haze's density. For a host that lights what it adds with the same sun.
    get light() {
      const now = readLight();
      return { ...now, was: light0 };
    },
    // The camera now against the camera the scene was built with (the photo's): null while it is
    // that one, else { view: this view matrix times the inverse of that one (16 numbers, column
    // major), zoom: how much larger things are drawn }. A host that placed its own things
    // against the photo's camera moves them with this.
    // One scene graph with a host: the host's own node (a group holding what it draws, and the
    // cameras it draws it with) becomes a child of the scene, so what the host draws has a place
    // in the scene's world. The host gives the node its matrix (see `built`) and keeps it
    // invisible, so none of the scene's own cameras draws it; the host draws it itself, with
    // the node or a part of it as the root it renders. null: lets it go again.
    adopt(node) {
      if (disposed) return;
      if (guest && guest !== node) scene.remove(guest);
      guest = node || null;
      if (guest) scene.add(guest);
    },
    // The camera the scene was built with (the photo's), in the scene's world: its world matrix,
    // 16 numbers, column major. With `lens`, what a host needs to place its node.
    get built() {
      return { camera: camera0.matrixWorld.elements.slice() };
    },
    // The lens the scene was built with, in this window: the projection's x and y scale.
    get lens() {
      const y = 1 / Math.tan((coverFov(camera0.fov) * DEG) / 2);
      return { x: y / camera.aspect, y };
    },
    get cameraMoved() {
      camera.updateMatrixWorld();
      const zoom = Math.tan((camera0.fov * DEG) / 2) / Math.tan((params.get('cam.fov') * DEG) / 2);
      seenDelta.copy(camera.matrixWorldInverse).multiply(camera0.matrixWorld);
      let same = Math.abs(zoom - 1) < 1e-6;
      for (let i = 0; same && i < 16; i++) same = Math.abs(seenDelta.elements[i] - (i % 5 === 0 ? 1 : 0)) < 1e-6;
      return same ? null : { view: seenDelta.elements.slice(), zoom };
    },
    // One frame, real seconds after the one before.
    frame(real) {
      if (disposed) return;
      const dt = Math.min(0.1, Math.max(0, real || 0)); // a slow frame does not make the scene jump
      time += dt;
      take();
      renderFrame(dt, time);
      give();
    },
    output: {
      get texture() {
        return output.texture;
      },
      get width() {
        return output.width;
      },
      get height() {
        return output.height;
      },
    },
    // The lens glare of the last frame as scene light (not tone mapped), a small soft picture, and
    // what the final pass does with it: out = curve((scene * keep + glare) * exposure). For a host
    // that wants the same veil over what it draws on top.
    glare: {
      get texture() {
        return post.bloomTexture ? post.bloomTexture : null;
      },
      get keep() {
        return 1 - params.get('light.glare') * 2.3;
      },
      get exposure() {
        return params.get('light.exposure');
      },
    },
    // The final pass's grade, for a host that lays its own drawing into the held picture (world(),
    // finish()) and wants it to come out in given screen colors: out = srgb(saturation(contrast(
    // tone(light * exposure)))), see FINAL_FRAG in core/post.js.
    get grade() {
      return { exposure: params.get('light.exposure'), contrast: params.get('light.contrast'), saturation: params.get('light.saturation') };
    },
    // One of the settings the panel shows, by its id ('cam.yaw', 'light.sunHeight'): its value, after
    // setting it when a value is given. For a host's own debug tools and tests.
    setting(id, value) {
      if (value !== undefined) params.set(id, value);
      return params.get(id);
    },
    // The settings panel of the scene's own page, built into `root` (an element of the host's, which
    // gets the class kd-root; see core/panel.css). The host opens and closes it: setOpen(), isOpen.
    panel(root) {
      if (disposed || !root) return null;
      if (!panel) {
        if (!document.getElementById('kd-panel-css')) {
          const style = document.createElement('style');
          style.id = 'kd-panel-css';
          style.textContent = PANEL_CSS;
          document.head.appendChild(style);
        }
        root.classList.add('kd-root');
        panelRoot = root;
        panel = createPanel(root, params, { open: false });
      }
      return panel;
    },
    stats() {
      return { time, calls: drawn.calls, triangles: drawn.triangles, size: { ...ctx.size }, quality: qualityName, share: view.share, programs: renderer.info.programs?.length ?? 0 };
    },
    dispose: teardown,
  };
  return api;
}

// The settings that belong to no single part: the Kinderdijk scene's own (the same ids, labels and
// ranges, so the same panel and the same host tools work on both), at this scene's values.
function defineCoreParams(ctx) {
  const { params, uniforms: u } = ctx;
  const P = (def) => params.define(def);
  const col = (c) => [c[0], c[1], c[2]];

  P({ id: 'sky.zenith', tab: 'Sky', group: 'Sky colors', label: 'Top of sky', type: 'color', value: col(ATMOSPHERE.zenith), scale: 0.5, onChange: (v) => u.uSkyZenith.value.setRGB(...v) });
  P({ id: 'sky.mid', tab: 'Sky', group: 'Sky colors', label: 'Middle of sky', type: 'color', value: col(ATMOSPHERE.mid), scale: 1.5, onChange: (v) => u.uSkyMid.value.setRGB(...v) });
  P({ id: 'sky.horizon', tab: 'Sky', group: 'Sky colors', label: 'Horizon', type: 'color', value: col(ATMOSPHERE.horizon), scale: 3, onChange: (v) => u.uSkyHorizon.value.setRGB(...v) });
  P({ id: 'sky.glowColor', tab: 'Sky', group: 'Horizon glow', label: 'Glow color', type: 'color', value: col(ATMOSPHERE.glow), scale: 4, onChange: (v) => u.uGlowColor.value.setRGB(...v).multiplyScalar(params.get('sky.glow')) });
  P({ id: 'sky.glow', tab: 'Sky', group: 'Horizon glow', label: 'Glow strength', min: 0, max: 3, step: 0.01, value: ATMOSPHERE.glowStrength, onChange: (v) => u.uGlowColor.value.setRGB(...params.get('sky.glowColor')).multiplyScalar(v) });
  P({ id: 'sky.glowWidth', tab: 'Sky', group: 'Horizon glow', label: 'Glow width', unit: 'deg', min: 5, max: 120, step: 1, value: ATMOSPHERE.glowWidthDeg, onChange: (v) => (u.uGlowShape.value.x = v * DEG) });
  P({ id: 'sky.glowHeight', tab: 'Sky', group: 'Horizon glow', label: 'Glow height', unit: 'deg', min: 1, max: 40, step: 0.5, value: ATMOSPHERE.glowHeightDeg, onChange: (v) => (u.uGlowShape.value.y = Math.sin(v * DEG)) });
  const haze = () => setHaze(u, ATMOSPHERE.hazeDensity * params.get('sky.hazeDensity'), params.get('sky.hazeHeight'), ATMOSPHERE.hazeDensity * ATMOSPHERE.haze);
  P({ id: 'sky.hazeDensity', tab: 'Sky', group: 'Haze', label: 'Haze: half hidden at', min: 0, max: 100, step: 0.01, curve: 4, value: ATMOSPHERE.haze, show: (v) => hazeReach(ATMOSPHERE.hazeDensity * v), note: 'How far off the haze half hides a thing on the ground: mills, bushes, reeds, land, water, birds and the low sky alike. Right is thicker.', onChange: haze });
  P({ id: 'sky.hazeHeight', tab: 'Sky', group: 'Haze', label: 'Haze layer height', unit: 'm', min: 5, max: 400, step: 1, value: ATMOSPHERE.hazeHeight, onChange: haze });
  P({ id: 'sky.hazeColor', tab: 'Sky', group: 'Haze', label: 'Haze tint', type: 'color', value: col(ATMOSPHERE.hazeTint), onChange: (v) => u.uHazeTint.value.setRGB(...v) });

  const sun = () => {
    const el = params.get('light.sunHeight');
    u.uSunDir.value.set(...CONFIG.sunDirection(params.get('light.sunDirection'), el));
    const c = params.get('light.sunColor');
    u.uSunColor.value.setRGB(c[0], c[1], c[2]).multiplyScalar(params.get('light.sunIntensity'));
  };
  P({ id: 'light.sunHeight', tab: 'Lighting', group: 'Sun', label: 'Sun height', unit: 'deg', min: -8, max: 20, step: 0.1, value: SUN.elevationDeg, onChange: sun });
  P({ id: 'light.sunDirection', tab: 'Lighting', group: 'Sun', label: 'Sun direction', unit: 'deg', min: -60, max: 120, step: 0.5, value: SUN.azimuthDeg, onChange: sun });
  P({ id: 'light.sunColor', tab: 'Lighting', group: 'Sun', label: 'Sun color', type: 'color', value: col(SUN.color), onChange: sun });
  P({ id: 'light.sunIntensity', tab: 'Lighting', group: 'Sun', label: 'Sun intensity', min: 0, max: 4, step: 0.01, value: SUN.intensity, onChange: sun });
  P({ id: 'light.ambient', tab: 'Lighting', group: 'Sky light', label: 'Ambient light', min: 0, max: 4, step: 0.01, value: LIGHT.ambient, onChange: (v) => ((u.uAmbient.value = v), (ctx.scene.environmentIntensity = v)) });
  const fill = () => {
    const c = params.get('light.fillColor');
    const k = params.get('light.fill');
    u.uFillLight.value.setRGB(c[0] * k, c[1] * k, c[2] * k);
  };
  P({ id: 'light.fill', tab: 'Lighting', group: 'Sky light', label: 'Overhead sky fill', min: 0, max: 1, step: 0.005, value: LIGHT.fill, onChange: fill });
  P({ id: 'light.fillColor', tab: 'Lighting', group: 'Sky light', label: 'Fill color', type: 'color', value: col(LIGHT.fillColor), onChange: fill });
  fill();
  P({ id: 'light.exposure', tab: 'Lighting', group: 'Final image', label: 'Exposure', min: 0.1, max: 4, step: 0.01, value: POST.exposure });
  P({ id: 'light.contrast', tab: 'Lighting', group: 'Final image', label: 'Contrast', min: 0.5, max: 1.8, step: 0.01, value: POST.contrast });
  P({ id: 'light.saturation', tab: 'Lighting', group: 'Final image', label: 'Saturation', min: 0, max: 2, step: 0.01, value: POST.saturation });
  P({ id: 'light.redLimit', tab: 'Lighting', group: 'Final image', label: 'Red limit (1 = none, lower = less red)', min: 0, max: 1, step: 0.01, value: POST.redLimit });
  P({ id: 'light.bloom', tab: 'Lighting', group: 'Final image', label: 'Bloom', min: 0, max: 1.5, step: 0.01, value: POST.bloom });
  P({ id: 'light.bloomThreshold', tab: 'Lighting', group: 'Final image', label: 'Bloom threshold', min: 0.1, max: 4, step: 0.01, value: POST.bloomThreshold });
  P({ id: 'light.glare', tab: 'Lighting', group: 'Final image', label: 'Lens glare', min: 0, max: 0.2, step: 0.002, value: POST.glare });
  P({ id: 'light.softness', tab: 'Lighting', group: 'Final image', label: 'Lens softness', min: 0, max: 4, step: 0.05, value: POST.softness });
  P({ id: 'light.smoothing', tab: 'Lighting', group: 'Final image', label: 'Noise reduction', min: 0, max: 8, step: 0.1, value: POST.smoothing });
  P({ id: 'light.vignette', tab: 'Lighting', group: 'Final image', label: 'Vignette', min: 0, max: 1, step: 0.01, value: POST.vignette });
  P({ id: 'light.grain', tab: 'Lighting', group: 'Final image', label: 'Grain', min: 0, max: 0.12, step: 0.001, value: POST.grain });
  P({ id: 'light.grainColor', tab: 'Lighting', group: 'Final image', label: 'Grain color noise', min: 0, max: 2, step: 0.01, value: POST.grainColor });
  sun();

  const windAngle0 = Math.atan2(WIND.dir[0], WIND.dir[1]) / DEG;
  P({ id: 'wind.strength', tab: 'Water', order: 50, group: 'Wind', label: 'Wind strength', unit: 'm/s', min: 0, max: 12, step: 0.1, value: WIND.speed, onChange: (v) => (u.uWindSpeed.value = v) });
  P({ id: 'wind.direction', tab: 'Water', order: 50, group: 'Wind', label: 'Wind direction', unit: 'deg', min: -180, max: 180, step: 1, value: Math.round(windAngle0), onChange: (v) => u.uWindDir.value.set(Math.sin(v * DEG), Math.cos(v * DEG)) });
  P({ id: 'wind.gusts', tab: 'Water', order: 50, group: 'Wind', label: 'Gusts', min: 0, max: 1, step: 0.01, value: WIND.gust, onChange: (v) => (u.uWindGust.value.x = v) });

  P({ id: 'cam.x', tab: 'Camera', group: 'Position', label: 'Sideways', unit: 'm', min: -30, max: 30, step: 0.05, value: CAMERA.position[0] });
  P({ id: 'cam.y', tab: 'Camera', group: 'Position', label: 'Height', unit: 'm', min: 0.3, max: 40, step: 0.05, value: CAMERA.position[1] });
  P({ id: 'cam.z', tab: 'Camera', group: 'Position', label: 'Forward and back', unit: 'm', min: -40, max: 40, step: 0.05, value: CAMERA.position[2] });
  P({ id: 'cam.yaw', tab: 'Camera', group: 'Target', label: 'Turn left and right', unit: 'deg', min: -60, max: 110, step: 0.1, value: CAMERA.yawDeg });
  P({ id: 'cam.pitch', tab: 'Camera', group: 'Target', label: 'Tilt up and down', unit: 'deg', min: -20, max: 45, step: 0.1, value: CAMERA.pitchDeg });
  P({ id: 'cam.fov', tab: 'Camera', group: 'Lens', label: 'Field of view', unit: 'deg', min: 15, max: 75, step: 0.1, value: CAMERA.fovY });

  P({ id: 'tools.quality', tab: 'Quality', order: 0, label: 'Quality level (sets everything below)', type: 'select', value: ctx.quality.name, options: ['low', 'medium', 'high'], noReset: true, hidden: true });
  P({ id: 'quality.pixelRatio', tab: 'Quality', order: 10, group: 'Picture', label: 'Picture size', min: 0.5, max: 2, step: 0.05, value: ctx.quality.pixelRatio, hidden: true });
  P({ id: 'quality.msaa', tab: 'Quality', order: 10, group: 'Picture', label: 'Edge smoothing', type: 'select', value: { 0: 'off', 2: '2x', 4: '4x' }[ctx.quality.msaa] || 'off', options: ['off', '2x', '4x'], hidden: true });
  P({ id: 'quality.temporal', tab: 'Quality', order: 10, group: 'Picture', label: 'Draw small, gather frames to full size', type: 'toggle', value: ctx.quality.drawScale !== null });
  P({ id: 'quality.drawScale', tab: 'Quality', order: 10, group: 'Picture', label: 'Drawn size before gathering', min: 0.4, max: 1, step: 0.05, value: ctx.quality.drawScale ?? 0.7 });
}
