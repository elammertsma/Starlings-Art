// Does a turn TRAVEL through the flock, or does every bird turn at once?
//
// run.mjs measures the flock's shape; this measures its dynamics. It records every bird's
// turn rate for a window of physics steps, then reports peak cross-correlation lag against
// pair separation (rising = a travelling front, flat = simultaneous response), the
// turn-direction reversal share (the jitter metric), and mean bank.
//
// Usage: node propagation.mjs [--variant baseline] [--birds 1200] [--settle 25]
//        [--frames 240] [--track 300] [--seed 1] [--kick N] [--kickSecs 2] [--out DIR]
// Env: as boot.mjs (STARLINGS_HTML, PLAYWRIGHT_CHROMIUM, ...).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bootPage, parseArgs } from './boot.mjs';
import { lagBySeparation, reversalShare, meanTurnRate, subtractCommonMode, sourceResponse, frontSpeed } from './turnlag.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const args = parseArgs(process.argv.slice(2));
const variantName = args.variant || 'baseline';
const BIRDS = +(args.birds || 1200);
const SETTLE = +(args.settle || 25);
const FRAMES = +(args.frames || 240);     // physics steps recorded (240 = 4 s at 60 Hz)
const TRACK = +(args.track || 300);       // birds followed through the window
const SEED = +(args.seed || 1);
const KICK = args.kick !== undefined ? +args.kick : 0;      // birds to distract at the start
const KICK_SECS = +(args.kickSecs || 2);
const OUT = args.out || path.join(__dirname, 'results', `prop_${variantName}`);
// Width under 768 so the page picks a 60 Hz physics step: one physics step per virtual frame,
// which is what makes "lag in frames" mean 16.7 ms (see PHYSICS_STEP in the page).
const WIDTH = +(args.width || 640), HEIGHT = +(args.height || 400);

fs.mkdirSync(OUT, { recursive: true });

const { page, rampEnd, waitSim, close } = await bootPage({
  variantName, birds: BIRDS, quality: args.quality || 'low', width: WIDTH, height: HEIGHT,
  renderEvery: +(args.renderEvery || 30), seed: SEED });
await waitSim(rampEnd + SETTLE, 'settling');

const stepMs = await page.evaluate(() => window.starlingsDebug.physicsStepMs);
if (Math.abs(stepMs - 1000 / 60) > 0.01) {
  console.log(`  note: physics step is ${stepMs.toFixed(2)} ms, so one recorded frame is ${(1000 / 60 / stepMs).toFixed(1)} physics steps`);
}

// ---- record a window of per-bird turn rates, in the page ----
// Reading the state textures back per step is the only way to see a bird's heading history;
// doing it in the page keeps 4 MB/step of texture off the wire, and only the compact
// per-bird series is transferred at the end.
await page.evaluate(({ frames, track, kick, kickSecs }) => {
  const D = window.starlingsDebug, W = 512;
  const shown = Math.floor(D.shownBirds);
  const nTrack = Math.max(2, Math.min(track, shown));
  const stride = Math.max(1, Math.floor(shown / nTrack));
  const ids = [];
  for (let i = 0; i < shown && ids.length < nTrack; i += stride) ids.push(i);
  const slot = new Int32Array(shown + 2).fill(-1);
  ids.forEach((id, k) => { slot[id] = k; });

  const n = ids.length;
  const rec = {
    ids, n, frames, f: 0, done: false,
    yaw: new Float32Array(frames * n),      // per-step signed yaw change, rad
    pos0: new Float32Array(n * 3),
    haveP0: new Uint8Array(n),
    prevYaw: new Float32Array(n),
    havePrev: new Uint8Array(n),
    bankMean: new Float32Array(frames),
    kicked: [],
  };
  window.__turnRec = rec;

  const bufP = new Float32Array(W * W * 4), bufV = new Float32Array(W * W * 4);
  // How much of the texture actually holds live birds; scanned once, with margin, so the
  // per-step readback does not pay for 512 rows of dead texels.
  let rows = W;
  const r = D.renderer, gc = D.gpuCompute;
  const readRows = (rt, buf, nRows) => r.readRenderTargetPixels(rt, 0, 0, W, nRows, buf);
  readRows(gc.getCurrentRenderTarget(D.positionVariable), bufP, W);
  let maxTexel = 0;
  for (let i = 0; i < W * W; i++) { const id = bufP[i * 4 + 3]; if (id < shown && i > maxTexel) maxTexel = i; }
  rows = Math.min(W, Math.ceil((maxTexel + 1) / W) + 2);

  const TWO_PI = Math.PI * 2;
  function step() {
    if (rec.done) return;
    const rtP = gc.getCurrentRenderTarget(D.positionVariable);
    const rtV = gc.getCurrentRenderTarget(D.velocityVariable);
    readRows(rtP, bufP, rows);
    readRows(rtV, bufV, rows);
    const f = rec.f;
    let bankSum = 0, bankN = 0;
    const base = f * n;
    for (let i = 0, m = W * rows; i < m; i++) {
      const id = bufP[i * 4 + 3];
      if (!(id >= 0 && id < shown)) continue;
      const k = slot[id | 0];
      if (k < 0) continue;
      const vx = bufV[i * 4], vy = bufV[i * 4 + 1], vz = bufV[i * 4 + 2];
      const sp = Math.hypot(vx, vy, vz);
      if (sp < 1e-6) continue;
      // Yaw is the turn a viewer reads as "the flock changed direction"; the vertical
      // component is dominated by the bowl and the undulation, not by steering.
      const yaw = Math.atan2(vz, vx);
      if (rec.havePrev[k]) {
        let d = yaw - rec.prevYaw[k];
        while (d > Math.PI) d -= TWO_PI;
        while (d < -Math.PI) d += TWO_PI;
        rec.yaw[base + k] = d;
      }
      rec.prevYaw[k] = yaw; rec.havePrev[k] = 1;
      if (!rec.haveP0[k]) {
        rec.pos0[k * 3] = bufP[i * 4]; rec.pos0[k * 3 + 1] = bufP[i * 4 + 1]; rec.pos0[k * 3 + 2] = bufP[i * 4 + 2];
        rec.haveP0[k] = 1;
      }
      const w = bufV[i * 4 + 3];
      bankSum += Math.abs(w % 5.0); bankN++;   // banking residue: |w| mod 5 (see the packing note)
    }
    rec.bankMean[f] = bankN ? bankSum / bankN : 0;
    rec.f++;
    if (rec.f >= frames) { rec.done = true; return; }
    requestAnimationFrame(step);
  }

  // Kick a bird that is actually being tracked, so its response shows up in the recorded
  // series; a random one would usually fall outside the tracked subset. Spread the picks
  // across the tracked ids so several initiators do not land on the same neighbourhood.
  if (kick > 0 && typeof D.distract === 'function') {
    for (let i = 0; i < kick; i++) {
      const id = ids[Math.floor((i + 0.5) / kick * ids.length)];
      const got = D.distract(kickSecs * 1000, id);
      if (got >= 0) rec.kicked.push(got);
    }
  }
  rec.hasKickHook = typeof D.distract === 'function';
  requestAnimationFrame(step);
}, { frames: FRAMES, track: TRACK, kick: KICK, kickSecs: KICK_SECS });

// wait for the recorder to fill its window
for (let waited = 0; ; waited++) {
  const st = await page.evaluate(() => ({ f: window.__turnRec.f, done: window.__turnRec.done }));
  if (st.done) break;
  if (waited > 1200) throw new Error(`recorder stalled at frame ${st.f}/${FRAMES}`);
  if (waited % 25 === 24) console.log(`  [${variantName}] recording ${st.f}/${FRAMES} frames`);
  await new Promise(r => setTimeout(r, 500));
}

const rec = await page.evaluate(() => ({
  ids: Array.from(window.__turnRec.ids),
  n: window.__turnRec.n,
  frames: window.__turnRec.frames,
  yaw: Array.from(window.__turnRec.yaw),
  pos0: Array.from(window.__turnRec.pos0),
  bankMean: Array.from(window.__turnRec.bankMean),
  kicked: window.__turnRec.kicked,
  hasKickHook: !!window.__turnRec.hasKickHook,
}));
await close();

// ---- analyse ----
const series = [], pos = [];
for (let k = 0; k < rec.n; k++) {
  const a = new Float32Array(rec.frames);
  for (let f = 0; f < rec.frames; f++) a[f] = rec.yaw[f * rec.n + k];
  series.push(a);
  pos.push([rec.pos0[k * 3], rec.pos0[k * 3 + 1], rec.pos0[k * 3 + 2]]);
}
// Correlate FLUCTUATIONS: the flock's shared turn would otherwise correlate every pair at
// lag 0 and swamp the bird-to-bird signal this is looking for.
const fluct = subtractCommonMode(series);
const rows = lagBySeparation(fluct, pos, { seed: SEED });
// Index of each kicked bird within the tracked set (the page returns spawn ids).
const idIndex = new Map(rec.ids.map((id, k) => [id, k]));
const initiators = (rec.kicked || []).map(id => idIndex.has(id) ? idIndex.get(id) : -1).filter(k => k >= 0);
const kickRows = initiators.length ? sourceResponse(fluct, pos, initiators) : [];
const turnMean = meanTurnRate(series);
// Did the kick actually move the bird it landed on? Without this the whole response table is
// unreadable: a flat response means nothing if the initiator never deviated either.
const cumTurnDeg = (a) => { let acc = 0; for (let i = 0; i < a.length; i++) acc += a[i]; return Math.abs(acc) * 180 / Math.PI; };
const initiatorTurn = initiators.map(k => cumTurnDeg(fluct[k]));
const flockTurns = fluct.map(cumTurnDeg).sort((a, b) => a - b);
const flockMedianTurn = flockTurns[flockTurns.length >> 1];
const flockP90Turn = flockTurns[Math.floor(flockTurns.length * 0.9)];
// Deadband at a tenth of the mean turn rate: below that a "reversal" is float noise, not a
// change of mind.
const rev = reversalShare(series, turnMean * 0.1);
const bank = rec.bankMean.reduce((a, b) => a + b, 0) / Math.max(1, rec.bankMean.length);
const FRAME_MS = 1000 / 60;

const result = {
  variant: variantName, birds: BIRDS, seed: SEED, frames: rec.frames, tracked: rec.n,
  kickRequested: KICK, kickHook: rec.hasKickHook, kicked: rec.kicked,
  coherenceBySeparation: rows.map(({ curve, ...r }) => r),
  sourceResponse: kickRows.map(({ curve, ...r }) => r), initiatorsTracked: initiators.length,
  frontSpeed: kickRows.length ? frontSpeed(kickRows) : null,
  initiatorTurnDeg: initiatorTurn, flockMedianTurnDeg: flockMedianTurn, flockP90TurnDeg: flockP90Turn,
  reversalShare: rev, meanTurnRateDegPerSec: turnMean * 180 / Math.PI * 60,
  meanBankDeg: bank * 180 / Math.PI,
};
fs.writeFileSync(path.join(OUT, 'propagation.json'), JSON.stringify(result, null, 1));

console.log(`\nPROPAGATION ${variantName} (${BIRDS} birds, ${rec.n} tracked, ${rec.frames} frames)`);
// How strongly birds at distance r turn TOGETHER. Not a propagation speed - see the note in
// turnlag.mjs - but it is the coherence a travelling turn needs in order to exist at all.
console.log('  turn coherence of the fluctuations, by pair separation:');
console.log('    separation' + rows.map(r => `${r.from}-${r.to === Infinity ? 'inf' : r.to}`.padStart(9)).join(''));
console.log('    corr      ' + rows.map(r => r.corrAtZero.toFixed(2).padStart(9)).join(''));
if (kickRows.length) {
  console.log(`  response to ${initiators.length} initiator(s), by distance from them:`);
  console.log('    distance  ' + kickRows.map(r => `${r.from}-${r.to === Infinity ? 'inf' : r.to}`.padStart(9)).join(''));
  console.log('    birds     ' + kickRows.map(r => String(r.birds).padStart(9)).join(''));
  console.log('    corr      ' + kickRows.map(r => r.peakCorr.toFixed(2).padStart(9)).join(''));
  console.log('    lag ms    ' + kickRows.map(r => (r.lagFrames * FRAME_MS).toFixed(0).padStart(9)).join(''));
  console.log(`    initiator turned ${initiatorTurn.map(v => v.toFixed(0)).join('/')} deg over the window, against a flock median of ${flockMedianTurn.toFixed(0)} and p90 of ${flockP90Turn.toFixed(0)}`);
  const sp = frontSpeed(kickRows);
  console.log(`    front speed ${isFinite(sp.unitsPerSec) ? sp.unitsPerSec.toFixed(1) + ' units/s (r2=' + sp.r2.toFixed(2) + ')' : 'no front: too few shells responded'}`);
}
console.log(`  reversals   ${(rev * 100).toFixed(1)}% of consecutive samples`);
console.log(`  turn rate   ${result.meanTurnRateDegPerSec.toFixed(1)} deg/s mean |yaw rate|`);
console.log(`  bank        ${result.meanBankDeg.toFixed(1)} deg mean |bank|`);
if (KICK > 0 && !rec.hasKickHook) console.log('  (no starlingsDebug.distract hook in this page: spontaneous propagation only)');
