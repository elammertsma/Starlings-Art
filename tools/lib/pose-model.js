/**
 * A JavaScript MIRROR of the two shader stages that shape a bird:
 *   1. birdPoseFS  - the per-bird pose pass (beat, morph weights, wrist hinge angle)
 *   2. birdVS      - the per-vertex morph + flap + hinge transform
 *
 * >>> THIS FILE MUST BE UPDATED IN THE SAME COMMIT AS THOSE SHADERS. <<<
 *
 * Every tunable is read from the source, so constant changes flow through automatically.
 * The FORMULAS do not - they are transcribed. If you change how the shader computes a
 * pose weight, the hinge, or the flap, change it here too or every figure and sweep the
 * tools produce becomes a confident lie. The section comments below name the shader
 * function each block mirrors so the two can be diffed by eye.
 */
const { constants } = require('./sim-source');

const rad = d => d * Math.PI / 180;
const smoothstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Mirrors birdPoseFS: one bird's pose at a point in its wingbeat.
 *
 * theta  - raw stroke phase in radians. -PI/2 is the bottom reversal, 0 mid-upstroke,
 *          +PI/2 the top reversal, +PI mid-downstroke.
 * state  - the flight state that would drive the pose pass:
 *          { demand, flapAmp, brake, speedNorm, banking, unpoweredDescent }
 */
function poseAt(theta, state = {}) {
  const C = constants(['FLAP_SNAP', 'FLAP_FLARE_SOFT', 'FLAP_FLEX_LAG', 'FLAP_FLEX_HOLD', 'FLAP_FLEX_HALF',
                       'FLAP_HINGE_DOWN', 'FLAP_HINGE_UP', 'FLAP_HINGE_WINDOW',
                       'MORPH_FOLD_START', 'MORPH_FOLD_FULL', 'MORPH_BANK_REF']);
  const demand = state.demand ?? 0.7;
  const flapAmp = state.flapAmp ?? 1.0;
  const brake = state.brake ?? 0.0;
  const speedNorm = state.speedNorm ?? 0.0;
  const banking = state.banking ?? 0.0;

  // The warped stroke phase. The beat, the chordwise flex and the wrist hinge all read
  // THIS, so they stay in step through the snap-sharpened downstroke.
  const warp = C.FLAP_SNAP * demand * (1.0 - C.FLAP_FLARE_SOFT * brake);
  const thetaW = theta + warp * Math.sin(theta);
  const wave = Math.sin(thetaW);
  const beat = wave * flapAmp;

  // Flex follows stroke PHASE, not wing height: peaked just past mid-upstroke, gone
  // through the whole downstroke (see the guardrail in docs/WING_MORPHING.md).
  const TAU = 2 * Math.PI;
  const flexD = Math.abs((((thetaW - C.FLAP_FLEX_LAG + Math.PI) % TAU) + TAU) % TAU - Math.PI);
  const wFlex = (1 - smoothstep(C.FLAP_FLEX_HOLD, C.FLAP_FLEX_HALF, flexD)) * flapAmp;

  // Wrist flap-hinge: droop through the upstroke, one whip bump into the early downstroke.
  let hinge = -C.FLAP_HINGE_DOWN * Math.max(Math.cos(thetaW), 0);
  const ds = ((thetaW - Math.PI / 2) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
  hinge += C.FLAP_HINGE_UP * Math.sin(Math.min(1, Math.max(0, ds / C.FLAP_HINGE_WINDOW)) * Math.PI);
  hinge *= flapAmp;

  // The fold shows only in an unpowered descent (1 = descending with the beat stopped).
  const wFold = smoothstep(C.MORPH_FOLD_START, C.MORPH_FOLD_FULL, speedNorm) * (state.unpoweredDescent ?? 1.0);
  const asym = Math.max(-1, Math.min(1, banking / C.MORPH_BANK_REF));

  return { theta, thetaW, wave, beat, flapAmp, wFlex, wFold, wFlare: brake, asym, hinge };
}

/**
 * Mirrors the morph + flap block of birdVS for one vertex.
 *
 * v    - [x, y, z] rest position from the mesh
 * rig  - [handWeight, isWing, isTail] the vertex's aRig attribute
 * P    - a pose from poseAt(), optionally with wFold / wFlare / asym overridden
 */
function transformVertex(v, rig, P) {
  const C = constants(['MORPH_ENABLE', 'MORPH_WRIST_X', 'MORPH_WRIST_Z', 'MORPH_HAND_MAX',
                       'MORPH_FOLD_HAND', 'MORPH_FOLD_ARM', 'MORPH_FOLD_SPAN', 'MORPH_FOLD_TAIL',
                       'MORPH_FLEX_HAND', 'MORPH_FLEX_ARM', 'MORPH_FLEX_SPAN',
                       'MORPH_FLARE_HAND', 'MORPH_FLARE_ARM', 'MORPH_FLARE_PROT', 'MORPH_FLARE_TAIL',
                       'MORPH_TURN_HAND', 'MORPH_TURN_PROT', 'MORPH_SPAN_MAX',
                       'FLAP_ARM_UP_DEG', 'FLAP_ARM_DOWN_DEG']);
  let [x, y, z] = v;
  const wFold = P.wFold ?? 0, wFlex = P.wFlex ?? 0, wFlare = P.wFlare ?? 0, asym = P.asym ?? 0;

  const tailScale = (1 - wFlare) * (1 + (C.MORPH_FOLD_TAIL - 1) * wFold) + C.MORPH_FLARE_TAIL * wFlare;

  if (C.MORPH_ENABLE > 0.5 && rig[1] > 0.5) {
    // ---- chordwise morph (in the wing's own plane) ----
    const sx = Math.sign(x) || 1;
    const handAng = rad(Math.min(C.MORPH_HAND_MAX, Math.max(-C.MORPH_HAND_MAX,
      C.MORPH_FOLD_HAND * wFold + C.MORPH_FLEX_HAND * wFlex
      - C.MORPH_FLARE_HAND * wFlare + C.MORPH_TURN_HAND * asym * sx)));
    const armAng = rad(C.MORPH_FOLD_ARM * wFold + C.MORPH_FLEX_ARM * wFlex - C.MORPH_FLARE_ARM * wFlare);
    const spanS = (1 + (C.MORPH_FOLD_SPAN - 1) * wFold) * (1 + (C.MORPH_FLEX_SPAN - 1) * wFlex);
    const protr = C.MORPH_FLARE_PROT * wFlare - C.MORPH_TURN_PROT * asym * sx;

    let q = [Math.abs(x), z];
    const armW = smoothstep(0.30, 1.00, q[0]);   // shoulder pinned to the body
    const ha = handAng * rig[0];
    let d = [q[0] - C.MORPH_WRIST_X, q[1] - C.MORPH_WRIST_Z];
    q = [C.MORPH_WRIST_X + d[0] * Math.cos(ha) + d[1] * Math.sin(ha),
         C.MORPH_WRIST_Z - d[0] * Math.sin(ha) + d[1] * Math.cos(ha)];
    const sh = [0.30, 0.0];
    d = [q[0] - sh[0], q[1] - sh[1]];
    const aw = armAng * armW;
    q = [sh[0] + d[0] * Math.cos(aw) + d[1] * Math.sin(aw),
         sh[1] - d[0] * Math.sin(aw) + d[1] * Math.cos(aw)];
    q[0] = Math.min(sh[0] + (q[0] - sh[0]) * (1 + (spanS - 1) * armW), C.MORPH_SPAN_MAX);
    q[1] += protr * (0.3 + 0.7 * armW);
    x = sx * q[0]; z = q[1];
  } else if (C.MORPH_ENABLE > 0.5 && rig[2] > 0.5) {
    x *= tailScale;
  }

  // ---- flap: asymmetric arm rotation about the shoulder + the wrist hinge ----
  const wingMask = smoothstep(0.35, 0.6, Math.abs(v[0]));
  const xw = Math.abs(x);
  let flap;
  if (rig[1] > 0.5) {
    const HALF = rad((C.FLAP_ARM_UP_DEG + C.FLAP_ARM_DOWN_DEG) / 2);
    const CENTER = rad((C.FLAP_ARM_UP_DEG - C.FLAP_ARM_DOWN_DEG) / 2);
    const armAng = P.beat * HALF + P.flapAmp * CENTER;
    const inner = Math.min(xw, C.MORPH_WRIST_X);
    const lever = Math.max(xw - C.MORPH_WRIST_X, 0);
    const handAng = armAng + P.hinge;
    flap = (Math.sin(armAng) * inner + Math.sin(handAng) * lever) * wingMask;
    const reach = inner * Math.cos(armAng) + lever * Math.cos(handAng);
    x = Math.sign(x) * (xw + (reach - xw) * wingMask);
  } else {
    flap = P.beat * wingMask * xw * 0.5;
  }
  y += flap + P.beat * 0.05;
  return [x, y, z];
}

/** Convenience: the whole mesh posed, as flat triangles ready to draw. */
function posedTriangles(mesh, P) {
  return mesh.tris.map((t, i) => t.map((v, k) => transformVertex(v, mesh.rigs[i][k], P)));
}

/**
 * The wing OUTLINE under a chordwise pose - the cheap 2D form used by the sweeps.
 * Mirrors the same morph block above, minus the flap (which cannot self-intersect).
 * Returns [[x, z], ...] for the right wing.
 */
function poseOutline(weights, overrides = {}) {
  const C = { ...constants(), ...overrides };
  const { wingOutline } = require('./sim-source');
  const w = { fold: 0, flex: 0, flare: 0, asym: 0, ...weights };
  const handW = x => smoothstep(C.MORPH_HAND_LO, C.MORPH_HAND_HI, x);
  const handAng = rad(Math.min(C.MORPH_HAND_MAX, Math.max(-C.MORPH_HAND_MAX,
    C.MORPH_FOLD_HAND * w.fold + C.MORPH_FLEX_HAND * w.flex
    - C.MORPH_FLARE_HAND * w.flare + C.MORPH_TURN_HAND * w.asym)));
  const armAng = rad(C.MORPH_FOLD_ARM * w.fold + C.MORPH_FLEX_ARM * w.flex - C.MORPH_FLARE_ARM * w.flare);
  const spanS = (1 + (C.MORPH_FOLD_SPAN - 1) * w.fold) * (1 + (C.MORPH_FLEX_SPAN - 1) * w.flex);
  const protr = C.MORPH_FLARE_PROT * w.flare - C.MORPH_TURN_PROT * w.asym;

  return wingOutline().map(([x, , z]) => {
    let q = [x, z];
    const armW = smoothstep(0.30, 1.00, q[0]);
    const ha = handAng * handW(x);
    let d = [q[0] - C.MORPH_WRIST_X, q[1] - C.MORPH_WRIST_Z];
    q = [C.MORPH_WRIST_X + d[0] * Math.cos(ha) + d[1] * Math.sin(ha),
         C.MORPH_WRIST_Z - d[0] * Math.sin(ha) + d[1] * Math.cos(ha)];
    const sh = [0.30, 0.0];
    d = [q[0] - sh[0], q[1] - sh[1]];
    const aw = armAng * armW;
    q = [sh[0] + d[0] * Math.cos(aw) + d[1] * Math.sin(aw),
         sh[1] - d[0] * Math.sin(aw) + d[1] * Math.cos(aw)];
    q[0] = Math.min(sh[0] + (q[0] - sh[0]) * (1 + (spanS - 1) * armW), C.MORPH_SPAN_MAX);
    q[1] += protr * (0.3 + 0.7 * armW);
    return q;
  });
}

module.exports = { rad, smoothstep, poseAt, transformVertex, posedTriangles, poseOutline };
