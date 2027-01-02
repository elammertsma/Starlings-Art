// Shared page boot for the measurement tools: patch the page, serve it, launch headless
// Chromium on SwiftShader, install the virtual clock, and wait for the flock to reach its
// count. run.mjs measures flock SHAPE with it; propagation.mjs measures how a TURN travels.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { VARIANTS, HARNESS_PATCHES } from './variants.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const REPO = process.env.STARLINGS_REPO || path.resolve(__dirname, '..', '..');

// Playwright: a local install (npm i -D playwright) or a global one (PLAYWRIGHT_DIR, else the
// usual global prefix). Chromium comes from Playwright's own browser cache, or PLAYWRIGHT_BROWSERS_PATH.
export function loadPlaywright() {
  const candidates = [process.env.PLAYWRIGHT_DIR, null, '/opt/node22/lib/node_modules/playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'];
  for (const c of candidates) {
    try { return c ? createRequire(path.join(c, 'package.json'))('playwright') : createRequire(import.meta.url)('playwright'); } catch (e) { /* next */ }
  }
  throw new Error('playwright not found: npm i -D playwright, or set PLAYWRIGHT_DIR');
}

// PLAYWRIGHT_CHROMIUM points at a Chromium already on the box (a CI image's preinstalled
// browser, say). Without it Playwright insists on the exact build its own version pins, which
// a preinstalled browser rarely matches.
export function findChromium() {
  if (process.env.PLAYWRIGHT_CHROMIUM) return process.env.PLAYWRIGHT_CHROMIUM;
  const root = process.env.PLAYWRIGHT_BROWSERS_PATH;
  if (!root || !fs.existsSync(root)) return null;
  for (const d of fs.readdirSync(root).filter(d => d.startsWith('chromium-')).sort().reverse()) {
    const bin = path.join(root, d, 'chrome-linux', 'chrome');
    if (fs.existsSync(bin)) return bin;
  }
  return null;
}

// Every patch must match exactly once, so a RENAMED constant fails loudly rather than silently
// measuring the shipped value. `from` may be a string or a RegExp; the regex form is what lets a
// knob be re-tuned in the page without every variant that touches it going stale (see K() in
// variants.mjs), which it otherwise does within an hour of anyone tuning.
export function applyPatches(src, patches, label) {
  for (const [from, to] of patches) {
    let count, replaced;
    if (from instanceof RegExp) {
      const all = new RegExp(from.source, from.flags.includes('g') ? from.flags : from.flags + 'g');
      count = (src.match(all) || []).length;
      replaced = src.replace(from, to);
    } else {
      count = src.split(from).length - 1;
      replaced = src.replace(from, to);
    }
    if (count !== 1) throw new Error(`${label}: patch matched ${count} times (need exactly 1):\n${String(from).slice(0, 120)}`);
    src = replaced;
  }
  return src;
}

export function parseArgs(argv) {
  return Object.fromEntries(argv.reduce((acc, a, i, arr) => {
    if (a.startsWith('--')) acc.push([a.slice(2), (arr[i + 1] && !arr[i + 1].startsWith('--')) ? arr[i + 1] : true]);
    return acc;
  }, []));
}

// Device emulation. The page branches on the user agent (isMobile: MAX_BIRDS is a quarter, the
// default tier is High, the FPS governor starts lower) and sizes PRETTY_BIRDS from PHYSICAL pixels
// and the flight box from the aspect, so a phone is the viewport, the DPR AND the user agent together.
const DESKTOP_UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0 Safari/537.36';
const MOBILE_UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0 Mobile Safari/537.36';

// Takes the FPS governor out of an experiment: the flock goes straight to its count (pretty, or
// ?birds=N) and is never trimmed, as on a device fast enough to hold its frame rate. Without it
// the governor reads the harness's throttled render rate as frame rate and stalls a pretty-mode
// ramp - and on mobile it starts from FPS_CAP_START (MAX_BIRDS / 10), below most pretty counts.
export const FREEZE_GOVERNOR = [
  // (The cap's starting value was named STARTING_BIRDS before the 250-bird start took the name.)
  [/let activeBoids = WALLPAPER_MODE \? MAX_BIRDS : (STARTING_BIRDS|FPS_CAP_START);/, 'let activeBoids = MAX_BIRDS;'],
  // (Its floor was a literal 1,000 before MIN_BIRDS; the tier-warm-up guard came with 0.63.)
  [/if \(fps < MIN_FPS && activeBoids > (1000|MIN_BIRDS)( && tierWarmBusyAt < lastTime)?\) \{/, 'if (false) {'],
];

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.json': 'application/json' };

// Builds the patched page, serves it, opens it, and returns once the flock has ramped to
// `birds`. Everything the callers share lives here; what they do with the running page does not.
// birds = 0 runs pretty mode (no ?birds=), so the count is the device's own PRETTY_BIRDS.
// dpr / mobile emulate a device (see MOBILE_UA); freezeGovernor applies FREEZE_GOVERNOR.
// waitRamp = false returns as soon as the simulation exists instead, for a caller that wants
// to watch the start itself (coldstart.mjs); stopAtMs holds the virtual clock at that time
// until the caller moves window.__stopAt on. probe = true lets the page's device probe run;
// off by default (?probe=0), because under the virtual clock it would time every frame at 0 ms
// and only re-seed the flock, which moves the deterministic spawn off the one a run is
// compared against.
// realClock = true leaves the page its own clock and frames, and harness = false leaves the
// tiers as shipped (no HARNESS_PATCHES): what a frame COSTS is the one thing the virtual clock
// and the harness's Low tier cannot show (passes.mjs). params is extra query string ('tv=1').
export async function bootPage({ variantName = 'baseline', birds = 1200, quality = 'low',
                                 width = 640, height = 400, renderEvery = 15, seed = 1,
                                 dpr = 1, mobile = false, freezeGovernor = false, pageName = null,
                                 extraPatches = [], waitRamp = true, stopAtMs = undefined,
                                 probe = false, realClock = false, harness = true, params = '',
                                 log = console.log }) {
  const variant = VARIANTS[variantName];
  if (!variant) throw new Error(`unknown variant ${variantName}; known: ${Object.keys(VARIANTS).join(', ')}`);

  const HTML_SRC = process.env.STARLINGS_HTML || path.join(REPO, 'starlings_gpu.html');
  let html = fs.readFileSync(HTML_SRC, 'utf8');
  if (harness) html = applyPatches(html, HARNESS_PATCHES, 'harness');
  html = applyPatches(html, variant.patches || [], variantName);
  html = applyPatches(html, extraPatches, 'extra');
  if (freezeGovernor) html = applyPatches(html, FREEZE_GOVERNOR, 'freezeGovernor');

  const SITE = path.join(__dirname, 'site');
  fs.mkdirSync(SITE, { recursive: true });
  for (const [link, target] of [['vendor', 'assets/vendor'], ['images', 'assets/images'], ['Kinderdijk.webp', 'Kinderdijk.webp'], ['waddenzee.webp', 'waddenzee.webp'], ['favicon.ico', 'favicon.ico']]) {
    const lp = path.join(SITE, link);
    if (!fs.existsSync(lp)) fs.symlinkSync(path.join(REPO, target), lp);
  }
  const pageFile = `${pageName || variantName}.html`;
  fs.writeFileSync(path.join(SITE, pageFile), html);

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

  const { chromium } = loadPlaywright();
  const CHROMIUM_BIN = findChromium();
  const browser = await chromium.launch({
    headless: true,
    ...(CHROMIUM_BIN ? { executablePath: CHROMIUM_BIN } : {}),
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
      '--enable-webgl', '--disable-dev-shm-usage', '--no-sandbox', '--disable-background-timer-throttling',
      '--disable-renderer-backgrounding', '--mute-audio'],
  });
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: dpr,
    userAgent: mobile ? MOBILE_UA : DESKTOP_UA, isMobile: mobile, hasTouch: mobile });
  const page = await context.newPage();
  page.on('pageerror', e => console.error('[pageerror]', e.message));
  page.on('console', m => { const t = m.text(); if (/error|warn|birdAudit|shader/i.test(t) && !/favicon/.test(t)) log('[console]', t.slice(0, 300)); });

  await page.addInitScript(({ renderEvery, seed, stopAtMs, realClock }) => {
    // The page's own clock and frames (see realClock): __vclock reads it, so the waits below
    // count real seconds, and Math.random stays the page's.
    if (realClock) {
      window.__vclock = { get now() { return performance.now(); }, step: 1000 / 60 };
      return;
    }
    // Virtual clock: every rAF is exactly one 60 Hz physics step, whatever the real frame cost.
    const STEP = 1000 / 60;
    let vnow = 0;
    performance.now = () => vnow;
    const ch = new MessageChannel();
    const queue = [];
    ch.port1.onmessage = () => { const cbs = queue.splice(0); vnow += STEP; for (const cb of cbs) { try { cb(vnow); } catch (e) { console.error('rAF cb error', e && e.message); } } };
    window.__pauseRAF = false;
    // __stopAt (virtual ms): hold the clock there until a caller raises it, so a sample can be
    // read at an exact sim time rather than wherever the page had got to by the next poll.
    window.__stopAt = stopAtMs;
    const pump = () => { if (window.__pauseRAF || (window.__stopAt !== undefined && vnow >= window.__stopAt)) { setTimeout(pump, 50); return; } ch.port2.postMessage(0); };
    window.requestAnimationFrame = (cb) => { queue.push(cb); if (queue.length === 1) pump(); return queue.length; };
    window.cancelAnimationFrame = () => {};
    window.__vclock = { get now() { return vnow; }, step: STEP };
    window.__renderIntervalMs = renderEvery > 1 ? renderEvery * STEP : 0;
    window.__harnessSortEarly = true;
    // Deterministic Math.random for the spawn (the shaders have their own hashes).
    let s = seed >>> 0 || 1;
    Math.random = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return (s % 100000) / 100000; };
  }, { renderEvery, seed, stopAtMs, realClock });

  const t0 = Date.now();
  // quality = null leaves the tier to the page (its default, or the device probe's pick).
  const query = [quality ? `quality=${quality}` : '', birds ? `birds=${birds}` : '', probe ? '' : 'probe=0', params].filter(Boolean).join('&');
  await page.goto(`http://127.0.0.1:${port}/${pageFile}${query ? '?' + query : ''}`, { waitUntil: 'load', timeout: 240000 });

  const simNow = () => page.evaluate(() => window.__vclock.now / 1000);
  async function waitSim(untilSec, label) {
    let lastLog = Date.now();
    for (;;) {
      const st = await page.evaluate(() => { const D = window.starlingsDebug; return { t: window.__vclock.now / 1000, shown: D && D.gpuCompute ? D.shownBirds : -1, sim: D && D.gpuCompute ? D.simulatedBirds : -1 }; });
      if (st.t >= untilSec) return st;
      if (Date.now() - lastLog > 15000) { lastLog = Date.now(); log(`  [${variantName}] ${label}: sim ${st.t.toFixed(1)}s shown ${Math.round(st.shown)} (${((Date.now() - t0) / 1000).toFixed(0)}s wall)`); }
      await new Promise(r => setTimeout(r, 400));
    }
  }

  let rampEnd = 0;
  for (;;) {
    if (!waitRamp) {
      if (await page.evaluate(() => !!(window.starlingsDebug && window.starlingsDebug.gpuCompute))) break;
      await new Promise(r => setTimeout(r, 200));
      continue;
    }
    const st = await page.evaluate(() => { const D = window.starlingsDebug; return D && D.gpuCompute ? { t: window.__vclock.now / 1000, shown: D.shownBirds, target: D.userBirdCount } : { t: window.__vclock.now / 1000, shown: -1, target: 0 }; });
    const target = birds || st.target;
    if (target > 0 && st.shown >= target - 1) { rampEnd = st.t; break; }
    if (st.t > 240) { await browser.close(); server.close(); throw new Error(`flock never reached count (shown ${st.shown})`); }
    await new Promise(r => setTimeout(r, 500));
  }
  if (waitRamp) log(`  [${variantName}] ramp complete at sim ${rampEnd.toFixed(1)}s (${((Date.now() - t0) / 1000).toFixed(0)}s wall)`);

  return { browser, context, page, server, port, rampEnd, t0, simNow, waitSim,
           close: async () => { await browser.close(); server.close(); } };
}
