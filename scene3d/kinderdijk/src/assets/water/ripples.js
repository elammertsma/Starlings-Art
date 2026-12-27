// Wind ripples as a tiling slope field, drawn once on the GPU from a seeded set of sine waves.
//
// The texture stores, per texel, the surface slope along the wind (r) and across it (g) and the
// squares of both (b, a). With mipmaps and anisotropic filtering, one lookup then gives the mean
// slope over a pixel's footprint and, from the squares, how much slope the pixel can no longer
// resolve. The water shader turns the first into a bent reflection and the second into a smeared
// one, so ripples fade into a soft sheen with distance instead of shimmering.

const WAVES = 56;
const K_MIN = 7; // waves per tile, longest
const K_MAX = 44; // waves per tile, shortest
const SPREAD = 0.6; // radians, how far crest directions scatter around the wind

export const RIPPLE_BAND = { kMin: K_MIN, kMax: K_MAX };

export function createRippleTexture(ctx, size = 512) {
  const { THREE, renderer } = ctx;
  const rnd = ctx.rng('water-ripples');

  // Whole numbers of waves per tile in both directions, so the tile repeats without a seam.
  // Wavelengths are spread evenly over the octaves, each carrying about the same slope.
  const waves = new Float32Array(WAVES * 4);
  let energy = 0;
  for (let i = 0; i < WAVES; i++) {
    const k = K_MIN * Math.pow(K_MAX / K_MIN, (i + rnd()) / WAVES);
    const th = Math.max(-1.35, Math.min(1.35, rnd.gauss() * SPREAD));
    let kx = Math.round(k * Math.cos(th));
    const ky = Math.round(k * Math.sin(th));
    if (kx === 0 && ky === 0) kx = 1;
    const amp = 0.7 + 0.6 * rnd();
    waves.set([kx, ky, amp, rnd() * Math.PI * 2], i * 4);
    energy += 0.5 * amp * amp;
  }
  // Scale so the whole field has a root-mean-square slope of 1.
  for (let i = 0; i < WAVES; i++) waves[i * 4 + 2] /= Math.sqrt(energy);

  const target = new THREE.WebGLRenderTarget(size, size, {
    type: THREE.HalfFloatType,
    format: THREE.RGBAFormat,
    depthBuffer: false,
    stencilBuffer: false,
    generateMipmaps: true,
    minFilter: THREE.LinearMipmapLinearFilter,
    magFilter: THREE.LinearFilter,
    wrapS: THREE.RepeatWrapping,
    wrapT: THREE.RepeatWrapping,
    colorSpace: THREE.NoColorSpace,
  });
  target.texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  target.texture.name = 'water ripples';

  const material = new THREE.ShaderMaterial({
    uniforms: { uWaves: { value: waves } },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform vec4 uWaves[${WAVES}];
      varying vec2 vUv;
      void main() {
        vec2 s = vec2(0.0);
        for (int i = 0; i < ${WAVES}; i++) {
          vec4 w = uWaves[i];
          s += normalize(w.xy) * (w.z * cos(6.28318530718 * dot(w.xy, vUv) + w.w));
        }
        gl_FragColor = vec4(s, s * s);
      }`,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  quad.frustumCulled = false;
  const scene = new THREE.Scene();
  scene.add(quad);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const prevTarget = renderer.getRenderTarget();
  const prevFace = renderer.getActiveCubeFace();
  const prevMip = renderer.getActiveMipmapLevel();
  renderer.setRenderTarget(target);
  renderer.render(scene, camera);
  renderer.setRenderTarget(prevTarget, prevFace, prevMip);
  quad.geometry.dispose();
  material.dispose();

  return { texture: target.texture, dispose: () => target.dispose() };
}

// Speed of a ripple of wavelength `lambda` meters on still water: gravity for the long ones,
// surface tension for the short ones.
export function rippleSpeed(lambda) {
  const k = (2 * Math.PI) / Math.max(lambda, 0.004);
  return Math.sqrt(9.81 / k + 7.3e-5 * k);
}
