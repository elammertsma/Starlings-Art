// The scene once more, through a long lens: for a host that shows a thing up close (Starlings' bird
// panel). A second camera in the main camera's place, turned to a point and zoomed in on it.
//
// It is cheap because almost nothing is worked out again. The clouds are looked up in the picture
// of them this frame already has (assets/sky.js finds them by direction, from any camera), as are the
// water's mirror image, the light and the ground's stored pictures; what is drawn is only what such
// a narrow view holds, and that is mostly sky. Both scenes use it.
//
// Call it after the frame: it uses what the frame prepared, and changes nothing the next one needs.
export function createCloseUp(ctx) {
  const { THREE, scene, renderer, LAYERS } = ctx;
  const cam = new THREE.PerspectiveCamera();
  if (LAYERS) cam.layers.enable(LAYERS.MAIN_ONLY); // (Waddenzee has everything in one)
  const at = new THREE.Vector3();
  const drawn = { calls: 0, triangles: 0 };

  // What lies lower than the eye (the land, the water) cannot be in a view whose lowest line of
  // sight does not go down. It is most of the scene's geometry, much of it in pieces that reach
  // around the eye and so are never left out by the culler, and a bird is nearly always looked up
  // at. (The land can be raised in the settings panel: uGroundScale.)
  const boxes = new Map(); // the highest each plain mesh reaches, in meters; by geometry
  function lower(mesh, eye) {
    if (mesh.isInstancedMesh || mesh.geometry.isInstancedBufferGeometry || mesh.name === 'sky' || mesh.name === 'still parts') return false;
    let top = boxes.get(mesh.geometry);
    if (top === undefined) {
      if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
      top = mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld).max.y;
      boxes.set(mesh.geometry, top);
    }
    return Math.max(top, 0) * (ctx.uniforms.uGroundScale?.value ?? 1) + 0.2 < eye;
  }
  const left = [];
  // The lowest line of sight, as the height it gains: along the view's lower edge, at its corners.
  const ray = new THREE.Vector3();
  function leaveOutLow() {
    for (const x of [-1, 1]) {
      const tan = Math.tan((cam.fov * Math.PI) / 360);
      if (ray.set(x * tan * cam.aspect, -tan, -1).transformDirection(cam.matrixWorld).y < 0) return;
    }
    scene.traverseVisible((o) => {
      if (o.isMesh && o.geometry.attributes.position && lower(o, cam.position.y)) left.push(o);
    });
    for (const o of left) o.visible = false;
  }

  // camera: the scene's own. target: the host's, half floats: scene light before exposure.
  // view: { at: [x, y, z] in the scene's world, fov: degrees of the view's height, aspect,
  //         near: meters along the view up to which everything is left out }
  function draw(camera, target, view) {
    cam.position.setFromMatrixPosition(camera.matrixWorld);
    cam.up.set(0, 1, 0);
    cam.lookAt(at.fromArray(view.at));
    cam.fov = view.fov;
    cam.aspect = view.aspect;
    cam.near = Math.max(camera.near, view.near || 0);
    cam.far = camera.far;
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld(true);
    const { calls, triangles } = renderer.info.render;
    const shadows = renderer.shadowMap.autoUpdate;
    renderer.shadowMap.autoUpdate = false;
    if (ctx.culler) ctx.culler.run(cam);
    leaveOutLow();
    try {
      renderer.setRenderTarget(target);
      renderer.clear();
      renderer.render(scene, cam);
    } finally {
      for (const o of left.splice(0)) o.visible = true;
      if (ctx.culler) ctx.culler.run(camera);
      renderer.shadowMap.autoUpdate = shadows;
    }
    drawn.calls = renderer.info.render.calls - calls;
    drawn.triangles = renderer.info.render.triangles - triangles;
    return drawn;
  }
  return { draw };
}
