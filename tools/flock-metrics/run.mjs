// Headless measurement harness for starlings_gpu.html - see README.md in this folder.
// Measures flock SHAPE (edge sharpness, spacing, polarisation). For how a TURN travels
// through the flock, see propagation.mjs; both share the page boot in boot.mjs.
// Usage: node run.mjs --variant NAME [--birds 2000] [--settle 30] [--sample 40] [--every 2]
//        [--width 1280 --height 800] [--out DIR] [--renderEvery 15] [--seed 1] [--shots 2]
//        [--shotTimeout 90000] [--keepSamples]
// Env: STARLINGS_HTML (page to measure, default ../../starlings_gpu.html), STARLINGS_REPO,
//      PLAYWRIGHT_DIR, PLAYWRIGHT_CHROMIUM (an already-installed Chromium binary).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { computeMetrics, aggregate } from './metrics.mjs';
import { bootPage, parseArgs } from './boot.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const args = parseArgs(process.argv.slice(2));
const variantName = args.variant || 'baseline';
const BIRDS = +(args.birds || 1200);
const SETTLE = +(args.settle || 40);      // sim seconds before sampling starts (after ramp completes)
const SAMPLE = +(args.sample || 40);      // sim seconds of sampling
const EVERY = +(args.every || 2);         // sim seconds between samples
const WIDTH = +(args.width || 640), HEIGHT = +(args.height || 400);
const RENDER_EVERY = +(args.renderEvery || 15); // render one frame per N physics steps
const OUT = args.out || path.join(__dirname, 'results', variantName);
const QUALITY = args.quality || 'low';   // 'low' is patched to carry High-tier physics (see HARNESS_PATCHES)
const SHOTS = args.shots ? +args.shots : 3;
const seed = +(args.seed || 1);

fs.mkdirSync(OUT, { recursive: true });

const { page, rampEnd, t0, simNow, waitSim, close } = await bootPage({
  variantName, birds: BIRDS, quality: QUALITY, width: WIDTH, height: HEIGHT,
  renderEvery: RENDER_EVERY, seed });

await waitSim(rampEnd + SETTLE, 'settling');

const readback = () => page.evaluate(() => {
  const D = window.starlingsDebug; const W = 512;
  const gc = D.gpuCompute, r = D.renderer;
  const bufP = new Float32Array(W * W * 4), bufV = new Float32Array(W * W * 4);
  r.readRenderTargetPixels(gc.getCurrentRenderTarget(D.positionVariable), 0, 0, W, W, bufP);
  r.readRenderTargetPixels(gc.getCurrentRenderTarget(D.velocityVariable), 0, 0, W, W, bufV);
  const shown = D.shownBirds; const cam = D.camera; cam.updateMatrixWorld(true);
  const v = new THREE.Vector3(); const out = [];
  for (let i = 0; i < W * W; i++) {
    const id = bufP[i * 4 + 3]; if (!(id < shown)) continue;
    const x = bufP[i * 4], y = bufP[i * 4 + 1], z = bufP[i * 4 + 2];
    v.set(x, y, z).project(cam);
    out.push(id, x, y, z, bufV[i * 4], bufV[i * 4 + 1], bufV[i * 4 + 2], v.x, v.y, v.z);
  }
  const u = D.velocityVariable.material.uniforms;
  return { t: window.__vclock.now / 1000, shown, sim: D.simulatedBirds, minSpeed: u.uMinSpeed.value, maxSpeed: u.uMaxSpeed.value, data: out };
});

const samples = [], metrics = [];
const shotTimes = new Set();
for (let k = 0; k < SHOTS; k++) shotTimes.add(Math.round(k * (SAMPLE / EVERY - 1) / Math.max(1, SHOTS - 1)));
let sampleStart = await simNow();
const nSamples = Math.floor(SAMPLE / EVERY);
for (let k = 0; k < nSamples; k++) {
  await waitSim(sampleStart + k * EVERY, 'sampling');
  const s = await readback();
  const m = computeMetrics(s, { width: WIDTH, height: HEIGHT });
  m.speedNormP50 = (m.speedP50 - s.minSpeed) / Math.max(1e-6, s.maxSpeed - s.minSpeed);
  m.speedNormP10 = (m.speedP10 - s.minSpeed) / Math.max(1e-6, s.maxSpeed - s.minSpeed);
  m.speedNormP90 = (m.speedP90 - s.minSpeed) / Math.max(1e-6, s.maxSpeed - s.minSpeed);
  metrics.push(m);
  if (args.keepSamples) samples.push(s);
  console.log(`  [${variantName}] t=${s.t.toFixed(1)} n=${m.n} nnMed=${m.nnMed.toFixed(2)} r50=${m.r50.toFixed(1)} sharp=${m.edgeSharpness.toFixed(3)} halo=${m.haloFrac.toFixed(3)} loose=${m.looseFrac.toFixed(3)} bdr=${m.borderDensityRatio.toFixed(2)} pol=${m.polarization.toFixed(3)} comps=${m.components} stray=${m.strayFrac.toFixed(3)} (${((Date.now() - t0) / 1000).toFixed(0)}s wall)`);
  if (shotTimes.has(k)) {
    // force a render on the next frames, then screenshot
    await page.evaluate(() => { window.__renderIntervalMs = 0; });
    await waitSim((await simNow()) + 0.1, 'render');
    await page.evaluate(() => { window.__pauseRAF = true; });
    await new Promise(r => setTimeout(r, 300));
    try { await page.screenshot({ path: path.join(OUT, `shot_${String(k).padStart(2, '0')}.png`), timeout: +(args.shotTimeout || 90000) }); }
    catch (e) { console.log(`  [${variantName}] screenshot failed: ${e.message.split('\n')[0]}`); }
    // (10k+ birds: SwiftShader needs longer than 90s for a frame; try once more with the pump still paused)
    await page.evaluate(() => { window.__pauseRAF = false; });
    await page.evaluate((re) => { window.__renderIntervalMs = re > 1 ? re * window.__vclock.step : 0; }, RENDER_EVERY);
  }
}

const agg = aggregate(metrics);
const result = { variant: variantName, birds: BIRDS, quality: QUALITY, width: WIDTH, height: HEIGHT, settle: SETTLE, sampleSecs: SAMPLE, every: EVERY, seed,
  rampEndSec: rampEnd, wallSec: (Date.now() - t0) / 1000, aggregate: agg, samples: metrics };
fs.writeFileSync(path.join(OUT, 'result.json'), JSON.stringify(result, null, 1));
if (args.keepSamples) fs.writeFileSync(path.join(OUT, 'samples.json'), JSON.stringify(samples));
const f = (k, d = 3) => agg[k] ? agg[k].med.toFixed(d) : 'n/a';
console.log(`RESULT ${variantName}: sharp=${f('edgeSharpness')} (floor ${f('edgeFloor')}) halo=${f('haloFrac')} loose=${f('looseFrac')} bdr=${f('borderDensityRatio', 2)} rough=${f('roughness', 2)} nnMed=${f('nnMed', 2)} nn/r50=${f('nnOverR50')} r50=${f('r50', 1)} pol=${f('polarization')}+-${agg.polarizationStd.toFixed(3)} locAli=${f('localAlignment')} comps=${f('components', 1)} stray=${f('strayFrac')} speedN=${f('speedNormP50', 2)} wall=${result.wallSec.toFixed(0)}s`);
await close();
