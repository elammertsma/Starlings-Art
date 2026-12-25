// Bakes the shared ground height (ctx.groundHeight) into textures the water shader can read:
// a fine one around the camera and a coarse one for the far canal. Heights are meters above the
// water, so negative values are depth. Land is stored too (clamped), which lets bilinear filtering
// find the waterline between texels.

// Regions in world meters. `near` is where shorelines are seen up close; `far` covers the rest of
// the canal and the basin. Outside `far` the texture clamps, which continues the straight canal.
export const REGIONS = {
  near: { x0: -84, x1: 28, z0: -172, z1: 52, w: 1024, h: 2048 },
  far: { x0: -220, x1: 80, z0: -420, z1: 80, w: 1024, h: 1024 },
};

const LAND = 0.3; // heights above this are all stored as this
const DEEP = -1.6;
const BLOCK = 8;

async function bakeRegion(ctx, r, pause) {
  const { THREE, groundHeight } = ctx;
  const { x0, z0, w, h } = r;
  const dx = (r.x1 - x0) / w;
  const dz = (r.z1 - z0) / h;
  const toHalf = THREE.DataUtils.toHalfFloat;
  const data = new Uint16Array(w * h);
  const bw = Math.ceil(w / BLOCK);
  const bh = Math.ceil(h / BLOCK);

  // Heights at block corners decide which blocks need every texel worked out: open land and the
  // flat deep bed are filled in one go, which skips most of the area.
  const corner = new Float32Array((bw + 1) * (bh + 1));
  for (let j = 0; j <= bh; j++) {
    const z = z0 + Math.min(j * BLOCK, h) * dz;
    for (let i = 0; i <= bw; i++) corner[j * (bw + 1) + i] = groundHeight(x0 + Math.min(i * BLOCK, w) * dx, z);
  }
  const landHalf = toHalf(LAND);
  for (let bj = 0; bj < bh; bj++) {
    for (let bi = 0; bi < bw; bi++) {
      const k = bj * (bw + 1) + bi;
      const a = corner[k], b = corner[k + 1], c = corner[k + bw + 1], d = corner[k + bw + 2];
      const lo = Math.min(a, b, c, d);
      const hi = Math.max(a, b, c, d);
      const i1 = Math.min(w, (bi + 1) * BLOCK);
      const j1 = Math.min(h, (bj + 1) * BLOCK);
      const flat = lo >= LAND ? landHalf : hi - lo < 1e-4 && hi < -1 ? toHalf(lo) : -1;
      for (let j = bj * BLOCK; j < j1; j++) {
        const row = j * w;
        if (flat >= 0) {
          data.fill(flat, row + bi * BLOCK, row + i1);
          continue;
        }
        const z = z0 + (j + 0.5) * dz;
        for (let i = bi * BLOCK; i < i1; i++) {
          const g = groundHeight(x0 + (i + 0.5) * dx, z);
          data[row + i] = toHalf(g > LAND ? LAND : g < DEEP ? DEEP : g);
        }
      }
    }
    if (pause) await pause();
  }

  const tex = new THREE.DataTexture(data, w, h, THREE.RedFormat, THREE.HalfFloatType);
  tex.minFilter = tex.magFilter = THREE.LinearFilter;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  // Maps world xz to texture coordinates: uv = (xz - offset) * scale.
  const map = new THREE.Vector4(x0, z0, 1 / (r.x1 - x0), 1 / (r.z1 - z0));
  return { texture: tex, map };
}

export async function bakeGround(ctx) {
  // In the live page, give the browser a turn now and then so the loading message can paint.
  let last = performance.now();
  const pause = ctx.isShot || ctx.embedded
    ? null
    : async () => {
        if (performance.now() - last < 24) return;
        await new Promise((r) => setTimeout(r, 0));
        last = performance.now();
      };
  const near = await bakeRegion(ctx, REGIONS.near, pause);
  const far = await bakeRegion(ctx, REGIONS.far, pause);
  return {
    near,
    far,
    dispose() {
      near.texture.dispose();
      far.texture.dispose();
    },
  };
}
