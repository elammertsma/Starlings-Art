// Headless measurement harness for starlings_gpu.html - see README.md in this folder.
// Usage: node run.mjs --variant NAME [--birds 2000] [--settle 30] [--sample 40] [--every 2]
//        [--width 1280 --height 800] [--out DIR] [--renderEvery 15] [--seed 1] [--shots 2]
//        [--shotTimeout 90000] [--keepSamples]
// Env: STARLINGS_HTML (page to measure, default ../../starlings_gpu.html), STARLINGS_REPO, PLAYWRIGHT_DIR.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { computeMetrics, aggregate } from './metrics.mjs';
import { VARIANTS, HARNESS_PATCHES } from './variants.mjs';

// Playwright: a local install (npm i -D playwright) or a global one (PLAYWRIGHT_DIR, else the
// usual global prefix). Chromium comes from Playwright's own browser cache, or PLAYWRIGHT_BROWSERS_PATH.
function loadPlaywright() {
  const candidates = [process.env.PLAYWRIGHT_DIR, null, '/opt/node22/lib/node_modules/playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'];
  for (const c of candidates) {
    try { return c ? createRequire(path.join(c, 'package.json'))('playwright') : createRequire(import.meta.url)('playwright'); } catch (e) { /* next */ }
  }
  throw new Error('playwright not found: npm i -D playwright, or set PLAYWRIGHT_DIR');
}
const { chromium } = loadPlaywright();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO = process.env.STARLINGS_REPO || path.resolve(__dirname, '..', '..');
const args = Object.fromEntries(process.argv.slice(2).reduce((acc, a, i, arr) => {
  if (a.startsWith('--')) acc.push([a.slice(2), (arr[i + 1] && !arr[i + 1].startsWith('--')) ? arr[i + 1] : true]);
  return acc;
}, []));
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

const variant = VARIANTS[variantName];
if (!variant) { console.error('unknown variant', variantName, 'known:', Object.keys(VARIANTS).join(', ')); process.exit(2); }

fs.mkdirSync(OUT, { recursive: true });

// ---- build the patched page ----
const HTML_SRC = process.env.STARLINGS_HTML || path.join(REPO, 'starlings_gpu.html');
let html = fs.readFileSync(HTML_SRC, 'utf8');
function applyPatches(src, patches, label) {
  for (const [from, to] of patches) {
    const count = src.split(from).length - 1;
    if (count !== 1) throw new Error(`${label}: patch matched ${count} times (need exactly 1):\n${from.slice(0, 120)}`);
    src = src.replace(from, to);
  }
  return src;
}
html = applyPatches(html, HARNESS_PATCHES, 'harness');
html = applyPatches(html, variant.patches || [], variantName);

const SITE = path.join(__dirname, 'site');
fs.mkdirSync(SITE, { recursive: true });
for (const [link, target] of [['vendor', 'assets/vendor'], ['images', 'assets/images'], ['Kinderdijk.webp', 'Kinderdijk.webp'], ['favicon.ico', 'favicon.ico']]) {
  const lp = path.join(SITE, link);
  if (!fs.existsSync(lp)) fs.symlinkSync(path.join(REPO, target), lp);
}
const pageFile = `${variantName}.html`;
fs.writeFileSync(path.join(SITE, pageFile), html);

// ---- static server ----
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const p = path.join(SITE, decodeURIComponent(req.url.split('?')[0]));
  fs.readFile(p, (err, data) => {
    if (err) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(data);
  });
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

// ---- browser ----
const browser = await chromium.launch({
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
    '--enable-webgl', '--disable-dev-shm-usage', '--no-sandbox', '--disable-background-timer-throttling',
    '--disable-renderer-backgrounding', '--mute-audio'],
});
const context = await browser.newContext({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 1,
  userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0 Safari/537.36' });
const page = await context.newPage();
page.on('pageerror', e => console.error('[pageerror]', e.message));
page.on('console', m => { const t = m.text(); if (/error|warn|birdAudit|shader/i.test(t) && !/favicon/.test(t)) console.log('[console]', t.slice(0, 300)); });

const seed = +(args.seed || 1);
await page.addInitScript(({ renderEvery, seed }) => {
  // Virtual clock: every rAF is exactly one 60 Hz physics step, whatever the real frame cost.
  const STEP = 1000 / 60;
  let vnow = 0;
  performance.now = () => vnow;
  const ch = new MessageChannel();
  const queue = [];
  ch.port1.onmessage = () => { const cbs = queue.splice(0); vnow += STEP; for (const cb of cbs) { try { cb(vnow); } catch (e) { console.error('rAF cb error', e && e.message); } } };
  window.__pauseRAF = false;
  const pump = () => { if (window.__pauseRAF) { setTimeout(pump, 50); return; } ch.port2.postMessage(0); };
  window.requestAnimationFrame = (cb) => { queue.push(cb); if (queue.length === 1) pump(); return queue.length; };
  window.cancelAnimationFrame = () => {};
  window.__vclock = { get now() { return vnow; }, step: STEP };
  window.__renderIntervalMs = renderEvery > 1 ? renderEvery * STEP : 0;
  window.__harnessSortEarly = true;
  // Deterministic Math.random for the spawn (the shaders have their own hashes).
  let s = seed >>> 0 || 1;
  Math.random = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return (s % 100000) / 100000; };
}, { renderEvery: RENDER_EVERY, seed });

const url = `http://127.0.0.1:${port}/${pageFile}?quality=${QUALITY}&birds=${BIRDS}`;
const t0 = Date.now();
await page.goto(url, { waitUntil: 'load', timeout: 240000 });

const simNow = () => page.evaluate(() => window.__vclock.now / 1000);
async function waitSim(untilSec, label) {
  let lastLog = Date.now();
  for (;;) {
    const st = await page.evaluate(() => ({ t: window.__vclock.now / 1000, shown: window.starlingsDebug && window.starlingsDebug.gpuCompute ? window.starlingsDebug.shownBirds : -1, sim: window.starlingsDebug && window.starlingsDebug.gpuCompute ? window.starlingsDebug.simulatedBirds : -1 }));
    if (st.t >= untilSec) return st;
    if (Date.now() - lastLog > 15000) { lastLog = Date.now(); console.log(`  [${variantName}] ${label}: sim ${st.t.toFixed(1)}s shown ${Math.round(st.shown)} (${((Date.now() - t0) / 1000).toFixed(0)}s wall)`); }
    await new Promise(r => setTimeout(r, 400));
  }
}

// wait for the flock to reach the requested count
let rampEnd = 0;
for (;;) {
  const st = await page.evaluate(() => { const D = window.starlingsDebug; return D && D.gpuCompute ? { t: window.__vclock.now / 1000, shown: D.shownBirds } : { t: window.__vclock.now / 1000, shown: -1 }; });
  if (st.shown >= BIRDS - 1) { rampEnd = st.t; break; }
  if (st.t > 240) { console.error('flock never reached count', st); await browser.close(); server.close(); process.exit(3); }
  await new Promise(r => setTimeout(r, 500));
}
console.log(`  [${variantName}] ramp complete at sim ${rampEnd.toFixed(1)}s (${((Date.now() - t0) / 1000).toFixed(0)}s wall)`);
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
await browser.close();
server.close();
