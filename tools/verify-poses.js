#!/usr/bin/env node
/**
 * Checks the wing's pose geometry against its invariants and its literature targets.
 * Exits non-zero if an invariant is violated, so it can gate a change.
 *
 *   node tools/verify-poses.js
 *   node tools/verify-poses.js --solve      # also solve the span multipliers for their targets
 *
 * RUN THIS AFTER ANY CHANGE TO THE RIG - the wrist position, the hand-weight band, the
 * shoulder weighting, or any MORPH_* angle. All of those numbers move together: pinning
 * the shoulder once moved the safe hand cap from 60 deg to 45 and shifted both span
 * multipliers. Checking poses one at a time is not enough; the failures live in the
 * COMPOSITIONS, which is why the sweep below walks all four weights at once.
 */
const { constants } = require('./lib/sim-source');
const { poseOutline } = require('./lib/pose-model');

const args = new Set(process.argv.slice(2));
const C = constants(['MORPH_HAND_MAX', 'MORPH_FLEX_SPAN', 'MORPH_FOLD_SPAN', 'MORPH_SPAN_MAX']);
let failed = 0;
const ok = (pass, label, detail) => {
  console.log(`  ${pass ? 'PASS' : 'FAIL'}  ${label}${detail ? '   ' + detail : ''}`);
  if (!pass) failed++;
};

// ---- invariant 1: the outline must never cross itself ----------------------------
const segHit = (a, b, c, d) => {
  const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
  const o1 = o(a, b, c), o2 = o(a, b, d), o3 = o(c, d, a), o4 = o(c, d, b);
  return o1 !== o2 && o3 !== o4 && o1 && o2 && o3 && o4;
};
const selfIntersects = poly => {
  for (let i = 0; i < poly.length; i++)
    for (let j = i + 2; j < poly.length; j++) {
      if (i === 0 && j === poly.length - 1) continue;
      if (segHit(poly[i], poly[(i + 1) % poly.length], poly[j], poly[(j + 1) % poly.length])) return true;
    }
  return false;
};
function sweep(handMax, step = 1 / 6) {
  let bad = 0, total = 0, worst = null;
  for (let f = 0; f <= 1.0001; f += step)
    for (let x = 0; x <= 1.0001; x += step)
      for (let l = 0; l <= 1.0001; l += step)
        for (let a = -1; a <= 1.0001; a += 2 * step) {
          total++;
          if (selfIntersects(poseOutline({ fold: f, flex: x, flare: l, asym: a }, { MORPH_HAND_MAX: handMax }))) {
            bad++; worst = worst || { f, x, l, a };
          }
        }
  return { bad, total, worst };
}

console.log('Wing pose invariants');
const atShipped = sweep(C.MORPH_HAND_MAX);
ok(atShipped.bad === 0, 'no self-intersection at the shipped hand cap',
  `${atShipped.total} compositions, ${atShipped.bad} inverted` +
  (atShipped.worst ? `, first at fold=${atShipped.worst.f.toFixed(2)} flex=${atShipped.worst.x.toFixed(2)} flare=${atShipped.worst.l.toFixed(2)} asym=${atShipped.worst.a.toFixed(2)}` : ''));

let safest = null;
for (let hm = 70; hm >= 20; hm--) if (sweep(hm, 1 / 4).bad === 0) { safest = hm; break; }
console.log(`  note   largest inversion-free hand cap ~${safest}deg (MORPH_HAND_MAX is ${C.MORPH_HAND_MAX})`);

// ---- invariant 2: no pose may draw wider than a fully spread wing -----------------
const span = w => Math.max(...poseOutline(w).map(p => p[0])) / C.MORPH_SPAN_MAX;
let maxSpan = 0, maxAt = null;
for (let f = 0; f <= 1.0001; f += 0.25)
  for (let x = 0; x <= 1.0001; x += 0.25)
    for (let l = 0; l <= 1.0001; l += 0.25)
      for (let a = -1; a <= 1.0001; a += 0.5) {
        const s = span({ fold: f, flex: x, flare: l, asym: a });
        if (s > maxSpan) { maxSpan = s; maxAt = { f, x, l, a }; }
      }
ok(maxSpan <= 1.0001, 'no pose exceeds span 1.00', `max ${maxSpan.toFixed(3)}`);

// ---- the literature targets -------------------------------------------------------
console.log('\nPose targets (span ratio)');
const TARGETS = [
  ['flex (upstroke)', { flex: 1 }, 0.41, 0.03],
  ['fold (dive)',     { fold: 1 }, 0.72, 0.03],
  ['flare (brake)',   { flare: 1 }, 0.98, 0.05],
  ['glide (rest)',    {},           1.00, 0.01],
];
for (const [name, w, target, tol] of TARGETS) {
  const s = span(w);
  ok(Math.abs(s - target) <= tol, name.padEnd(18), `${s.toFixed(3)}  target ${target.toFixed(2)} +-${tol}`);
}

// ---- optional: solve the multipliers back onto their targets ----------------------
if (args.has('--solve')) {
  console.log('\nSolving span multipliers for their targets');
  const solve = (key, w, target) => {
    let lo = 0.3, hi = 1.5;
    for (let i = 0; i < 50; i++) {
      const mid = (lo + hi) / 2;
      const s = Math.max(...poseOutline(w, { [key]: mid }).map(p => p[0])) / C.MORPH_SPAN_MAX;
      if (s > target) hi = mid; else lo = mid;
    }
    return (lo + hi) / 2;
  };
  console.log(`  MORPH_FLEX_SPAN -> ${solve('MORPH_FLEX_SPAN', { flex: 1 }, 0.41).toFixed(3)}  (currently ${C.MORPH_FLEX_SPAN})`);
  console.log(`  MORPH_FOLD_SPAN -> ${solve('MORPH_FOLD_SPAN', { fold: 1 }, 0.72).toFixed(3)}  (currently ${C.MORPH_FOLD_SPAN})`);
}

console.log(failed ? `\n${failed} check(s) FAILED` : '\nAll checks passed');
process.exit(failed ? 1 : 0);
