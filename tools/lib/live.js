/**
 * Measuring the RUNNING flock: build instrumented copies of the sim, drive real Chrome
 * over the DevTools protocol, and read per-bird state straight back off the GPU.
 *
 * >>> MEASURE ONLY IN REAL TIME. <<<
 * Driving the sim with a pumped or faked clock (stepping animate() by hand, virtual-time
 * budgets) collapses the flock onto its speed floor and makes every speed-dependent
 * number look mistuned. That artifact once shipped a miscalibrated wing fold. Anything
 * here that reports a distribution must come from a browser running at wall-clock speed.
 */
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawn, execFileSync } = require('child_process');
const { ROOT, readSource } = require('./sim-source');
const { chromePath } = require('./draw');

/**
 * The in-page recorder. Injected at the end of the sim's main script, so it shares scope
 * with gpuCompute / velocityVariable / renderer and can read the compute textures.
 *
 * Buckets samples over BUCKET_MS and leaves them on window.__buckets for the driver.
 * Add fields here when you need a new statistic - that is the intended way to extend it.
 */
const RECORDER = `
        // ==== tools/lib/live.js MEASUREMENT RECORDER (scratch copies only) ====
        window.__v = '%VARIANT%';
        window.__buckets = [];
        (function () {
          const BUCKET_MS = 5000, DEADBAND = 15 * Math.PI / 180;
          const posBuf = new Float32Array(512 * 4), velBuf = new Float32Array(512 * 4);
          const seen = new Map();
          let cur = null, curStart = 0, frame = 0;
          const t0 = performance.now();
          const newBucket = t => ({ t0: t, flips: 0, flipN: 0, yawSum: 0, yawN: 0,
                                    banks: [], spds: [], brs: [], thrs: [], sns: [], mphs: [],
                                    bursts: 0, burstN: 0, birds: 0 });
          const q = (A, p) => A.length ? A.slice().sort((a, b) => a - b)[Math.floor(p * (A.length - 1))] : null;
          const mean = A => A.length ? A.reduce((s, x) => s + x, 0) / A.length : null;
          const r3 = v => v == null ? null : +v.toFixed(3);
          function finish(t) {
            if (!cur) return;
            const secs = (t - curStart) / 1000;
            window.__buckets.push({
              t: +((curStart - t0) / 1000).toFixed(1),
              // share of consecutive samples in which a bird REVERSED its turn direction;
              // smooth flight is a few %, jittery flight tens of %
              flipShare: cur.flipN ? +(cur.flips / cur.flipN * 100).toFixed(1) : null,
              meanAbsYawDegS: cur.yawN ? +(cur.yawSum / cur.yawN * 180 / Math.PI).toFixed(1) : null,
              bankMeanDeg: r3(mean(cur.banks) * 180 / Math.PI),
              bankP90Deg: r3(q(cur.banks, 0.9) * 180 / Math.PI),
              brakeMean: r3(mean(cur.brs)), brakeP95: r3(q(cur.brs, 0.95)),
              thrustMean: r3(mean(cur.thrs)),
              snP10: r3(q(cur.sns, 0.1)), snP50: r3(q(cur.sns, 0.5)), snP90: r3(q(cur.sns, 0.9)),
              meanSpeed: r3(mean(cur.spds)),
              // Airspeed in real units (see metresPerUnit() in the sim), and how much of the
              // flock is above the CRUISE cap - i.e. spending the burst ceiling. speedNorm
              // above is clamped to 1, so it cannot see a burst at all; this is what can.
              burstPct: cur.burstN ? +(cur.bursts / cur.burstN * 100).toFixed(2) : null,
              mphMean: r3(mean(cur.mphs)), mphP99: r3(q(cur.mphs, 0.99)),
              mphMax: cur.mphs.length ? r3(Math.max.apply(null, cur.mphs)) : null,
              birdCount: Math.round(typeof smoothActiveBoids === 'number' ? smoothActiveBoids : 0),
              secs: +secs.toFixed(1),
            });
            if (window.__buckets.length > 400) window.__buckets.shift();
          }
          function tick() {
            requestAnimationFrame(tick);
            if (++frame % 3) return;
            if (typeof gpuCompute === 'undefined' || !gpuCompute || !velocityVariable || !positionVariable) return;
            const now = performance.now();
            if (!cur) { cur = newBucket(now); curStart = now; }
            if (now - curStart >= BUCKET_MS) { finish(now); cur = newBucket(now); curStart = now; }
            try {
              renderer.readRenderTargetPixels(gpuCompute.getCurrentRenderTarget(positionVariable), 0, 0, 512, 1, posBuf);
              renderer.readRenderTargetPixels(gpuCompute.getCurrentRenderTarget(velocityVariable), 0, 0, 512, 1, velBuf);
            } catch (e) { return; }
            let sampled = 0;
            for (let i = 0; i < 512; i++) {
              const id = posBuf[i * 4 + 3];
              if (!(id < activeBoids)) continue;
              const vx = velBuf[i * 4], vy = velBuf[i * 4 + 1], vz = velBuf[i * 4 + 2];
              const sp = Math.hypot(vx, vy, vz);
              if (!isFinite(sp) || sp < 0.01) continue;
              sampled++;
              // Counted over every sampled bird, not the 1-in-4 subsample below: a burst is
              // meant to be rare, and a rare event needs every sample it can get.
              cur.burstN++;
              // 1.02, not a hair over 1.0: the symmetry-breaking noise (+-0.005 u/frame) is
              // added AFTER the speed clamp, so a few percent of birds read just above the cap
              // at all times even with the burst ceiling off. This threshold clears that floor.
              if (sp > MAX_SPEED * 1.02) cur.bursts++;
              // velocity.w packing: banking in the sub-5 residue, flags above it.
              const w = velBuf[i * 4 + 3], a = Math.abs(w), k = Math.floor(a / 5);
              const bank = Math.abs((a - k * 5) * Math.sign(w));
              const flapLevel = Math.floor((k + 0.5) / 47);       // eased isFlapping, 17 levels (unused here)
              const sLong = (k - flapLevel * 47) / 23 - 1;   // signed flare/push field: commanded speed change plus gravity's share
              const yaw = Math.atan2(vx, vz);
              const prev = seen.get(id);
              if (prev && now - prev.t < 120) {
                let d = yaw - prev.yaw;
                if (d > Math.PI) d -= 2 * Math.PI; else if (d < -Math.PI) d += 2 * Math.PI;
                const rate = d / ((now - prev.t) / 1000);
                cur.yawSum += Math.abs(rate); cur.yawN++;
                if (Math.abs(rate) > DEADBAND) {
                  const s = Math.sign(rate);
                  if (prev.sign !== 0 && s !== prev.sign) cur.flips++;
                  cur.flipN++; prev.sign = s;
                }
                if (sampled % 4 === 0) {
                  cur.banks.push(bank); cur.spds.push(sp);
                  cur.brs.push(Math.max(sLong, 0)); cur.thrs.push(Math.max(-sLong, 0));
                  cur.sns.push(Math.min(1, Math.max(0, (sp - MIN_SPEED) / Math.max(MAX_SPEED - MIN_SPEED, 1e-4))));
                  if (typeof speedToMph === 'function') cur.mphs.push(speedToMph(sp));
                }
              }
              if (prev) { prev.yaw = yaw; prev.t = now; } else seen.set(id, { yaw, sign: 0, t: now });
              cur.birds = sampled;
            }
            if (seen.size > 4000) seen.clear();
          }
          requestAnimationFrame(tick);
        })();
`;

/**
 * Writes an instrumented (and optionally patched) copy of the sim into public/.
 *
 * name  - becomes public/_m_<name>.html. public/ is generated and gitignored, so these
 *         are scratch pages; delete them when you are done.
 * edits - [[find, replace], ...] applied to the source, each required to match exactly
 *         once so a stale patch fails loudly instead of silently doing nothing.
 */
function buildVariant(name, edits = [], { recorder = true } = {}) {
  let s = readSource();
  for (const [find, repl] of edits) {
    const n = s.split(find).length - 1;
    if (n !== 1) throw new Error(`Variant "${name}": pattern matched ${n} times (need exactly 1):\n  ${find.slice(0, 90)}`);
    s = s.replace(find, repl);
  }
  if (recorder) {
    const marker = s.includes('    </script>\r\n</body>') ? '    </script>\r\n</body>' : '    </script>\n</body>';
    if (!s.includes(marker)) throw new Error('Could not find the end of the main script to inject the recorder.');
    s = s.replace(marker, RECORDER.replace('%VARIANT%', name) + marker);
  }
  const out = path.join(ROOT, 'public', `_m_${name}.html`);
  fs.writeFileSync(out, s);
  return out;
}

/** public/ is not what the dev server serves - dist/ is. Rebuild after writing variants. */
function rebuildDist() {
  execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'build-web.js')], { cwd: ROOT, stdio: 'pipe' });
}

function cleanVariants() {
  const dir = path.join(ROOT, 'public');
  for (const f of fs.readdirSync(dir)) if (/^_m_.*\.html$/.test(f)) fs.unlinkSync(path.join(dir, f));
}

/** Minimal DevTools-protocol client over the WebSocket built into Node 22. */
async function connect(port) {
  let target;
  for (let i = 0; i < 60 && !target; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      target = list.find(t => t.type === 'page');
    } catch { /* chrome still starting */ }
    if (!target) await new Promise(r => setTimeout(r, 500));
  }
  if (!target) throw new Error(`No debuggable page on port ${port}.`);
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise(r => { ws.onopen = r; });
  let seq = 0; const pending = new Map(); const logs = [];
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); }
    else if (m.method === 'Log.entryAdded' && /error/i.test(m.params.entry.level)) logs.push(m.params.entry.text);
    else if (m.method === 'Runtime.exceptionThrown') logs.push(JSON.stringify(m.params.exceptionDetails.exception || {}));
  };
  const send = (method, params = {}) => new Promise((res, rej) => {
    const id = ++seq; pending.set(id, res);
    ws.send(JSON.stringify({ id, method, params }));
    setTimeout(() => { if (pending.delete(id)) rej(new Error(method + ' timed out')); }, 30000);
  });
  await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
  return { send, logs, close: () => ws.close() };
}

function launchChrome(port, { headless = false } = {}) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'starlings-measure-'));
  // Extra flags for environments Chrome will not start in unmodified - a container running
  // as root needs --no-sandbox, a machine with no GPU needs the SwiftShader trio. Passed in
  // rather than hard-coded so the default stays a normal browser on a normal desktop:
  //   STARLINGS_CHROME_FLAGS='--no-sandbox --enable-unsafe-swiftshader --use-gl=angle --use-angle=swiftshader'
  // Note SwiftShader runs the GPGPU path at a few frames a second. That is fine for a still
  // (shoot.js) but it is NOT a valid speed measurement: the flock needs real time to settle.
  const extra = (process.env.STARLINGS_CHROME_FLAGS || '').split(/\s+/).filter(Boolean);
  const args = [`--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
    '--no-first-run', '--no-default-browser-check', ...extra,
    '--window-size=900,620', 'about:blank'];
  // Headless is fine for a smoke test but NOT for measurement: a hidden or throttled
  // page does not composite, rAF stalls, and the recorder samples a frozen flock.
  if (headless) args.unshift('--headless=new');
  const child = spawn(chromePath(), args, { stdio: 'ignore', detached: false });
  return { child, profile };
}

/**
 * Runs each variant for `seconds` in a live browser and returns its buckets.
 *   variants: ['a', 'b'] - names previously passed to buildVariant()
 */
async function measure(variants, { seconds = 60, port = 9334, birds = 2000, quality = 'low',
                                   headless = false, onPhase } = {}) {
  const { child } = launchChrome(port, { headless });
  const out = [];
  try {
    const cdp = await connect(port);
    for (const v of variants) {
      if (onPhase) onPhase(v);
      await cdp.send('Page.navigate', { url: `http://localhost:8080/_m_${v}.html?birds=${birds}&quality=${quality}` });
      const start = Date.now();
      while (Date.now() - start < seconds * 1000) {
        await new Promise(r => setTimeout(r, 5000));
      }
      const r = await cdp.send('Runtime.evaluate', {
        expression: 'JSON.stringify({v: window.__v, fps: (document.getElementById("fps-counter")||{}).innerText, b: window.__buckets || []})',
        returnByValue: true,
      });
      out.push(JSON.parse(r.result.value));
    }
    out.errors = cdp.logs;
    cdp.close();
  } finally {
    try { child.kill(); } catch { /* already gone */ }
  }
  return out;
}

module.exports = { RECORDER, buildVariant, rebuildDist, cleanVariants, measure, launchChrome, connect };
