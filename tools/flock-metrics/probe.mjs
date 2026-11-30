// What does the device probe decide for a given kind of device? The probe (DEVICE_PROBE in the
// page) times real frames, which a headless SwiftShader box cannot stand in for - its 4x MSAA is
// software, so its tiers do not cost what a GPU's do. This tool takes the timing out instead:
// each scenario is a device described by its frame cost, fixed + per bird * n, on every tier,
// and the probe's timer is patched to return that model, so everything ELSE runs for real - the
// two-point fit, the tier pick, the live switch to it, the timing of that tier in turn, and the
// stored tier. Every scenario gets a fresh browser, i.e. a first run.
//
// Usage: node probe.mjs [--only NAME,NAME] [--renderEvery 30]
// Prints, per scenario: the tiers the probe timed, in order (each step a live switch), the
// screen's pretty flock and its frame on the final tier, and the cap if even Low cannot fly it.
// Scenario costs are illustrative device CLASSES, not measurements of particular hardware. Their
// per-tier ratios are deliberately not the page's DEVICE_PROBE_TIER_COST, so the steps after the
// first show what happens when the page's estimate of a lighter tier is off.
// The page sends a software renderer straight to Low (softwareRenderer), and this harness IS one,
// so that test is patched too: true for the scenario that describes one, false for the rest.
import { bootPage, parseArgs } from './boot.mjs';

const args = parseArgs(process.argv.slice(2));

// The device's true cost on each tier, relative to its Ultra cost.
const TRUE_FIXED = { ultra: 1.0, high: 0.75, medium: 0.55, low: 0.45 };
const TRUE_PER_BIRD = { ultra: 1.0, high: 0.8, medium: 0.6, low: 0.45 };
const model = (fixedMs, perBirdUs) => Object.fromEntries(Object.keys(TRUE_FIXED).map(t =>
  [t, { fixed: fixedMs * TRUE_FIXED[t], perBird: perBirdUs / 1000 * TRUE_PER_BIRD[t] }]));

const DESKTOP_1080 = { w: 1920, h: 1080, dpr: 1, mobile: false };
const LAPTOP_768 = { w: 1366, h: 768, dpr: 1, mobile: false };
const PHONE = { w: 360, h: 800, dpr: 2, mobile: true };
const SCENARIOS = [
  { name: 'fast-desktop',  ...DESKTOP_1080, cost: model(2.0, 0.1) },
  { name: 'mid-laptop',    ...DESKTOP_1080, cost: model(4.0, 1.2) },
  { name: 'old-laptop',    ...LAPTOP_768,   cost: model(8.0, 2.5) },
  { name: 'chromebook',    ...LAPTOP_768,   cost: model(10.0, 5.0) },
  { name: 'budget-phone',  ...PHONE,        cost: model(12.0, 6.0) },
  { name: 'software-gl',   ...LAPTOP_768,   cost: model(150.0, 50.0), software: true },
].filter(s => !args.only || String(args.only).split(',').includes(s.name));

const results = [];
for (const sc of SCENARIOS) {
  // Each count the probe times is done in one call, and costs what the model says; the counts
  // are still set (deviceProbePoint), so the page is in the state the real timer leaves it in.
  const patches = [['function deviceProbeFrame(pt, target, budgetMs) {', 'function deviceProbeFrame(pt, target, budgetMs) { return true;'],
    ['function deviceProbePointResult(pt) {',
     `function deviceProbePointResult(pt) { { const M = ${JSON.stringify(sc.cost)}[QUALITY]; ` +
     'const ms = M.fixed + M.perBird * pt.n; return { n: pt.n, ms, frames: 0, windows: [ms] }; }'],
    ['function softwareRenderer() {', `function softwareRenderer() { return ${!!sc.software};`]];
  const { page, close } = await bootPage({ variantName: 'baseline', pageName: `probe_${sc.name}`, birds: 0, quality: null,
    width: sc.w, height: sc.h, dpr: sc.dpr, mobile: sc.mobile, renderEvery: +(args.renderEvery || 30),
    extraPatches: patches, waitRamp: false, probe: true, log: () => {} });
  // The probe steps down live, a call per count, and publishes its result once it is done.
  let f = null;
  const deadline = Date.now() + 15 * 60 * 1000;
  for (;;) {
    f = await page.evaluate(() => window.starlingsDebug && window.starlingsDebug.deviceProbe);
    if (f) break;
    if (Date.now() > deadline) throw new Error(`${sc.name}: no probe result`);
    await new Promise(r => setTimeout(r, 500));
  }
  await close();
  const M = sc.cost[f.tier];
  const row = { name: sc.name, screen: `${sc.w}x${sc.h}@${sc.dpr}${sc.mobile ? ' mobile' : ''}`,
    steps: f.steps.map(s => s.tier).join('>'), tier: f.tier, want: f.want, fits: f.fits, cap: f.cap,
    // The pretty flock's frame on the tier it ended up on, per the scenario's own model.
    prettyMs: M.fixed + M.perBird * f.want };
  results.push(row);
  console.log(`${row.name.padEnd(13)} ${row.screen.padEnd(20)} ${row.steps.padEnd(19)} | pretty ${row.want} birds ` +
    `${row.prettyMs.toFixed(1)} ms on ${row.tier}` + (row.cap !== undefined ? ` | flock capped at ${row.cap}` : ''));
}
