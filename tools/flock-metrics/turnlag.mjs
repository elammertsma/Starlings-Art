// Analysis for "how does a turn travel through the flock?" - pure functions over a recorded
// window of per-bird turn rates, so they can be tested without a browser (see selftest below).
//
// The question these answer is the one the behavioural-inertia comment in starlings_gpu.html
// poses: does a manoeuvre PROPAGATE as a front, or does every bird respond at once? A front
// shows peak cross-correlation lag RISING with pair separation; simultaneous response shows a
// flat lag near zero, whatever the flock is doing otherwise.

// The flock's OWN turn is a common mode: when the bowl or an attractor turns everyone at once,
// every bird's series carries it and any two birds correlate at lag 0 for reasons that have
// nothing to do with information travelling between them. Subtracting the per-frame flock mean
// leaves the FLUCTUATION - the part a bird contributes itself - which is what the propagation
// literature correlates (Cavagna et al.) and what the original inertia measurement used.
export function subtractCommonMode(series) {
  const n = series.length, frames = series[0].length;
  const mean = new Float64Array(frames);
  for (const a of series) for (let f = 0; f < frames; f++) mean[f] += a[f];
  for (let f = 0; f < frames; f++) mean[f] /= n;
  return series.map(a => { const o = new Float32Array(frames); for (let f = 0; f < frames; f++) o[f] = a[f] - mean[f]; return o; });
}

// Normalised cross-correlation of two zero-meaned series at a given lag (b lags a by `lag`).
function corrAtLag(a, b, lag, aMean, bMean, aVar, bVar) {
  const n = a.length - lag;
  if (n < 8) return 0;
  let s = 0;
  for (let i = 0; i < n; i++) s += (a[i] - aMean) * (b[i + lag] - bMean);
  const denom = Math.sqrt(aVar * bVar) * n;
  return denom > 1e-12 ? s / denom : 0;
}

function meanVar(series) {
  let m = 0;
  for (let i = 0; i < series.length; i++) m += series[i];
  m /= series.length;
  let v = 0;
  for (let i = 0; i < series.length; i++) { const d = series[i] - m; v += d * d; }
  return [m, v / series.length];
}

// series: array of Float32Array, one per bird, each `frames` long (per-step turn rate).
// pos: [x,y,z] per bird, taken at the START of the window - the pair separation the lag is
// binned against.
// Returns one row per separation bin: the median peak lag in frames and the median peak
// correlation, plus how many pairs went into it.
// The estimator, and why it is built this way. For ONE pair the correlation curve is noisy,
// so its argmax is close to uniform on [0, maxLag] - take a median of those and a flock with no
// propagation at all reports a confident-looking lag of maxLag/2. So the curve is averaged over
// every ordered pair in a separation bin FIRST, and the peak is read off that mean curve. Both
// orderings of each pair contribute, which makes the mean curve symmetric in lag: a flock that
// responds simultaneously peaks at lag 0, while a travelling front peaks at the time the front
// needs to cross that separation (each ordering contributing one of the +/- peaks). No
// max-over-directions, so nothing pushes the peak away from zero.
export function lagBySeparation(series, pos, { bins = [0, 12, 20, 30, 45, 70, 110, 1e9],
                                               maxLag = 24, maxPairsPerBin = 4000, seed = 1,
                                               minPeak = 0.05 } = {}) {
  const n = series.length;
  const stats = series.map(s => meanVar(s));
  // Birds that never turn carry no signal and would only add noise to the mean curve.
  const live = [];
  for (let i = 0; i < n; i++) if (stats[i][1] > 1e-10) live.push(i);

  const nb = bins.length - 1;
  const curves = Array.from({ length: nb }, () => new Float64Array(maxLag + 1));
  const counted = new Array(nb).fill(0);
  // Deterministic pair sampling: all pairs is O(n^2) and the mean curve converges long before.
  let s = seed >>> 0 || 1;
  const rnd = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  const attempts = maxPairsPerBin * nb * 60;
  for (let attempt = 0; attempt < attempts && live.length > 1; attempt++) {
    if (counted.every((c, k) => c >= maxPairsPerBin)) break;
    const i = live[(rnd() * live.length) | 0], j = live[(rnd() * live.length) | 0];
    if (i === j) continue;
    const dx = pos[i][0] - pos[j][0], dy = pos[i][1] - pos[j][1], dz = pos[i][2] - pos[j][2];
    const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
    let b = -1;
    for (let k = 0; k < nb; k++) if (d >= bins[k] && d < bins[k + 1]) { b = k; break; }
    if (b < 0 || counted[b] >= maxPairsPerBin) continue;
    counted[b]++;
    // Both orderings, as separate contributions - see the note above.
    for (let L = 0; L <= maxLag; L++) {
      curves[b][L] += corrAtLag(series[i], series[j], L, stats[i][0], stats[j][0], stats[i][1], stats[j][1])
                    + corrAtLag(series[j], series[i], L, stats[j][0], stats[i][0], stats[j][1], stats[i][1]);
    }
  }

  const out = [];
  for (let k = 0; k < nb; k++) {
    if (!counted[k]) continue;
    const curve = Array.from(curves[k], v => v / (2 * counted[k]));
    let peak = -2, peakLag = 0;
    for (let L = 0; L <= maxLag; L++) if (curve[L] > peak) { peak = curve[L]; peakLag = L; }
    out.push({
      from: bins[k], to: bins[k + 1] === 1e9 ? Infinity : bins[k + 1],
      pairs: counted[k],
      lagFrames: peak >= minPeak ? peakLag : NaN,   // below minPeak the curve is noise
      peakCorr: peak,
      corrAtZero: curve[0],
      curve,
    });
  }
  return out;
}

// A note on what the pair analysis above can and cannot tell you. Averaging both orderings
// makes the mean curve symmetric in lag, so for a symmetric signal it always peaks at zero:
// it measures how strongly neighbours at distance r turn TOGETHER (peakCorr / corrAtZero -
// the flock's coherence), not which of them went first. Direction needs a known source, and
// that is what kickResponse below uses. Do not read a propagation speed out of lagFrames.

// The directed measurement. One bird is made to turn; this asks how much of THAT turn shows up
// in the birds around it, and how long it takes to get there.
//
// The first version of this measured each shell's cumulative heading change against a threshold,
// which was useless: every bird in this flock turns about 70 deg/s on its own, so every shell out
// to 200+ units "responded" within 100 ms of anything. What separates a follower from a bird that
// happened to be turning is whether its turn matches the INITIATOR's, so the statistic is the
// cross-correlation with the initiator's own series, per distance shell: peak height is how much
// of the initiator's turn arrived, and the lag at which it peaks is how long it took.
export function sourceResponse(series, pos, initiators, { shells = [0, 15, 30, 50, 80, 120, 200, 1e9],
                                                          maxLag = 60 } = {}) {
  const n = series.length;
  const src = initiators.filter(i => i >= 0 && i < n);
  if (!src.length) return [];
  const stats = series.map(s => meanVar(s));
  const distToSource = (i) => {
    let best = Infinity, arg = src[0];
    for (const j of src) {
      const d = Math.hypot(pos[i][0] - pos[j][0], pos[i][1] - pos[j][1], pos[i][2] - pos[j][2]);
      if (d < best) { best = d; arg = j; }
    }
    return [best, arg];
  };
  const nb = shells.length - 1;
  const rows = [];
  for (let k = 0; k < nb; k++) {
    const curve = new Float64Array(maxLag + 1);
    let members = 0;
    for (let i = 0; i < n; i++) {
      if (src.includes(i) || stats[i][1] <= 1e-10) continue;
      const [d, j] = distToSource(i);
      if (!(d >= shells[k] && d < shells[k + 1])) continue;
      if (stats[j][1] <= 1e-10) continue;
      members++;
      // The initiator leads, so only non-negative lags are physical here.
      for (let L = 0; L <= maxLag; L++) {
        curve[L] += corrAtLag(series[j], series[i], L, stats[j][0], stats[i][0], stats[j][1], stats[i][1]);
      }
    }
    if (!members) continue;
    let peak = -2, peakLag = 0;
    for (let L = 0; L <= maxLag; L++) { curve[L] /= members; if (curve[L] > peak) { peak = curve[L]; peakLag = L; } }
    rows.push({ from: shells[k], to: shells[k + 1] === 1e9 ? Infinity : shells[k + 1],
                birds: members, peakCorr: peak, lagFrames: peakLag, curve: Array.from(curve) });
  }
  return rows;
}

// How fast the turn travelled, from the kickResponse rows: least-squares fit of onset time
// against distance, inverted. A real front gives a positive speed with a high r2; a response
// that reaches only the initiator's own neighbourhood gives too few points to fit, which is
// itself the answer.
// minCorr drops the shells the turn never reached: their peak lag is the argmax of noise and
// would drag the fit anywhere.
export function frontSpeed(rows, frameMs = 1000 / 60, minCorr = 0.15) {
  const pts = rows.filter(r => isFinite(r.to) && r.peakCorr >= minCorr)
                  .map(r => [(r.from + r.to) / 2, r.lagFrames * frameMs / 1000]);
  if (pts.length < 3) return { unitsPerSec: NaN, r2: NaN, points: pts.length };
  const n = pts.length;
  const mx = pts.reduce((a, p) => a + p[0], 0) / n, my = pts.reduce((a, p) => a + p[1], 0) / n;
  let sxy = 0, sxx = 0, syy = 0;
  for (const [x, y] of pts) { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2; }
  const secsPerUnit = sxx > 1e-9 ? sxy / sxx : NaN;
  return { unitsPerSec: secsPerUnit > 1e-9 ? 1 / secsPerUnit : NaN,
           r2: syy > 1e-9 ? (sxy * sxy) / (sxx * syy) : NaN, points: n };
}

// Share of consecutive samples in which a bird reverses its turn direction. The file's own
// jitter metric: real starling tracks are smooth equal-radius arcs, so a high share means the
// flock is chattering rather than flying. `deadband` ignores turns too small to be a manoeuvre.
export function reversalShare(series, deadband = 0) {
  let flips = 0, total = 0;
  for (const s of series) {
    for (let i = 1; i < s.length; i++) {
      const a = s[i - 1], b = s[i];
      if (Math.abs(a) <= deadband || Math.abs(b) <= deadband) continue;
      total++;
      if ((a > 0) !== (b > 0)) flips++;
    }
  }
  return total ? flips / total : NaN;
}

// Mean |turn rate| across the window, in the units the recorder used (rad/step).
export function meanTurnRate(series) {
  let s = 0, n = 0;
  for (const a of series) for (let i = 0; i < a.length; i++) { s += Math.abs(a[i]); n++; }
  return n ? s / n : NaN;
}

// --- self-test: node turnlag.mjs --selftest -------------------------------------------------
// A synthetic flock where a turn genuinely travels: bird i starts turning at frame i*k, so lag
// must rise with index (= with position). Confirms the estimator reports a front when there is
// one, and no front when every bird turns together.
if (process.argv[1] && process.argv[1].endsWith('turnlag.mjs') && process.argv.includes('--selftest')) {
  const FRAMES = 200, N = 60, SPACING = 5;
  const mk = (lagPerBird) => {
    const series = [], pos = [];
    let s = 12345;
    const rnd = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296 - 0.5; };
    for (let i = 0; i < N; i++) {
      const a = new Float32Array(FRAMES);
      const shift = Math.round(i * lagPerBird);
      for (let f = 0; f < FRAMES; f++) a[f] = Math.sin((f - shift) * 0.15) + 0.05 * rnd();
      series.push(a); pos.push([i * SPACING, 0, 0]);
    }
    return { series, pos };
  };
  for (const [label, lagPerBird] of [['travelling front', 0.5], ['simultaneous', 0.0]]) {
    const { series, pos } = mk(lagPerBird);
    const rows = lagBySeparation(series, pos, { maxLag: 30, maxPairsPerBin: 1500 });
    console.log(`${label} (coherence, lag must read 0 - see the note): ` +
      rows.map(r => `${r.from}:${r.lagFrames}@${r.peakCorr.toFixed(2)}`).join(' '));
  }
  // kickResponse: bird 0 turns, the turn reaches bird i after i*3 frames, decaying with distance.
  {
    const N2 = 80, series = [], pos = [];
    for (let i = 0; i < N2; i++) {
      const a = new Float32Array(FRAMES);
      const onset = i * 3, amp = Math.exp(-i / 25) * 0.02;   // the turn weakens as it travels
      for (let f = onset; f < FRAMES; f++) a[f] = amp * Math.sin((f - onset) * 0.09);
      series.push(a); pos.push([i * SPACING, 0, 0]);
    }
    const rows = sourceResponse(series, pos, [0]);
    const sp = frontSpeed(rows);
    console.log('source response: ' + rows.map(r => `${r.from}-${r.to === Infinity ? 'inf' : r.to}u lag=${r.lagFrames}@${r.peakCorr.toFixed(2)}`).join('  '));
    console.log(`  front speed ${sp.unitsPerSec.toFixed(1)} units/s (r2=${sp.r2.toFixed(2)}, ${sp.points} shells)`);
    // Control: birds that turn hard but with NOTHING to do with the initiator must not read as
    // followers - this is the case the first, threshold-based version got wrong.
    let s3 = 4242;
    const rnd3 = () => { s3 ^= s3 << 13; s3 >>>= 0; s3 ^= s3 >>> 17; s3 ^= s3 << 5; s3 >>>= 0; return s3 / 4294967296 - 0.5; };
    const busy = series.map((a, i) => i === 0 ? a : Float32Array.from({ length: FRAMES }, rnd3));
    console.log('  unrelated-turning control: ' + sourceResponse(busy, pos, [0]).map(r => r.peakCorr.toFixed(2)).join(','));
  }
  // Control: uncorrelated noise must NOT report a lag, or every flat flock would read as a front.
  {
    let s2 = 999;
    const rnd2 = () => { s2 ^= s2 << 13; s2 >>>= 0; s2 ^= s2 >>> 17; s2 ^= s2 << 5; s2 >>>= 0; return s2 / 4294967296 - 0.5; };
    const series = [], pos = [];
    for (let i = 0; i < N; i++) { series.push(Float32Array.from({ length: FRAMES }, rnd2)); pos.push([i * SPACING, 0, 0]); }
    const rows = lagBySeparation(series, pos, { maxLag: 30, maxPairsPerBin: 1500 });
    console.log('noise control: lags=' + rows.map(r => r.lagFrames).join(',') + ' peaks=' + rows.map(r => r.peakCorr.toFixed(3)).join(',') + ' (want NaN lags / tiny peaks)');
  }
  const flat = Array.from({ length: 20 }, () => Float32Array.from({ length: 100 }, (_, i) => Math.sin(i * 0.2)));
  const jitter = Array.from({ length: 20 }, (_, k) => Float32Array.from({ length: 100 }, (_, i) => (i % 2 ? 1 : -1) * (1 + k * 0.01)));
  console.log(`reversalShare smooth=${reversalShare(flat).toFixed(3)} alternating=${reversalShare(jitter).toFixed(3)}`);
}
