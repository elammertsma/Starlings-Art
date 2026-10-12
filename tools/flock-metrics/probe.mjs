// What does the device probe decide for a given kind of device? The probe (DEVICE_PROBE in the
// page) times real frames, which a headless SwiftShader box cannot stand in for - its 4x MSAA is
// software, so its tiers do not cost what a GPU's do. This tool takes the timing out instead:
// each scenario is a device described by its frame cost, fixed + per bird * n, on every tier,
// and the probe's timer is patched to return that model, so everything ELSE runs for real - the
// two-point fit, the tier pick, the stored tier, the one reload and the second run that sizes the
// flock on the new tier. Every scenario gets a fresh browser, i.e. a first run.
//
// Usage: node probe.mjs [--only NAME,NAME] [--renderEvery 30]
// Scenario costs are illustrative device CLASSES, not measurements of particular hardware. Their
// per-tier ratios are deliberately not the page's DEVICE_PROBE_TIER_COST, so the second run shows
// what happens when the page's estimate of a lighter tier is off.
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
  { name: 'software-gl',   ...LAPTOP_768,   cost: model(150.0, 50.0) },
].filter(s => !args.only || String(args.only).split(',').includes(s.name));

const results = [];
for (const sc of SCENARIOS) {
  // The probe's timer returns the model; deviceProbeSetCount still runs, so the page is in the
  // same state the real timer leaves it in.
  const patch = ['function deviceProbeTime(n, target) {',
    `function deviceProbeTime(n, target) { { deviceProbeSetCount(n); const M = ${JSON.stringify(sc.cost)}[QUALITY]; ` +
    'return { n, ms: M.fixed + M.perBird * n, frames: 0 }; }'];
  const { page, close } = await bootPage({ variantName: 'baseline', pageName: `probe_${sc.name}`, birds: 0, quality: null,
    width: sc.w, height: sc.h, dpr: sc.dpr, mobile: sc.mobile, renderEvery: +(args.renderEvery || 30),
    extraPatches: [patch], waitRamp: false, probe: true, log: () => {} });
  const runs = [];
  const deadline = Date.now() + 15 * 60 * 1000;
  for (;;) {
    let st = null;
    try {
      st = await page.evaluate(() => ({ probe: window.starlingsDebug && window.starlingsDebug.deviceProbe,
        q: window.starlingsDebug && window.starlingsDebug.quality,
        // The first run reloads the moment it has picked a lighter tier, too fast to poll; the
        // tab's reload guard records the step it took ('ultra>medium').
        reloaded: sessionStorage.getItem('starlings_probe_reload') }));
    } catch (e) { /* mid-reload */ }
    // A first run that picked a lighter tier reloads; the run after it is the final decision.
    if (st && st.probe && !(st.probe.tierPick && st.probe.tierPick !== st.probe.tier)) { runs.push(st); break; }
    if (Date.now() > deadline) throw new Error(`${sc.name}: no final probe result`);
    await new Promise(r => setTimeout(r, 500));
  }
  await close();
  const last = runs[runs.length - 1], f = last.probe;
  const [firstTier, picked] = last.reloaded ? last.reloaded.split('>') : [f.tier, f.tierPick || f.tier];
  const row = { name: sc.name, screen: `${sc.w}x${sc.h}@${sc.dpr}${sc.mobile ? ' mobile' : ''}`,
    firstTier, picked, finalTier: f.tier, want: f.want,
    start: f.start, ceiling: f.ceiling, fixedMs: f.fixedMs, perBirdUs: f.perBirdUs,
    // The flock's real frame on the tier it ended up on, per the scenario's own model.
    startMs: sc.cost[f.tier].fixed + sc.cost[f.tier].perBird * f.start,
    ceilingMs: sc.cost[f.tier].fixed + sc.cost[f.tier].perBird * f.ceiling };
  results.push(row);
  console.log(`${row.name.padEnd(13)} ${row.screen.padEnd(20)} ${row.firstTier} -> ${row.picked}` +
    `${row.picked !== row.firstTier ? ' (reload)' : ''} | fit ${row.fixedMs.toFixed(1)} ms + ${row.perBirdUs.toFixed(2)} us/bird | ` +
    `starts ${row.start} (${row.startMs.toFixed(1)} ms), ceiling ${row.ceiling} (${row.ceilingMs.toFixed(1)} ms) of ${row.want}`);
}
