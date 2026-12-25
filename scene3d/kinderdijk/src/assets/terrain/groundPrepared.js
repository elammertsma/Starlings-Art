// What the ground's shader would otherwise fetch or work out again for every pixel, made once at load.
// The ground is the costliest surface in the scene, and each of these is the same for every frame.
//
// 1. Packed lookups. Each surface (grass, soil, path) came as three files: color, normal, roughness.
//    The shader reads only two channels of the normal and one of the roughness, so the two are copied,
//    texel for texel, into one texture: normal in red and green, roughness in blue. One lookup of it
//    gives what two gave, with the same numbers.
// 2. Mean colors. The shader divides each color lookup by the texture's average (its smallest mip
//    level). That average is read back once and handed over as a number.
// 3. Slow patterns. Four fields of the turf that change over a meter or more (see FIELDS_GLSL) are
//    drawn once into a texture that covers the land around the viewer, 11 cm a texel, and read from
//    there. Farther out, and whenever this texture could not be made, the shader works them out as
//    before, with the very same function.
//
// Everything here is optional: when a step fails its check, the material keeps the plain way.

// World rectangle the slow patterns are stored for: x0, z0, width, depth in meters, and texels.
const FIELD_BOX = { x: -84, z: -172, w: 112, d: 224, cols: 1024, rows: 2048 };

const VERT = /* glsl */ `
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

const PACK_FRAG = /* glsl */ `
uniform sampler2D tN;
uniform sampler2D tR;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  gl_FragColor = vec4(texelFetch(tN, at, 0).xy, texelFetch(tR, at, 0).g, 1.0);
}`;

const MEAN_FRAG = /* glsl */ `
uniform sampler2D tA;
void main() {
  gl_FragColor = vec4(textureLod(tA, vec2(0.5), 12.0).rgb, 1.0);
}`;

// fieldsGlsl: the shader text that defines kdFieldsAt(vec2) (from groundMaterial.js).
const fieldFrag = (fieldsGlsl) => /* glsl */ `
#include <kd_shared_pars>
#include <kd_wind>
uniform vec4 uDikeX;
uniform float uTexScale;
uniform vec4 uFieldBox; // x0, z0, 1 / width, 1 / depth
uniform vec2 uFieldSize; // texels
${fieldsGlsl}
void main() {
  gl_FragColor = kdFieldsAt(uFieldBox.xy + gl_FragCoord.xy / uFieldSize / uFieldBox.zw);
}`;

const loaded = (tex) => !!(tex.image && (tex.image.complete ?? true) && tex.image.width > 0);

export function createGroundPrepared(ctx, { uniforms, names, fieldsGlsl }) {
  const { THREE, renderer } = ctx;
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), null);
  quad.frustumCulled = false;
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const mk = (frag, u) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: frag, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false });
  const targets = [];
  const materials = [];
  let fieldTarget = null;
  let fieldMat = null;
  let fieldKey = '';

  const draw = (material, target) => {
    quad.material = material;
    renderer.setRenderTarget(target);
    renderer.render(quad, cam);
  };
  const complete = (target) => {
    const gl = renderer.getContext();
    renderer.setRenderTarget(target);
    return gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  };

  for (const name of names) {
    uniforms[`tNR_${name}`] = { value: null };
    uniforms[`uMean_${name}`] = { value: new THREE.Vector3(1, 1, 1) };
  }
  uniforms.tGroundFields = { value: null };
  uniforms.uFieldBox = { value: new THREE.Vector4(FIELD_BOX.x, FIELD_BOX.z, 1 / FIELD_BOX.w, 1 / FIELD_BOX.d) };
  // Lookups stay a texel and a half inside the edge, so they never blend with what lies beyond it.
  uniforms.uFieldEdge = { value: new THREE.Vector2(1.5 / FIELD_BOX.cols, 1.5 / FIELD_BOX.rows) };

  const packMat = mk(PACK_FRAG, { tN: { value: null }, tR: { value: null } });
  const meanMat = mk(MEAN_FRAG, { tA: { value: null } });
  materials.push(packMat, meanMat);

  function pack() {
    const mat = packMat;
    for (const name of names) {
      const tN = uniforms[`tNor_${name}`].value;
      const tR = uniforms[`tRgh_${name}`].value;
      const { width, height } = tN.image;
      if (tR.image.width !== width || tR.image.height !== height) return false;
      const target = new THREE.WebGLRenderTarget(width, height, {
        type: THREE.UnsignedByteType,
        format: THREE.RGBAFormat,
        colorSpace: THREE.NoColorSpace,
        depthBuffer: false,
        generateMipmaps: true,
        minFilter: THREE.LinearMipmapLinearFilter,
        magFilter: THREE.LinearFilter,
        wrapS: THREE.RepeatWrapping,
        wrapT: THREE.RepeatWrapping,
        anisotropy: tN.anisotropy,
      });
      targets.push(target);
      mat.uniforms.tN.value = tN;
      mat.uniforms.tR.value = tR;
      draw(mat, target);
      if (!complete(target)) return false;
      uniforms[`tNR_${name}`].value = target.texture;
    }
    return true;
  }

  function means() {
    const gl = renderer.getContext();
    const mat = meanMat;
    const full = renderer.extensions.has('EXT_color_buffer_float');
    const target = new THREE.WebGLRenderTarget(1, 1, { type: full ? THREE.FloatType : THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
    targets.push(target);
    const px = new Float32Array(4);
    for (let i = 0; i < 8 && gl.getError() !== gl.NO_ERROR; i++); // forget errors left by anything earlier
    for (const name of names) {
      mat.uniforms.tA.value = uniforms[`tAlb_${name}`].value;
      draw(mat, target);
      if (!complete(target)) return false;
      px.fill(-1);
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.FLOAT, px);
      if (gl.getError() !== gl.NO_ERROR) return false;
      for (let i = 0; i < 3; i++) if (!(px[i] > 0.0005 && px[i] <= 1.0001)) return false; // also catches NaN
      uniforms[`uMean_${name}`].value.set(Math.max(px[0], 0.01), Math.max(px[1], 0.01), Math.max(px[2], 0.01));
    }
    return true;
  }

  function fields() {
    if (!fieldMat) {
      fieldMat = mk(fieldFrag(fieldsGlsl), {
        uDikeX: uniforms.uDikeX,
        uTexScale: uniforms.uTexScale,
        uFieldBox: uniforms.uFieldBox,
        uFieldSize: { value: new THREE.Vector2(FIELD_BOX.cols, FIELD_BOX.rows) },
      });
      materials.push(fieldMat);
    }
    if (!fieldTarget) {
      fieldTarget = new THREE.WebGLRenderTarget(FIELD_BOX.cols, FIELD_BOX.rows, {
        type: THREE.HalfFloatType,
        format: THREE.RGBAFormat,
        colorSpace: THREE.NoColorSpace,
        depthBuffer: false,
        generateMipmaps: false,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        wrapS: THREE.ClampToEdgeWrapping,
        wrapT: THREE.ClampToEdgeWrapping,
      });
      targets.push(fieldTarget);
    }
    draw(fieldMat, fieldTarget);
    if (!complete(fieldTarget)) return false;
    uniforms.tGroundFields.value = fieldTarget.texture;
    fieldKey = String(uniforms.uTexScale.value);
    return true;
  }

  const guarded = (fn) => {
    const was = renderer.getRenderTarget();
    let ok = false;
    try {
      ok = fn();
    } catch (e) {
      console.warn('ground: a prepared texture could not be made, keeping the plain way', e);
    }
    renderer.setRenderTarget(was);
    return ok;
  };

  return {
    // True once every file this needs has arrived.
    get loaded() {
      return names.every((n) => loaded(uniforms[`tAlb_${n}`].value) && loaded(uniforms[`tNor_${n}`].value) && loaded(uniforms[`tRgh_${n}`].value));
    },
    // Makes everything (again, after a lost graphics context). Returns which parts worked: { packed, fields }.
    make() {
      for (const t of targets) t.dispose();
      targets.length = 0;
      fieldTarget = null;
      uniforms.tGroundFields.value = null;
      const packed = guarded(() => pack() && means());
      for (const name of names) {
        if (!packed) uniforms[`tNR_${name}`].value = null;
        // With the packed copy made, the two source files are only needed again after a lost context.
        else for (const kind of ['tNor', 'tRgh']) uniforms[`${kind}_${name}`].value.dispose();
      }
      if (!packed) for (const t of targets.splice(0)) t.dispose();
      return { packed, fields: guarded(fields) };
    },
    // Draws the slow patterns again when something they depend on has changed (the texture scale).
    refresh() {
      if (fieldTarget && uniforms.tGroundFields.value && fieldKey !== String(uniforms.uTexScale.value)) guarded(fields);
    },
    dispose() {
      for (const t of targets) t.dispose();
      for (const m of materials) m.dispose();
      quad.geometry.dispose();
    },
  };
}
