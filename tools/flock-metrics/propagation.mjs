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
const KICK = args.kick !== undefined ? +args.kick : 0;      // initiators kicked, one at a time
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
    bank: new Float32Array(frames * n),     // per-step |bank|, rad - how hard each bird is turning
    bankS: new Float32Array(frames * n),    // ...and signed, because "different from the others" needs a side
    pos0: new Float32Array(n * 3),
    haveP0: new Uint8Array(n),
    prevYaw: new Float32Array(n),
    havePrev: new Uint8Array(n),
    bankMean: new Float32Array(frames),
    kicked: [], kickFrames: [], kickIds: [],
    // Do birds near the initiator FOLLOW it? Turn-rate correlation cannot see attraction (a
    // bird on its left turns right, one on its right turns left, and they cancel), so this
    // measures the two signatures directly: relative radial velocity toward it (negative =
    // closing) and heading agreement, by ring of distance and by time since the kick.
    follow: [],            // per kick: rings[3] x tbins[3] of {n, radial, cos}
    followRings: [30, 60, 120],
    followTBins: [9, 18, 30, 60],   // frames since the kick: 0-0.15 s, 0.15-0.3 s, 0.3-0.5 s, 0.5-1 s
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
      const bank = Math.abs(w % 5.0);          // banking residue: |w| mod 5 (see the packing note)
      rec.bank[base + k] = bank;
      rec.bankS[base + k] = (w < 0 ? -bank : bank);
      bankSum += bank; bankN++;
    }
    rec.bankMean[f] = bankN ? bankSum / bankN : 0;

    // Follow signatures for the kick in flight, if any.
    if (rec.kicked.length) {
      const ki = rec.kicked.length - 1, kid = rec.kicked[ki], since = f - rec.kickFrames[ki];
      let tb = -1; for (let b = 0; b < rec.followTBins.length; b++) { if (since < rec.followTBins[b]) { tb = b; break; } }
      if (kid >= 0 && tb >= 0) {
        let ip = null, iv = null;
        for (let i = 0, m = W * rows; i < m; i++) {
          if (Math.abs(bufP[i * 4 + 3] - kid) < 0.5) { ip = [bufP[i*4], bufP[i*4+1], bufP[i*4+2]]; iv = [bufV[i*4], bufV[i*4+1], bufV[i*4+2]]; break; }
        }
        if (ip) {
          const ivl = Math.hypot(...iv) || 1e-9;
          const acc = rec.follow[ki];
          for (let i = 0, m = W * rows; i < m; i++) {
            const id = bufP[i * 4 + 3];
            if (!(id >= 0 && id < shown) || Math.abs(id - kid) < 0.5) continue;
            const dx = bufP[i*4] - ip[0], dy = bufP[i*4+1] - ip[1], dz = bufP[i*4+2] - ip[2];
            const d = Math.hypot(dx, dy, dz);
            if (d >= rec.followRings[2] || d < 1e-6) continue;
            const ring = d < rec.followRings[0] ? 0 : d < rec.followRings[1] ? 1 : 2;
            const vx = bufV[i*4], vy = bufV[i*4+1], vz = bufV[i*4+2];
            const vl = Math.hypot(vx, vy, vz) || 1e-9;
            const radial = ((vx - iv[0]) * dx + (vy - iv[1]) * dy + (vz - iv[2]) * dz) / d;   // units/step, + = receding
            const cos = (vx * iv[0] + vy * iv[1] + vz * iv[2]) / (vl * ivl);
            const cell = acc[ring][tb];
            cell.n++; cell.radial += radial; cell.cos += cos;
          }
        }
      }
    }

    // Fire the next kick, and freeze the geometry it will be measured against: the birds have
    // moved since the window opened, so a later kick needs its own distance map.
    if (rec.kickEvery > 0 && f % rec.kickEvery === 0 && rec.kicked.length < rec.kickIds.length) {
      const snap = new Float32Array(n * 3);
      for (let i = 0, m2 = W * rows; i < m2; i++) {
        const id2 = bufP[i * 4 + 3];
        if (!(id2 >= 0 && id2 < shown)) continue;
        const k2 = slot[id2 | 0];
        if (k2 < 0) continue;
        snap[k2 * 3] = bufP[i * 4]; snap[k2 * 3 + 1] = bufP[i * 4 + 1]; snap[k2 * 3 + 2] = bufP[i * 4 + 2];
      }
      const got = D.distract(kickSecs * 1000, rec.kickIds[rec.kicked.length]);
      rec.kicked.push(got);
      rec.follow.push([0, 1, 2].map(() => rec.followTBins.map(() => ({ n: 0, radial: 0, cos: 0 }))));
      rec.kickFrames.push(f);
      rec.kickPos.push(Array.from(snap));
    }
    rec.f++;
    if (rec.f >= frames) { rec.done = true; return; }
    requestAnimationFrame(step);
  }

  // Kicks run one at a time, spaced through the window, and each is analysed against its own
  // slice. One kick per run was far too noisy to compare settings with - whether the initiator
  // happened to be in a turning part of the flock swamped the effect being measured.
  rec.hasKickHook = typeof D.distract === 'function';
  rec.kickEvery = kick > 0 ? Math.floor(frames / kick) : 0;
  rec.kickPos = [];      // every tracked bird's position at each kick, for the distance shells
  if (kick > 0 && rec.hasKickHook) {
    // A bird that is actually tracked, so its own series is recorded; spread the picks so
    // successive kicks land in different parts of the flock.
    rec.kickIds = Array.from({ length: kick }, (_, i) => ids[Math.floor((i + 0.5) / kick * ids.length)]);
  }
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
  bank: Array.from(window.__turnRec.bank),
  bankS: Array.from(window.__turnRec.bankS),
  pos0: Array.from(window.__turnRec.pos0),
  bankMean: Array.from(window.__turnRec.bankMean),
  kicked: window.__turnRec.kicked,
  kickFrames: window.__turnRec.kickFrames,
  kickPos: window.__turnRec.kickPos,
  follow: window.__turnRec.follow,
  followRings: window.__turnRec.followRings,
  kickEvery: window.__turnRec.kickEvery,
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

// Each kick is analysed against its own slice of the window and its own geometry, then the
// shells are averaged over kicks. Spread across the window like this, the initiator's luck -
// whether it happened to sit in a turning part of the flock - averages out instead of being
// the result.
const idIndex = new Map(rec.ids.map((id, k) => [id, k]));
const kicks = (rec.kicked || []).map((id, i) => ({ k: idIndex.has(id) ? idIndex.get(id) : -1, frame: rec.kickFrames[i], pos: rec.kickPos[i] }))
                                .filter(e => e.k >= 0);
const perKick = [];
for (let i = 0; i < kicks.length; i++) {
  const from = kicks[i].frame, to = i + 1 < kicks.length ? kicks[i + 1].frame : rec.frames;
  if (to - from < 30) continue;
  const slice = series.map(a => a.slice(from, to));
  const sf = subtractCommonMode(slice);
  const kpos = [];
  for (let k = 0; k < rec.n; k++) kpos.push([kicks[i].pos[k * 3], kicks[i].pos[k * 3 + 1], kicks[i].pos[k * 3 + 2]]);
  perKick.push(sourceResponse(sf, kpos, [kicks[i].k], { maxLag: Math.min(60, to - from - 10) }));
}
// Average the shells across kicks; a shell only counts where that kick had birds in it.
const kickRows = [];
if (perKick.length) {
  const shells = perKick[0].map(r => [r.from, r.to]);
  for (const [from, to] of shells) {
    const rowsHere = perKick.map(rs => rs.find(r => r.from === from && r.to === to)).filter(Boolean);
    if (!rowsHere.length) continue;
    const w = rowsHere.reduce((a, r) => a + r.birds, 0);
    kickRows.push({ from, to, birds: Math.round(w / rowsHere.length), kicks: rowsHere.length,
      peakCorr: rowsHere.reduce((a, r) => a + r.peakCorr * r.birds, 0) / Math.max(1, w),
      lagFrames: rowsHere.map(r => r.lagFrames).sort((a, b) => a - b)[rowsHere.length >> 1] });
  }
}
const initiators = kicks.map(e => e.k);
const turnMean = meanTurnRate(series);
// Did the kick actually move the bird it landed on? Without this the whole response table is
// unreadable: a flat response means nothing if the initiator never deviated either.
const cumTurnDeg = (a) => { let acc = 0; for (let i = 0; i < a.length; i++) acc += a[i]; return Math.abs(acc) * 180 / Math.PI; };
// Measured over the same slice as the initiator, or the comparison flatters whichever window
// is longer: a bird's cumulative turn grows with the time you watch it.
const kickSlices = kicks.map((e, i) => [e.frame, i + 1 < kicks.length ? kicks[i + 1].frame : rec.frames]);
const initiatorTurn = kicks.map((e, i) => cumTurnDeg(fluct[e.k].slice(kickSlices[i][0], kickSlices[i][1])));
const sliceTurns = (from, to) => fluct.map(a => cumTurnDeg(a.slice(from, to))).sort((a, b) => a - b);
const refSlice = kickSlices.length ? kickSlices[0] : [0, rec.frames];
const flockTurns = sliceTurns(refSlice[0], refSlice[1]);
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
  console.log(`  response to ${initiators.length} initiator(s), one at a time, shells averaged:`);
  console.log('    distance  ' + kickRows.map(r => `${r.from}-${r.to === Infinity ? 'inf' : r.to}`.padStart(9)).join(''));
  console.log('    birds     ' + kickRows.map(r => String(r.birds).padStart(9)).join(''));
  console.log('    corr      ' + kickRows.map(r => r.peakCorr.toFixed(2).padStart(9)).join(''));
  console.log('    lag ms    ' + kickRows.map(r => (r.lagFrames * FRAME_MS).toFixed(0).padStart(9)).join(''));
  console.log(`    initiator turned ${initiatorTurn.map(v => v.toFixed(0)).join('/')} deg in its own slice, against a flock median of ${flockMedianTurn.toFixed(0)} and p90 of ${flockP90Turn.toFixed(0)} over one such slice`);
  const sp = frontSpeed(kickRows);
  console.log(`    front speed ${isFinite(sp.unitsPerSec) ? sp.unitsPerSec.toFixed(1) + ' units/s (r2=' + sp.r2.toFixed(2) + ')' : 'no front: too few shells responded'}`);
}
console.log(`  reversals   ${(rev * 100).toFixed(1)}% of consecutive samples`);
console.log(`  turn rate   ${result.meanTurnRateDegPerSec.toFixed(1)} deg/s mean |yaw rate|`);
console.log(`  bank        ${result.meanBankDeg.toFixed(1)} deg mean |bank|`);
// Is an initiator CONSPICUOUS? Only if it banks harder than the birds around it - that is the
// signal any "pay attention to manoeuvring neighbours" rule would have to key off.
if (kicks.length) {
  const DEG = 180 / Math.PI;
  const bankOf = (k, from, to) => { let s2 = 0; for (let f = from; f < to; f++) s2 += rec.bank[f * rec.n + k]; return s2 / Math.max(1, to - from) * DEG; };
  const initBanks = kicks.map((e, i) => bankOf(e.k, kickSlices[i][0], kickSlices[i][1]));
  const [f0, t0] = refSlice;
  const flockBanks = [];
  for (let k = 0; k < rec.n; k++) flockBanks.push(bankOf(k, f0, t0));
  flockBanks.sort((a, b) => a - b);
  const q = (p) => flockBanks[Math.min(flockBanks.length - 1, Math.floor(flockBanks.length * p))];
  console.log(`  initiator |bank| ${initBanks.map(v => v.toFixed(0)).join('/')} deg, flock p50=${q(0.5).toFixed(0)} p90=${q(0.9).toFixed(0)} p99=${q(0.99).toFixed(0)}`);
}
// Is an initiator ODD? A level detector asks "is it banking hard"; a contrast detector asks
// "is it doing something its own neighbours are not". The second is the one that can work in a
// flock where everybody banks hard, so measure it before building anything on it: each bird's
// mean |signed bank - mean signed bank of its 7 nearest| over the slice, initiator against the
// flock's own distribution of the same number.
if (kicks.length) {
  const DEG = 180 / Math.PI;
  const K7 = 7;
  const oddOf = (kickIdx) => {
    const P = kicks[kickIdx].pos, [from, to] = kickSlices[kickIdx];
    // 7 nearest by position at the kick, over every tracked bird.
    const nbr = new Int32Array(rec.n * K7).fill(-1);
    for (let i = 0; i < rec.n; i++) {
      const bd = new Float64Array(K7).fill(Infinity), bi = new Int32Array(K7).fill(-1);
      const xi = P[i * 3], yi = P[i * 3 + 1], zi = P[i * 3 + 2];
      for (let j = 0; j < rec.n; j++) {
        if (j === i) continue;
        const dx = P[j * 3] - xi, dy = P[j * 3 + 1] - yi, dz = P[j * 3 + 2] - zi;
        const d = dx * dx + dy * dy + dz * dz;
        if (d >= bd[K7 - 1]) continue;
        let m = K7 - 1;
        while (m > 0 && bd[m - 1] > d) { bd[m] = bd[m - 1]; bi[m] = bi[m - 1]; m--; }
        bd[m] = d; bi[m] = j;
      }
      for (let m = 0; m < K7; m++) nbr[i * K7 + m] = bi[m];
    }
    const dev = new Float64Array(rec.n);
    for (let i = 0; i < rec.n; i++) {
      let acc = 0, cnt = 0;
      for (let f = from; f < to; f++) {
        const base = f * rec.n;
        let sum = 0, m2 = 0;
        for (let m = 0; m < K7; m++) { const j = nbr[i * K7 + m]; if (j < 0) continue; sum += rec.bankS[base + j]; m2++; }
        if (!m2) continue;
        acc += Math.abs(rec.bankS[base + i] - sum / m2); cnt++;
      }
      dev[i] = cnt ? acc / cnt * DEG : 0;
    }
    return dev;
  };
  const initDev = [], initPct = [];
  let pooled = [];
  for (let i = 0; i < kicks.length; i++) {
    const dev = oddOf(i);
    const mine = dev[kicks[i].k];
    initDev.push(mine);
    const sorted = [...dev].sort((a, b) => a - b);
    initPct.push(100 * sorted.filter(v => v < mine).length / sorted.length);
    if (i === 0) pooled = sorted;
  }
  const q = (p2) => pooled[Math.min(pooled.length - 1, Math.floor(pooled.length * p2))];
  console.log(`  initiator oddity  ${initDev.map(v => v.toFixed(0)).join('/')} deg from its neighbours' consensus`);
  console.log(`                    percentile in its own flock: ${initPct.map(v => v.toFixed(0)).join('/')}`);
  console.log(`                    flock oddity p50=${q(0.5).toFixed(0)} p90=${q(0.9).toFixed(0)} p99=${q(0.99).toFixed(0)} deg`);
}
// Do the birds around an initiator follow it? Pooled over kicks. Radial velocity is relative
// to the initiator, in units/s: negative means closing on it. cos is heading agreement.
if (rec.follow && rec.follow.length) {
  const R = rec.followRings, T = ['0-.15s', '.15-.3s', '.3-.5s', '.5-1s'], NT = T.length;
  const pooled = [0, 1, 2].map(() => T.map(() => ({ n: 0, radial: 0, cos: 0 })));
  for (const k of rec.follow) for (let r = 0; r < 3; r++) for (let t = 0; t < NT; t++) { pooled[r][t].n += k[r][t].n; pooled[r][t].radial += k[r][t].radial; pooled[r][t].cos += k[r][t].cos; }
  console.log(`  following the initiator (${rec.follow.length} kicks pooled): ring / time since kick`);
  console.log('    ring'.padEnd(14) + T.map(t => (t + ' n').padStart(11) + 'radial'.padStart(8) + 'cos'.padStart(7)).join(''));
  for (let r = 0; r < 3; r++) {
    const name = `${r === 0 ? 0 : R[r - 1]}-${R[r]}`;
    console.log('    ' + name.padEnd(10) + T.map((_, t) => { const c = pooled[r][t]; const n = Math.max(1, c.n);
      return String(Math.round(c.n / Math.max(1, rec.follow.length))).padStart(11) + (c.radial / n * 60).toFixed(2).padStart(8) + (c.cos / n).toFixed(2).padStart(7); }).join(''));
  }
  result.follow = pooled.map((ring, r) => ring.map((c, t) => ({ ring: r, tbin: t, n: c.n, radialPerSec: c.n ? c.radial / c.n * 60 : null, cos: c.n ? c.cos / c.n : null })));
}
if (KICK > 0 && !rec.hasKickHook) console.log('  (no starlingsDebug.distract hook in this page: spontaneous propagation only)');
