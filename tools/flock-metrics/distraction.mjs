// distraction.mjs - what a DISTRACTED bird actually does (see the DISTRACT_* block in the page).
//
// The question this exists to answer: an initiator is given a heading and told to chase it, so
// does it? Reading the code cannot tell you - the command is resolved in the bird's own frame by
// the bank split, where the sideways part becomes a roll (lagged by BANK_ROLL_IN_TIME, capped by
// BANK_PHYS_MAX) and the vertical part is applied with no lag at all. Those two channels have
// very different authority, so "it flies where it was told" has to be measured.
//
//   node distraction.mjs                                   # 10 kicks, shipped heading pick
//   node distraction.mjs --azoff 170                       # force the ask dead astern
//   node distraction.mjs --azoff 90 --pitch 0              # max turn authority, level command
//   node distraction.mjs --rollin 0.10 --rollout 0.28       # ...against different roll times
//   node distraction.mjs --mode flock --snaps 10           # the flock's own pitch, for comparison
//   STARLINGS_HTML=/path/base.html node distraction.mjs    # measure another copy of the page (A/B)
//
// --azoff forces the commanded azimuth to that many degrees off the bird's heading AT THE KICK,
// and --pitch forces the commanded pitch; both are harness patches over the page's own random
// pick, so a single geometry can be isolated. Without them the shipped pick is used.
//
// Every initiator is reported against a MATCHED CONTROL - an undistracted bird sampled over the
// same window. Without it the numbers are unreadable: the flock carries its own vertical churn,
// and an initiator's pitch only means something next to a bird that was not distracted at all.
import { bootPage, parseArgs } from './boot.mjs';

const args = parseArgs(process.argv.slice(2));
const MODE = args.mode || 'initiator';
const BIRDS = +(args.birds || 1200);
const SETTLE = +(args.settle || 25);
const SEED = +(args.seed || 1);
const TRIALS = +(args.trials || 10);
const DUR = +(args.dur || 2000);                               // ms per kick
const SNAPS = +(args.snaps || 10), GAP = +(args.gap || 2);     // flock mode: how many, how far apart
const AZOFF = args.azoff === undefined ? null : +args.azoff;   // deg from the bird's heading
const PITCH = args.pitch === undefined ? null : +args.pitch;   // deg
const ROLLIN = args.rollin;                                    // override BANK_ROLL_IN_TIME
const ROLLOUT = args.rollout;                                  // override BANK_ROLL_OUT_TIME
const DISTW = args.distractw;                                  // override DISTRACT_TARGET_WEIGHT
const FRAMES = Math.ceil(DUR / (1000 / 60));
const PRE = 90;                                                // frames of before-the-kick baseline

// Patches keyed on the CONSTANT, not its value, so a re-tune in the page does not strand them.
const extraPatches = [];
if (ROLLIN !== undefined) extraPatches.push([/const BANK_ROLL_IN_TIME\s*=\s*[^;]+;/, `const BANK_ROLL_IN_TIME = ${ROLLIN};`]);
if (ROLLOUT !== undefined) extraPatches.push([/const BANK_ROLL_OUT_TIME\s*=\s*[^;]+;/, `const BANK_ROLL_OUT_TIME = ${ROLLOUT};`]);
if (DISTW !== undefined) extraPatches.push([/const DISTRACT_TARGET_WEIGHT\s*=\s*[^;]+;/, `const DISTRACT_TARGET_WEIGHT = ${DISTW};`]);
if (MODE === 'initiator') {
  // Only OUR kicks are in flight, so the bird being tracked is unambiguous.
  extraPatches.push([/const DISTRACT_MEAN_CONCURRENT\s*=\s*[^;]+;/, 'const DISTRACT_MEAN_CONCURRENT = 0.0;']);
  extraPatches.push(['const az = Math.random() * Math.PI * 2;',
    'const az = (window.__forceAz !== undefined && window.__forceAz !== null) ? window.__forceAz : Math.random() * Math.PI * 2;']);
  extraPatches.push(['const pitch = (Math.random() - 0.5) * 0.5;',
    'const pitch = (window.__forcePitch !== undefined && window.__forcePitch !== null) ? window.__forcePitch : (Math.random() - 0.5) * 0.5;']);
}

const { page, close, waitSim } = await bootPage({ variantName: 'baseline', birds: BIRDS, seed: SEED, extraPatches });
await waitSim(SETTLE, 'settle');

const deg = 180 / Math.PI;
const pitchOf = (v) => Math.asin(v[1] / Math.hypot(v[0], v[1], v[2])) * deg;
const azOf = (v) => Math.atan2(v[2], v[0]) * deg;
const wrap = (d) => { while (d > 180) d -= 360; while (d < -180) d += 360; return d; };
const mean = (a) => a.reduce((x, y) => x + y, 0) / (a.length || 1);
const q = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(p / 100 * (s.length - 1))]; };

// The whole flock, sampled at instants. Reads the position and velocity textures back in one go;
// this is the yardstick an initiator's pitch has to be read against.
async function flockSnapshot() {
  return page.evaluate(() => {
    const D = window.starlingsDebug, W = 512;
    const shown = Math.floor(D.shownBirds);
    const bp = new Float32Array(W * W * 4), bv = new Float32Array(W * W * 4);
    D.renderer.readRenderTargetPixels(D.gpuCompute.getCurrentRenderTarget(D.positionVariable), 0, 0, W, W, bp);
    D.renderer.readRenderTargetPixels(D.gpuCompute.getCurrentRenderTarget(D.velocityVariable), 0, 0, W, W, bv);
    const lo = D.velocityUniforms.uMinSpeed.value, hi = D.velocityUniforms.uMaxSpeed.value;
    const pitch = [], sn = [];
    for (let i = 0; i < W * W; i++) {
      const id = bp[i * 4 + 3]; if (!(id >= 0 && id < shown)) continue;
      const sp = Math.hypot(bv[i * 4], bv[i * 4 + 1], bv[i * 4 + 2]); if (sp < 1e-6) continue;
      pitch.push(Math.abs(Math.asin(bv[i * 4 + 1] / sp)) * 180 / Math.PI);
      sn.push((sp - lo) / Math.max(hi - lo, 1e-6));
    }
    return { pitch, sn };
  });
}

if (MODE === 'flock') {
  const all = { pitch: [], sn: [] };
  for (let s = 0; s < SNAPS; s++) {
    const snap = await flockSnapshot();
    all.pitch.push(...snap.pitch); all.sn.push(...snap.sn);
    const now = await page.evaluate(() => window.__vclock.now / 1000);
    await waitSim(now + GAP, `snap ${s + 1}/${SNAPS}`);
  }
  console.log(`\n=== flock, ${BIRDS} birds, ${SNAPS} snapshots, roll ${ROLLIN === undefined ? 'as shipped' : ROLLIN}/${ROLLOUT === undefined ? 'as shipped' : ROLLOUT}, distractW ${DISTW === undefined ? 'as shipped' : DISTW} ===`);
  console.log(`  |pitch| deg      mean ${mean(all.pitch).toFixed(1)}  p50 ${q(all.pitch, 50).toFixed(1)}  p90 ${q(all.pitch, 90).toFixed(1)}  p99 ${q(all.pitch, 99).toFixed(1)}   (share over 45 deg: ${(100 * all.pitch.filter(p => p > 45).length / all.pitch.length).toFixed(1)}%)`);
  console.log(`  speed band pos   p10 ${q(all.sn, 10).toFixed(2)}  p50 ${q(all.sn, 50).toFixed(2)}  p90 ${q(all.sn, 90).toFixed(2)}   (live reference p50 ~0.29-0.47; a pumped clock reads ~0.05)`);
  await close();
} else {
  const out = await page.evaluate(async ({ trials, durMs, frames, pre, azoff, pitchDeg }) => {
    const D = window.starlingsDebug, W = 512;
    const shown = Math.floor(D.shownBirds);
    const bp = new Float32Array(W * W * 4), bv = new Float32Array(W * W * 4);
    const read = () => {
      D.renderer.readRenderTargetPixels(D.gpuCompute.getCurrentRenderTarget(D.positionVariable), 0, 0, W, W, bp);
      D.renderer.readRenderTargetPixels(D.gpuCompute.getCurrentRenderTarget(D.velocityVariable), 0, 0, W, W, bv);
    };
    const nextFrame = () => new Promise(res => requestAnimationFrame(() => res()));
    // The spatial sort moves birds between texels every frame, so both birds are found by SPAWN
    // ID in one scan rather than by remembering a texel.
    const sample2 = (idA, idB) => {
      read();
      let a = null, b = null;
      for (let i = 0; i < W * W; i++) {
        const id = bp[i * 4 + 3];
        if (Math.abs(id - idA) < 0.5) a = [bv[i * 4], bv[i * 4 + 1], bv[i * 4 + 2], bv[i * 4 + 3]];
        else if (Math.abs(id - idB) < 0.5) b = [bv[i * 4], bv[i * 4 + 1], bv[i * 4 + 2], bv[i * 4 + 3]];
        if (a && b) break;
      }
      return [a, b];
    };

    const trialsOut = [];
    for (let t = 0; t < trials; t++) {
      const id = Math.floor((t + 0.5) / trials * shown);
      const ctrl = (id + 37) % shown;                     // the matched control
      const preA = [], preB = [];
      for (let f = 0; f < pre; f++) { const [a, b] = sample2(id, ctrl); if (a) preA.push(a); if (b) preB.push(b); await nextFrame(); }
      if (!preA.length) continue;
      const v = preA[preA.length - 1];
      window.__forceAz = azoff === null ? null : Math.atan2(v[2], v[0]) + azoff * Math.PI / 180;
      window.__forcePitch = pitchDeg === null ? null : pitchDeg * Math.PI / 180;
      const got = D.distract(durMs, id);
      if (got < 0) continue;
      const live = D.distractions.live.find(d => d.id === got);
      const dir = live ? live.dir.slice() : null;
      const onA = [], onB = [];
      for (let f = 0; f < frames; f++) { const [a, b] = sample2(got, ctrl); if (a) onA.push(a); if (b) onB.push(b); await nextFrame(); }
      trialsOut.push({ id: got, dir, preA, onA, preB, onB });
      for (let f = 0; f < 45; f++) await nextFrame();     // let the flock settle before the next kick
    }
    return { shown, trials: trialsOut };
  }, { trials: TRIALS, durMs: DUR, frames: FRAMES, pre: PRE, azoff: AZOFF, pitchDeg: PITCH });

  const label = `azoff ${AZOFF === null ? 'as shipped' : AZOFF + ' deg'}, pitch ${PITCH === null ? 'as shipped' : PITCH + ' deg'}, roll ${ROLLIN === undefined ? 'as shipped' : ROLLIN}/${ROLLOUT === undefined ? 'as shipped' : ROLLOUT}, distractW ${DISTW === undefined ? 'as shipped' : DISTW}`;
  console.log(`\n=== initiators: ${label}, ${DUR} ms kicks, ${BIRDS} birds ===`);
  console.log('        |  initiator |pitch| deg  |  control bird |pitch| deg |  yaw err deg      turned');
  console.log('  id    |  pre   during  peak     |  pre   during  peak      |  start -> end  best    deg');
  const A = { preM: [], onM: [], onP: [], cPreM: [], cOnM: [], cOnP: [], y0: [], y1: [], best: [], turned: [], cTurned: [], cmdP: [] };
  for (const t of out.trials) {
    if (!t.dir || t.onA.length < 20) continue;
    const pp = t.preA.map(v => Math.abs(pitchOf(v))), op = t.onA.map(v => Math.abs(pitchOf(v)));
    const cpp = t.preB.map(v => Math.abs(pitchOf(v))), cop = t.onB.map(v => Math.abs(pitchOf(v)));
    const cmdAz = azOf(t.dir);
    const y0 = Math.abs(wrap(cmdAz - azOf(t.preA[t.preA.length - 1])));
    const y1 = Math.abs(wrap(cmdAz - azOf(t.onA[t.onA.length - 1])));
    // End-of-window error alone cannot tell a bird that never turned from one that turned PAST
    // its target: both score ~180. So also report the closest it ever came, and how far it
    // actually rotated (unwrapped, so a bird that carves 250 deg reads as 250, not as 110 back).
    const errs = t.onA.map(v => Math.abs(wrap(cmdAz - azOf(v))));
    const best = Math.min(...errs);
    let turned = 0, prev = azOf(t.preA[t.preA.length - 1]);
    for (const v of t.onA) { const a = azOf(v); turned += Math.abs(wrap(a - prev)); prev = a; }
    // ...and the SAME number for the control bird. Rotation without this comparison says
    // nothing: birds in a churning flock rotate a great deal on their own, so "the initiator
    // turned 300 deg" is only overshoot if an undistracted bird did not.
    let cTurned = 0, cPrev = t.preB.length ? azOf(t.preB[t.preB.length - 1]) : 0;
    for (const v of t.onB) { const a = azOf(v); cTurned += Math.abs(wrap(a - cPrev)); cPrev = a; }
    console.log(`  ${String(t.id).padStart(5)} | ${mean(pp).toFixed(1).padStart(5)} ${mean(op).toFixed(1).padStart(7)} ${Math.max(...op).toFixed(1).padStart(7)}     | ${mean(cpp).toFixed(1).padStart(5)} ${mean(cop).toFixed(1).padStart(7)} ${Math.max(...cop).toFixed(1).padStart(7)}      | ${y0.toFixed(0).padStart(5)} -> ${y1.toFixed(0).padStart(4)} ${best.toFixed(0).padStart(6)} ${turned.toFixed(0).padStart(7)}`);
    A.preM.push(mean(pp)); A.onM.push(mean(op)); A.onP.push(Math.max(...op));
    A.cPreM.push(mean(cpp)); A.cOnM.push(mean(cop)); A.cOnP.push(Math.max(...cop));
    A.y0.push(y0); A.y1.push(y1); A.best.push(best); A.turned.push(turned); A.cTurned.push(cTurned); A.cmdP.push(Math.abs(pitchOf(t.dir)));
  }
  console.log(`\n  means over ${A.onM.length} kicks`);
  console.log(`    initiator |pitch|:  ${mean(A.preM).toFixed(1)} before -> ${mean(A.onM).toFixed(1)} during   (peak ${mean(A.onP).toFixed(1)})`);
  console.log(`    control   |pitch|:  ${mean(A.cPreM).toFixed(1)} before -> ${mean(A.cOnM).toFixed(1)} during   (peak ${mean(A.cOnP).toFixed(1)})`);
  console.log(`    commanded |pitch|:  ${mean(A.cmdP).toFixed(1)}`);
  console.log(`    yaw error:          ${mean(A.y0).toFixed(1)} -> ${mean(A.y1).toFixed(1)}   (closed ${(100 * (mean(A.y0) - mean(A.y1)) / mean(A.y0)).toFixed(0)}% of the ask)`);
  console.log(`    closest approach:   ${mean(A.best).toFixed(1)}   (it got this near the commanded heading at some point)`);
  console.log(`    heading rotated:    ${mean(A.turned).toFixed(1)}   vs control ${mean(A.cTurned).toFixed(1)}   (unwrapped. Only the GAP is overshoot; the control shows what a bird rotates anyway)`);
  await close();
}
