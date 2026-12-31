// Kinderdijk sunset as a backdrop inside another page (Starlings): the scene without its page.
//
// The scene's own page (main.js in the Kinderdijk project, not kept here) owns the canvas, a
// settings panel and the frame loop. This file builds the same scene for a host that owns all
// three, and the renderer too: the host hands over the three.js renderer it draws with (this
// file's `three` is the host's own copy, the global THREE, see scripts/build-scene3d.js), calls
// frame() from its own loop, and gets the finished picture back as a texture of that renderer to
// draw behind whatever it adds on top:
//
//   const kd = await KinderdijkScene.create({ renderer, textureBase, quality });
//   kd.resize(cssWidth, cssHeight, devicePixelRatio, canvasPixelsPerCssPixel);
//   kd.frame(seconds since the last frame);        // draws into kd.output
//   kd.output.texture                              // THREE.Texture, rgb = picture, a = 1 where sky shows
//   kd.dispose();
//
// One renderer draws both, so nothing is handed over between two sets of books and textures go
// across as they are. The renderer's few settings the scene needs its own way (what a frame
// clears and to which color, the tone mapping, how draw calls are counted) are set whenever the
// scene takes the renderer up (take(), at the start of every call below that draws or allocates)
// and put back as the host had them, with its render target, whenever it lets go (give()).
// Nothing here runs between the two but straight-line code, and nothing touches the canvas: not
// its size, its style or its default framebuffer.
//
// What differs from the scene's own page on purpose:
//   - The view is the photo laid over the window with background-size: cover (updateCamera), not
//     the page's rule, so everything the host aligned to the photo stays aligned.
//   - The output's alpha is the share of open sky in each pixel (gathered from the frames' depth,
//     core/temporal.js and core/post.js): the host hides its birds wherever something solid stands
//     in front of the sky.
//   - No pacer and no governor of its own: the host's loop calls frame().
//   - One picture, the host's and the scene's: how large it is drawn is the scene's rule and the
//     host sizes its canvas by it (pictureScale, below), the edges are smoothed with the host's
//     sample count (host.samples), and the picture is never larger than the host allows
//     (view.most). The host's softer picture on its lower settings is one drawn from fewer pixels
//     (view.soft).
//   - The settings panel is the host's to open (panel()), and what the host decides is not in it.
//   - The host's birds are mirrored in the water (flock.js).
//   - The host draws INTO the scene: a frame comes in two halves (world(), finish()), and between
//     them the host has the scene as light, its depth, its light, lens and grade, and lays its own
//     drawing into the picture. The glare, the sharpening and the final pass then run once,
//     over both.
import * as THREE from 'three';
import * as CONFIG from './config.js';
import { createShared, registerChunks, applyHaze, addSharedUniforms, makeRng, windStrengthAt, setHaze, hazeReach } from './core/shared.js';
import { createParams } from './core/params.js';
import { createPanel } from './core/panel.js';
import PANEL_CSS from './core/panel.css';
import { createPost } from './core/post.js';
import { createCuller } from './core/chunks.js';
import { createMirrorNeed } from './core/mirrorNeed.js';
import { createStill } from './core/still.js';
import { groundHeight, groundKind, pathMask, millLandDistance, shoreWobble, noise2 } from './core/ground.js';
import { ATMOSPHERE_GLSL } from './shaders/atmosphere.glsl.js';
import { createFlockMirror } from './core/flock.js';
import * as skyModule from './assets/sky.js';
import * as terrainModule from './assets/terrain.js';
import * as windmillsModule from './assets/windmills.js';
import * as vegetationModule from './assets/vegetation.js';
import * as waterModule from './assets/water.js';
import { TEXTURED } from './assets/windmills.js';
import { SETS } from './assets/terrain/groundMaterial.js';

const { FRAME, CAMERA, SUN, WIND, ATMOSPHERE, LIGHT, POST, QUALITY } = CONFIG;
const DEG = Math.PI / 180;
const MODULE_ORDER = ['sky', 'terrain', 'windmills', 'vegetation', 'water'];
const MODULES = { sky: skyModule, terrain: terrainModule, windmills: windmillsModule, vegetation: vegetationModule, water: waterModule };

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

// Fetches the scene's texture files ahead of create(), so a host can keep drawing what it shows now
// until all of them are here. Resolves with the loaded images (hold on to them until the scene is
// built: that is what keeps them in the browser's memory), and never rejects: a file that does not
// load is tried again by the build, which can do without it.
export function preload(textureBase) {
  const files = [...Object.keys(SETS), ...TEXTURED].flatMap((name) => ['albedo', 'normal', 'rough'].map((kind) => `${name}_${kind}.webp`));
  return Promise.all(files.map((file) => new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous'; // as the build's own loader asks for them
    img.onload = img.onerror = () => resolve(img);
    img.src = textureBase + file;
  })));
}

// host: {
//   renderer      the host's THREE.WebGLRenderer (of the same THREE this file runs on)
//   textureBase   address of the folder that holds the texture files, with its closing slash
//   quality       'low' | 'medium' | 'high'
//   coarse        true on a touch device (the scene draws three quarters of the size there)
//   view          the window to start with: { width, height, dpr, most, out, soft }, as resize() takes them
//   settings      settings of the host's own for the panel's Birds tab, as params.define() takes them
//   onProgress    called with (done, total) as the scene's parts are built
//   yieldFrame    async function the build awaits between parts, so the host can draw a frame
//   cancelled     asked after each pause in the build: true stops it, and create() rejects
//   onTeardown    given the function that ends the build at once and frees what it made
// }
export async function create(host) {
  const renderer = host.renderer;
  if (!renderer || !renderer.isWebGLRenderer) throw new Error('Kinderdijk scene: the host\'s three.js renderer is needed');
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
  const LAYERS = { BOTH: 0, MAIN_ONLY: 1, REFLECTION_ONLY: 2 };
  camera.layers.enable(LAYERS.MAIN_ONLY);

  const sunLight = new THREE.DirectionalLight(0xffffff, 0);
  scene.add(sunLight, sunLight.target);
  const fillLight = new THREE.HemisphereLight(0xffffff, 0x777777, 0);
  scene.add(fillLight);

  const post = createPost(renderer, params, { skyMask: true });
  const texLoader = new THREE.TextureLoader();
  texLoader.setCrossOrigin('anonymous');
  const pendingTextures = [];
  const textures = [];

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
    LAYERS,
    pass: 'main',
    culler: createCuller(THREE),
    eye: { x: CAMERA.position[0], z: CAMERA.position[2], facing: CAMERA.yawDeg * DEG },
    quality: { ...QUALITY[qualityName] },
    time: 0,
    frame: 0,
    accumFrame: 0,
    size: { width: 1, height: 1 },
    modules: {},
    sunLight,
    fillLight,
    rng: makeRng,
    applyHaze: (material) => applyHaze(material, shared),
    addSharedUniforms: (shader) => addSharedUniforms(shader, shared),
    windStrengthAt: (x, z) => windStrengthAt(shared, x, z),
    groundHeight,
    groundKind,
    ground: { height: groundHeight, kind: groundKind, pathMask, millLandDistance, shoreWobble, noise2 },
    loadTexture(file, opts = {}) {
      let settle;
      const done = new Promise((resolve) => (settle = resolve));
      // A texture that fails to load leaves its surface flat and plain: the scene still shows.
      const tex = texLoader.load(host.textureBase + file, settle, undefined, () => {
        console.warn(`Kinderdijk scene: texture ${file} did not load`);
        settle();
      });
      pendingTextures.push(done);
      textures.push(tex);
      tex.colorSpace = opts.srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      if (opts.repeat) tex.repeat.set(opts.repeat[0], opts.repeat[1]);
      tex.anisotropy = opts.anisotropy ?? Math.min(8, renderer.capabilities.getMaxAnisotropy());
      return tex;
    },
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
    refreshMaterials() {
      own((o) => {
        if (!o.material) return;
        for (const m of Array.isArray(o.material) ? o.material : [o.material]) if (m && !m.userData.noHaze) applyHaze(m, shared);
      });
    },
  };

  hostPicture();
  defineCoreParams(ctx);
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
  // whole picture, the host's drawing in it.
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
      output.texture.name = 'kinderdijk output';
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

  // --- Modules ----------------------------------------------------------------
  // Everything made from here on is undone by teardown(), which a build that fails or is called
  // off runs as well.
  let flock = null;
  let still = null;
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
    if (flock) flock.dispose();
    if (still) still.before(camera, null, false); // lets its stored picture go
    if (guest) scene.remove(guest); // the host's own things are the host's to dispose of
    guest = null;
    own((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) for (const m of Array.isArray(o.material) ? o.material : [o.material]) m && m.dispose();
    });
    for (const tex of textures) tex.dispose();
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
    if (disposed || cancelled()) throw new Error('Kinderdijk scene: the build was called off');
    take();
  };

  // The shaders, ahead of the first frame. Each is started as soon as its part of the scene is
  // there, so the driver works on all of them at once, on its own threads where it has them
  // (KHR_parallel_shader_compile), while the next parts are still being built here. Left to the
  // first frame they would be built one after the other, each with the host's frames held up.
  // Programs are made, nothing is bound or drawn. For the first frame to find them they have to be
  // the very ones it asks for: into a target (not the canvas), with the haze, with an environment
  // map as large as the real one (assets/sky.js sets a stand-in) and with the ground's stored
  // pictures (assets/terrain/groundMaterial.js).
  const built = new Set(); // the materials whose shaders were started
  function buildShaders() {
    try {
      ctx.refreshMaterials();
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
      console.warn('Kinderdijk scene: shaders are built by the first frame instead', e);
    }
    renderer.setRenderTarget(null);
  }
  // One of a part's own, before its geometry is worked out: for the ground's, which takes longest.
  ctx.buildShader = (material, geometry) => {
    try {
      applyHaze(material, shared);
      renderer.setRenderTarget(post.sceneTarget);
      renderer.compile(new THREE.Mesh(geometry, material), camera, scene);
      built.add(material);
    } catch (e) {
      console.warn('Kinderdijk scene: a shader is built later instead', e);
    }
    renderer.setRenderTarget(null);
  };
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

  const STEPS = MODULE_ORDER.length + 3; // the parts, the shaders, the textures, the first frame
  ctx.mirrorNeed = createMirrorNeed(ctx);
  try {
    layout(true);
    updateCamera();
    let done = 0;
    progress(done, STEPS);
    buildShaders();
    for (const name of MODULE_ORDER) {
      await pause();
      ctx.modules[name] = (await MODULES[name].create(ctx)) || {};
      buildShaders();
      progress(++done, STEPS);
    }
    // The host's birds in the water's mirror image.
    flock = createFlockMirror(ctx);
    still = createStill(ctx);
    buildShaders();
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
  params.on('quality.still', (v) => leveling || (ctx.quality.still = v));

  params.onAny((id) => {
    if (id.startsWith('birds.')) return; // the host's: nothing in the scene's picture hangs on them
    if (id.startsWith('tools.') && id !== 'tools.quality') return;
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
    ctx.showQuality('quality.still', !!ctx.quality.still);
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
    // With birds to mirror, the mirror image is redrawn on every frame: they move too fast for
    // every other one.
    ctx.skipMirror = steady && (ctx.frame & 1) === 1 && !flock.active;
    renderer.info.reset();
    ctx.mirrorNeed.update(camera, u.uGroundScale.value === 1 && (!params.has('terrain.treeLine') || params.get('terrain.treeLine') === 1));
    flock.update(camera);
    for (const name of MODULE_ORDER) ctx.modules[name]?.update?.(dt, t);
    for (const name of MODULE_ORDER) ctx.modules[name]?.prerender?.(ctx);
    ctx.culler.run(camera);
    const putBack = still.before(camera, post.temporal, !moved && restart === undefined);
    post.render(scene, camera, { grainSeed: ctx.frame % 97, bloom: ctx.quality.bloom, keepBloom: steady && (ctx.frame & 1) === 0, moved, restart, gathering: u.uGather, rotors: ctx.modules.windmills?.rotors, output, hold });
    if (putBack) putBack();
    // What the frame drew, kept here: the host's own drawing counts on the same renderer.
    drawn.calls = renderer.info.render.calls;
    drawn.triangles = renderer.info.render.triangles;
    ctx.frame++;
    ctx.accumFrame++;
  }

  try {
    give();
    await Promise.all(pendingTextures);
    if (disposed || cancelled()) throw new Error('Kinderdijk scene: the build was called off');
    take();
    await shadersReady();
    progress(MODULE_ORDER.length + 1, STEPS);
    // The textures go to the GPU one to a frame. All of them in the first frame, about 80 MB and the
    // smaller sizes of each to work out, held the GPU up in one block, and with it everything else
    // the browser draws: the host's loading bar stood still.
    for (let i = 0; i < textures.length; i++) {
      await pause();
      if (textures[i].image) renderer.initTexture(textures[i]);
      progress(MODULE_ORDER.length + 1 + (i + 1) / textures.length, STEPS);
    }
    await pause();
    renderFrame(0, 0); // builds what is left and fills the stored pictures, before the host shows anything
    progress(STEPS, STEPS);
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
      flock.setTexture(texture);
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
    // What stands solid in the scene, for a host's birds to fly around (see windmills.js).
    get solids() {
      return ctx.modules.windmills ? ctx.modules.windmills.solids() : [];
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
    // For a host's speed test: the scene with one part left out, or made another way, at a time.
    // A list of { name, apply }; apply() makes the change and returns the function that undoes it,
    // or null where the change is nothing at this level (it is then not worth timing). The host
    // draws and times the frames, and lets some pass first: what is stored of the picture is made
    // anew after a change (the still parts take some thirty frames).
    // Leaving the plants out uncovers ground that then has to be shaded, so that line can cost more
    // than it seems to save.
    speedSteps() {
      if (disposed) return [];
      const m = ctx.modules;
      const fresh = () => {
        ctx.lookEpoch++;
        ctx.invalidate();
      };
      const hide = (obj) => {
        if (!obj || !obj.visible) return null;
        obj.visible = false;
        return () => (obj.visible = true);
      };
      const mute = (mod, fn) => {
        if (!mod || !mod[fn]) return null;
        const was = mod[fn];
        mod[fn] = () => {};
        return () => (mod[fn] = was);
      };
      const set = (key, value) => {
        const was = ctx.quality[key];
        if (was === value) return null;
        ctx.quality[key] = value;
        return () => (ctx.quality[key] = was);
      };
      const both = (...undo) => (undo.some(Boolean) ? () => undo.forEach((f) => f && f()) : null);
      const relaid = (undo) => {
        if (!undo) return null;
        take();
        layout(true);
        give();
        return () => {
          undo();
          take();
          layout(true);
          give();
        };
      };
      const share = (k) => () => {
        if (ctx.quality.drawScale === null || view.share !== 1) return null;
        post.setShare(k);
        return () => post.setShare(view.share);
      };
      const below = QUALITY_NAMES[QUALITY_NAMES.indexOf(qualityName) - 1];
      const steps = [
        ['without plants', () => hide(m.vegetation?.group)],
        // Plants without distance levels (assets/vegetation/lod.js): what those levels are worth.
        ['every plant whole', () => (m.vegetation?.useLevels?.(false) ? () => m.vegetation.useLevels(true) : null)],
        // The level below's distances: plants drawn simpler, and gathered into clumps, from nearer by.
        [`plants simpler from nearer by (as at ${below})`, () => (below && m.vegetation?.tryLevels ? m.vegetation.tryLevels(QUALITY[below].lod) : null)],
        ['without mills', () => hide(m.windmills?.group)],
        ['without ground', () => hide(m.terrain?.ground)],
        ['without water', () => both(hide(m.water?.mesh), mute(m.water, 'prerender'))],
        ['water mirror image held', () => mute(m.water, 'prerender')],
        // The land and the mills' bodies drawn anew in every frame (core/still.js): what painting them once is worth.
        ['still parts drawn every frame', () => set('still', false)],
        ['clouds held', () => mute(m.sky, 'prerender')],
        ['clouds worked out every second frame', () => ((ctx.quality.cloudEvery || 1) === 1 ? set('cloudEvery', 2) : null)],
        ['without glare', () => set('bloom', false)],
        ['scene without edge smoothing', () => relaid(ctx.quality.msaa ? set('msaa', 0) : null)],
        ['scene drawn at 70% size', share(0.7)],
        ['scene drawn at 50% size', share(0.5)],
      ];
      return steps.map(([name, change]) => ({
        name,
        apply() {
          const undo = change();
          if (!undo) return null;
          fresh();
          return () => {
            undo();
            fresh();
          };
        },
      }));
    },
    dispose: teardown,
  };
  return api;
}

// The parameters that belong to no single asset, as on the scene's own page, without the ones for that page
// (pause, frame rate display, speed test, reference photo). The asset modules read some of these.
function defineCoreParams(ctx) {
  const { params, uniforms: u, sunLight } = ctx;
  const P = (def) => params.define(def);
  const col = (c) => [c[0], c[1], c[2]];

  P({ id: 'sky.zenith', tab: 'Sky', group: 'Sky colors', label: 'Top of sky', type: 'color', value: col(ATMOSPHERE.zenith), scale: 0.5, onChange: (v) => u.uSkyZenith.value.setRGB(...v) });
  P({ id: 'sky.mid', tab: 'Sky', group: 'Sky colors', label: 'Middle of sky', type: 'color', value: col(ATMOSPHERE.mid), scale: 1.5, onChange: (v) => u.uSkyMid.value.setRGB(...v) });
  P({ id: 'sky.horizon', tab: 'Sky', group: 'Sky colors', label: 'Horizon', type: 'color', value: col(ATMOSPHERE.horizon), scale: 3, onChange: (v) => u.uSkyHorizon.value.setRGB(...v) });
  P({ id: 'sky.glowColor', tab: 'Sky', group: 'Horizon glow', label: 'Glow color', type: 'color', value: col(ATMOSPHERE.glow), scale: 4, onChange: (v) => u.uGlowColor.value.setRGB(...v).multiplyScalar(params.get('sky.glow')) });
  P({ id: 'sky.glow', tab: 'Sky', group: 'Horizon glow', label: 'Glow strength', min: 0, max: 3, step: 0.01, value: 1, onChange: (v) => u.uGlowColor.value.setRGB(...params.get('sky.glowColor')).multiplyScalar(v) });
  P({ id: 'sky.glowWidth', tab: 'Sky', group: 'Horizon glow', label: 'Glow width', unit: 'deg', min: 5, max: 120, step: 1, value: ATMOSPHERE.glowWidthDeg, onChange: (v) => (u.uGlowShape.value.x = v * DEG) });
  P({ id: 'sky.glowHeight', tab: 'Sky', group: 'Horizon glow', label: 'Glow height', unit: 'deg', min: 1, max: 40, step: 0.5, value: ATMOSPHERE.glowHeightDeg, onChange: (v) => (u.uGlowShape.value.y = Math.sin(v * DEG)) });
  const haze = () => setHaze(u, ATMOSPHERE.hazeDensity * params.get('sky.hazeDensity'), params.get('sky.hazeHeight'), ATMOSPHERE.hazeDensity);
  P({ id: 'sky.hazeDensity', tab: 'Sky', group: 'Haze', label: 'Haze: half hidden at', min: 0, max: 100, step: 0.01, curve: 4, value: ATMOSPHERE.haze, show: (v) => hazeReach(ATMOSPHERE.hazeDensity * v), note: 'How far off the haze half hides a thing on the ground: mills, bushes, reeds, land, water, birds and the low sky alike. Right is thicker.', onChange: haze });
  P({ id: 'sky.hazeHeight', tab: 'Sky', group: 'Haze', label: 'Haze layer height', unit: 'm', min: 5, max: 400, step: 1, value: ATMOSPHERE.hazeHeight, onChange: haze });
  P({ id: 'sky.hazeColor', tab: 'Sky', group: 'Haze', label: 'Haze tint', type: 'color', value: [1, 1, 1], onChange: (v) => u.uHazeTint.value.setRGB(...v) });
  haze();

  const sun = () => {
    const el = params.get('light.sunHeight');
    u.uSunDir.value.set(...CONFIG.sunDirection(params.get('light.sunDirection'), el));
    const c = params.get('light.sunColor');
    u.uSunColor.value.setRGB(c[0], c[1], c[2]).multiplyScalar(params.get('light.sunIntensity'));
    const above = Math.min(1, Math.max(0, (el + 0.5) / 4));
    sunLight.intensity = above * above * (3 - 2 * above) * params.get('light.sunIntensity') * 3.0;
    sunLight.color.setRGB(c[0], c[1], c[2]);
    sunLight.position.copy(u.uSunDir.value).multiplyScalar(500);
    sunLight.target.position.set(0, 0, 0);
  };
  P({ id: 'light.sunHeight', tab: 'Lighting', group: 'Sun', label: 'Sun height', unit: 'deg', min: -8, max: 20, step: 0.1, value: SUN.elevationDeg, onChange: sun });
  P({ id: 'light.sunDirection', tab: 'Lighting', group: 'Sun', label: 'Sun direction', unit: 'deg', min: -60, max: 120, step: 0.5, value: SUN.azimuthDeg, onChange: sun });
  P({ id: 'light.sunColor', tab: 'Lighting', group: 'Sun', label: 'Sun color', type: 'color', value: col(SUN.color), onChange: sun });
  P({ id: 'light.sunIntensity', tab: 'Lighting', group: 'Sun', label: 'Sun intensity', min: 0, max: 4, step: 0.01, value: SUN.intensity, onChange: sun });
  P({ id: 'light.ambient', tab: 'Lighting', group: 'Sky light', label: 'Ambient light', min: 0, max: 4, step: 0.01, value: 1, onChange: (v) => ((u.uAmbient.value = v), (ctx.scene.environmentIntensity = v)) });
  const fill = () => {
    const c = params.get('light.fillColor');
    const k = params.get('light.fill');
    ctx.fillLight.color.setRGB(c[0], c[1], c[2]);
    ctx.fillLight.groundColor.setRGB(c[0] * 0.42, c[1] * 0.4, c[2] * 0.32);
    ctx.fillLight.intensity = k * Math.PI;
    u.uFillLight.value.setRGB(c[0] * k, c[1] * k, c[2] * k);
  };
  P({ id: 'light.fill', tab: 'Lighting', group: 'Sky light', label: 'Overhead sky fill', min: 0, max: 1, step: 0.005, value: LIGHT.fill, onChange: fill });
  P({ id: 'light.fillColor', tab: 'Lighting', group: 'Sky light', label: 'Fill color', type: 'color', value: col(LIGHT.fillColor), onChange: fill });
  fill();
  P({ id: 'light.exposure', tab: 'Lighting', group: 'Final image', label: 'Exposure', min: 0.1, max: 4, step: 0.01, value: POST.exposure });
  P({ id: 'light.contrast', tab: 'Lighting', group: 'Final image', label: 'Contrast', min: 0.5, max: 1.8, step: 0.01, value: POST.contrast });
  P({ id: 'light.saturation', tab: 'Lighting', group: 'Final image', label: 'Saturation', min: 0, max: 2, step: 0.01, value: POST.saturation });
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
  P({ id: 'wind.strength', tab: 'Foliage', group: 'Wind', label: 'Wind strength', unit: 'm/s', min: 0, max: 12, step: 0.1, value: WIND.speed, onChange: (v) => (u.uWindSpeed.value = v) });
  P({ id: 'wind.direction', tab: 'Foliage', group: 'Wind', label: 'Wind direction', unit: 'deg', min: -180, max: 180, step: 1, value: Math.round(windAngle0), onChange: (v) => u.uWindDir.value.set(Math.sin(v * DEG), Math.cos(v * DEG)) });
  P({ id: 'wind.gusts', tab: 'Foliage', group: 'Wind', label: 'Gusts', min: 0, max: 1, step: 0.01, value: WIND.gust, onChange: (v) => (u.uWindGust.value.x = v) });

  P({ id: 'terrain.bankHeight', tab: 'Terrain', label: 'Bank height', min: 0.5, max: 1.8, step: 0.01, value: 1, onChange: (v) => (u.uGroundScale.value = v) });

  P({ id: 'cam.x', tab: 'Camera', group: 'Position', label: 'Sideways', unit: 'm', min: -30, max: 30, step: 0.05, value: CAMERA.position[0] });
  P({ id: 'cam.y', tab: 'Camera', group: 'Position', label: 'Height', unit: 'm', min: 1.3, max: 40, step: 0.05, value: CAMERA.position[1] });
  P({ id: 'cam.z', tab: 'Camera', group: 'Position', label: 'Forward and back', unit: 'm', min: -40, max: 40, step: 0.05, value: CAMERA.position[2] });
  P({ id: 'cam.yaw', tab: 'Camera', group: 'Target', label: 'Turn left and right', unit: 'deg', min: -60, max: 110, step: 0.1, value: CAMERA.yawDeg });
  P({ id: 'cam.pitch', tab: 'Camera', group: 'Target', label: 'Tilt up and down', unit: 'deg', min: -20, max: 45, step: 0.1, value: CAMERA.pitchDeg });
  P({ id: 'cam.fov', tab: 'Camera', group: 'Lens', label: 'Field of view', unit: 'deg', min: 15, max: 75, step: 0.1, value: CAMERA.fovY });

  P({ id: 'tools.quality', tab: 'Quality', order: 0, label: 'Quality level (sets everything below)', type: 'select', value: ctx.quality.name, options: ['low', 'medium', 'high'], noReset: true, hidden: true });
  P({ id: 'quality.pixelRatio', tab: 'Quality', order: 10, group: 'Picture', label: 'Picture size', min: 0.5, max: 2, step: 0.05, value: ctx.quality.pixelRatio, hidden: true });
  P({ id: 'quality.msaa', tab: 'Quality', order: 10, group: 'Picture', label: 'Edge smoothing', type: 'select', value: { 0: 'off', 2: '2x', 4: '4x' }[ctx.quality.msaa] || 'off', options: ['off', '2x', '4x'], hidden: true });
  P({ id: 'quality.temporal', tab: 'Quality', order: 10, group: 'Picture', label: 'Draw small, gather frames to full size', type: 'toggle', value: ctx.quality.drawScale !== null });
  P({ id: 'quality.drawScale', tab: 'Quality', order: 10, group: 'Picture', label: 'Drawn size before gathering', min: 0.4, max: 1, step: 0.05, value: ctx.quality.drawScale ?? 0.7 });
  P({ id: 'quality.still', tab: 'Quality', order: 10, group: 'Picture', label: 'Paint land and mill bodies once', type: 'toggle', value: !!ctx.quality.still });
}
