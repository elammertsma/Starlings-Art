// A host page's birds in the water's mirror image (see embed.js).
//
// The host draws its flock itself, over the finished picture, with its own renderer: a layer of
// premultiplied color laid over the window. The birds are far off and the camera stands 2.6 m
// above the water, so their mirror image is that same layer seen in the direction mirrored at the
// horizon. One far-away sheet, drawn only in the mirror view, puts it there: for each pixel of the
// mirror view it takes the pixel's direction in the world, finds where the main camera sees that
// direction, and reads the birds there. It lies on the far plane and is drawn after everything
// solid, so mirrored mills, banks and reeds stand in front of it, and the water then treats the
// birds as it treats the sky they fly in: ripples, stretch, tint and all.
//
// The layer is display color (what goes to the screen), and the mirror image holds scene light,
// which the final pass turns into display color. So the birds go in through the inverse of that
// pass's tone curve (the curve itself, without contrast and saturation, which are near 1).
const VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  gl_Position = vec4(position.xy, 1.0, 1.0);
  vec3 viewDir = vec3((position.x + projectionMatrix[2][0]) / projectionMatrix[0][0],
                      (position.y + projectionMatrix[2][1]) / projectionMatrix[1][1], -1.0);
  vDir = viewDir * mat3(viewMatrix);
}`;

const FRAG = /* glsl */ `
precision highp float;
uniform sampler2D tFlock;
uniform mat4 uMainVP;
uniform float uExposure;
varying vec3 vDir;
vec3 toLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
}
// Inverse of the final pass's tone curve (Narkowicz fit): the scene light that comes out as y.
vec3 uncurve(vec3 y) {
  y = clamp(y, 0.0, 0.98);
  vec3 a = 2.51 - 2.43 * y;
  vec3 b = 0.03 - 0.59 * y;
  return (-b + sqrt(b * b + 0.56 * a * y)) / (2.0 * a);
}
void main() {
  vec4 c = uMainVP * vec4(normalize(vDir), 0.0);
  if (c.w < 1e-4) discard;
  vec2 uv = c.xy / c.w * 0.5 + 0.5;
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) discard;
  vec4 birds = texture2D(tFlock, uv);
  if (birds.a < 0.004) discard;
  vec3 shown = birds.rgb / birds.a;
  gl_FragColor = vec4(uncurve(toLinear(shown)) / max(uExposure, 1e-3) * birds.a, birds.a);
}`;

export function createFlockMirror(ctx) {
  const { THREE, scene, params, LAYERS } = ctx;
  const texture = new THREE.ExternalTexture(null);
  const material = new THREE.ShaderMaterial({
    name: 'flock mirror',
    uniforms: { tFlock: { value: texture }, uMainVP: { value: new THREE.Matrix4() }, uExposure: { value: 1 } },
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true, // drawn after everything solid, the sky included
    premultipliedAlpha: true,
    depthTest: true, // on the far plane: only where nothing mirrored stands in front
    depthWrite: false,
    toneMapped: false,
  });
  material.userData.noHaze = true;
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = 'flock mirror';
  mesh.frustumCulled = false;
  mesh.renderOrder = 2000;
  mesh.layers.set(LAYERS.REFLECTION_ONLY);
  mesh.visible = false;
  scene.add(mesh);

  return {
    get active() {
      return mesh.visible;
    },
    // A WebGLTexture of this context, or null for no birds.
    setTexture(raw) {
      texture.sourceTexture = raw || null;
      mesh.visible = !!raw;
    },
    update(camera) {
      if (!mesh.visible) return;
      material.uniforms.uMainVP.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      material.uniforms.uExposure.value = params.get('light.exposure');
    },
    dispose() {
      scene.remove(mesh);
      geometry.dispose();
      material.dispose();
    },
  };
}
