// Terrain: the ground mesh and its material, the far landscape, and small props.
// The land's shape comes from ctx.groundHeight (src/core/ground.js) and from nowhere else.
import { buildGroundMesh } from './terrain/groundMesh.js';
import { createGroundMaterial } from './terrain/groundMaterial.js';
import { buildLandscape } from './terrain/landscape.js';
import { buildProps } from './terrain/props.js';
import { createPhotoFrame } from './terrain/bag.js';
import { splitGeometry, divideGeometry } from '../core/chunks.js';

const LEAST = 1500; // a side piece of a big mesh has at least this many triangles (see core/chunks.js)

export async function create(ctx) {
  const { THREE, scene, params, LAYERS } = ctx;
  const group = new THREE.Group();
  group.name = 'terrain';
  // Adds a mesh in pieces (see core/chunks.js) and gives back the pieces. The pieces' bounds leave
  // room for the sliders: land up to 1.8 times as high and half a meter of rough growth on it,
  // trees up to 3 times as high.
  const add = (name, geometry, material, mainOnly, { order = 0, parent = group, tall = 1.8 } = {}) => {
    const make = (g) => {
      const mesh = new THREE.Mesh(g, material);
      mesh.name = name;
      mesh.renderOrder = order;
      if (mainOnly) mesh.layers.set(LAYERS.MAIN_ONLY);
      parent.add(mesh);
      return mesh;
    };
    const parts = splitGeometry(THREE, geometry, ctx.eye, LEAST, { grow: (y) => y * tall + 0.5 }).map((piece) => ({ mesh: make(piece.geometry), block: piece.block }));
    if (parts.length === 1) {
      ctx.culler.add(parts[0].mesh, parts[0].block);
      return [parts[0].mesh];
    }
    // The uncut mesh as well: it is drawn, in one call, whenever all of its pieces are in view.
    if (!geometry.boundingSphere) geometry.computeBoundingSphere();
    const whole = make(geometry);
    ctx.culler.addSet(whole, parts);
    return [whole, ...parts.map((p) => p.mesh)];
  };

  const ground = createGroundMaterial(ctx);
  const plain = new THREE.PlaneGeometry(1, 1); // has what the ground's mesh has: positions and normals
  ctx.buildShader?.(ground.material, plain);
  plain.dispose();
  const groundUnmirrored = [];
  const groundGroup = new THREE.Group();
  groundGroup.name = 'ground';
  group.add(groundGroup);
  for (const part of buildGroundMesh(ctx)) {
    // The ground has the costliest shader of all and lies behind nearly everything else. Drawn after
    // the plants, mills and props (order 10), it is shaded only where it ends up visible. (Left to
    // itself the renderer draws opaque things in the order their materials were made, the ground first.)
    const meshes = add(`ground ${part.name}`, part.geometry, ground.material, part.mainOnly, { order: 10, parent: groundGroup });
    if (part.name === 'unmirrored') groundUnmirrored.push(...meshes);
  }

  const photo = createPhotoFrame(ctx);
  const props = buildProps(ctx, photo);
  const land = buildLandscape(ctx, photo, props.dry);
  // Most of the far tree line stands too low beyond the far shores to reach the water's mirror
  // image (core/mirrorNeed.js): only the part that can is drawn there.
  const need = ctx.mirrorNeed;
  const [treesSeen, treesUnseen] = divideGeometry(THREE, land.trees.build(), (ax, ay, az, bx, by, bz, cx, cy, cz) =>
    need.point(ax, ay, az) || need.point(bx, by, bz) || need.point(cx, cy, cz) || need.point((ax + bx + cx) / 3, (ay + by + cy) / 3, (az + bz + cz) / 3)
    || need.point((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2) || need.point((bx + cx) / 2, (by + cy) / 2, (bz + cz) / 2) || need.point((cx + ax) / 2, (cy + ay) / 2, (cz + az) / 2));
  const unmirrored = []; // meshes kept out of the mirror image while the leaner mirror image holds
  const treeMeshes = [];
  if (treesSeen) treeMeshes.push(...add('far trees', treesSeen, land.treeMaterial, false, { tall: 3 }));
  if (treesUnseen) {
    const meshes = add('far trees', treesUnseen, land.treeMaterial, true, { tall: 3 });
    treeMeshes.push(...meshes);
    unmirrored.push(...meshes);
  }
  treeMeshes.push(...add('right wood', land.wood.build(), land.treeMaterial, true, { tall: 3 }));
  unmirrored.push(...groundUnmirrored);
  let lean = true;
  add('waterside props', props.wet.build(), props.material, false);
  add('props and farms', props.dry.build(), props.material, true);
  scene.add(group);

  const u = ground.uniforms;
  const P = (id, label, more) => params.define({ id: `terrain.${id}`, tab: 'Terrain', label, ...more });
  P('pathVisibility', 'Path visibility', { min: 0, max: 2, step: 0.01, value: 1, onChange: (v) => (u.uPathVis.value = v) });
  P('groundColor', 'Ground color', { type: 'color', value: [1, 1, 1], scale: 2, onChange: (v) => u.uGroundTint.value.setRGB(...v) });
  P('textureScale', 'Texture scale', { min: 0.25, max: 4, step: 0.01, value: 1, onChange: (v) => (u.uTexScale.value = v) });
  P('wetness', 'Shore wetness', { min: 0, max: 3, step: 0.01, value: 1, onChange: (v) => (u.uWetness.value = v) });
  // Cycle 10: one switch per change. 0 gives the Cycle 9 look of that item, 1 the new look.
  const U = (id, label, uniform, value) => P(id, label, { min: 0, max: 1, step: 0.01, value, onChange: (v) => (uniform.value = v) });
  U('trackPatches', 'Track: grain gathered into damp and dry patches', u.uTrackPatches, 0); // lost its blind check: off
  U('trackRagged', 'Track: wandering edges and middle strip', u.uTrackRagged, 0); // lost its blind check: off
  U('bankLip', 'Far bank waterline: lighter, broken lip', u.uBankLip, 0); // judges saw a bright green strip: off
  U('ditchRim', 'Right ditch: rough near bank hides water', u.uDitchRim, 1);
  P('treeLine', 'Distant tree height', { min: 0, max: 3, step: 0.01, value: 1, onChange: (v) => {
    for (const mesh of treeMeshes) {
      mesh.userData.on = v > 0.001; // the culler (core/chunks.js) decides what is drawn
      mesh.scale.y = Math.max(v, 0.001);
    }
  } });

  return {
    group,
    ground: groundGroup,
    places: props.places, // spots the plants should keep clear: { what, x, z, radius }
    groundMaterial: ground,
    update() {
      ground.prepare();
      // Outside the room the leaner mirror image was worked out for, everything is mirrored again.
      if (need.lean === lean) return;
      lean = need.lean;
      for (const mesh of unmirrored) mesh.layers.set(lean ? LAYERS.MAIN_ONLY : LAYERS.BOTH);
    },
    dispose() {
      scene.remove(group);
      group.traverse((o) => o.geometry && o.geometry.dispose());
      ground.material.dispose();
      ground.dispose();
      land.treeMaterial.dispose();
      props.material.dispose();
      for (const t of ground.textures) t.dispose();
    },
  };
}
