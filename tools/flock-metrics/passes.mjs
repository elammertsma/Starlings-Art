// Where does a frame's time go? Runs the page in real time - its own clock, its own frames, the
// tiers as shipped - on a software renderer, holds the flock at a count, and prints the page's own
// per-pass profile (starlingsDebug.profile: every pass timed by the clock around it, each made to
// finish by reading a pixel of its target back). Built for "it is very slow on a computer with no
// GPU, and on an Android TV": headless Chromium on SwiftShader IS a computer with no GPU, so its
// numbers are that device's, give or take the CPU.
// Shares the page boot with run.mjs (see boot.mjs: realClock, harness).
//
// Usage: node passes.mjs [--quality low] [--birds 250] [--w 1920 --h 1080 --dpr 1] [--mobile] [--tv]
//        [--frames 40] [--name LABEL] [--governor] [--json FILE]
//   --birds      the flock held (default 250, the governor's floor: what the slowest devices fly).
//   --mobile     a phone's user agent (isMobile: MAX_BIRDS is a quarter); --tv adds ?tv=1.
//                An Android TV's WebView is --w 960 --h 540 --dpr 2 --mobile --tv.
//   --governor   leave the FPS governor running (default: frozen, so the count holds).
// Env: STARLINGS_HTML profiles a different copy of the page - it needs starlingsDebug.profile,
//      so 0.65.0 or later.
//
// Reading it. pace is a frame as the loop flew it, nothing read back; the passes are timed after
// it, with a readback each, and under software GL add up to about the same. calls is how often a
// pass ran in a frame: a frame slower than a physics step carries several steps (up to seven, at
// 10 fps and under), and the flight, position and distraction passes run once for each. Passes
// drawn only sometimes (the distraction state, while a bird is distracted) show their median
// frame, so a run can catch them or miss them: compare like with like.
//
// What a GPU-less device cannot tell you: a real GPU overlaps the page and the driver, shades
// instances for nearly nothing and may run a tile at a time, so its shares differ. Run the same
// thing ON the device - open the page with DevTools attached (chrome://inspect for a WebView) and
//   console.table((await starlingsDebug.profile()).passes)
//
// Measured (4 cores, 1920x1080, Low, 250 birds, a distraction live; 0.64.0 by the same method,
// injected, since it has no profile of its own):
//   0.64.0   514 ms a frame (1.9 fps): distraction state 244, bird blur 100, birds 54, composite 49
//   0.65.0   163 ms a frame (6.1 fps): composite 49, birds 31, flight 30, bird blur 23
import fs from 'node:fs';
import { bootPage, parseArgs } from './boot.mjs';

const args = parseArgs(process.argv.slice(2));
const MOBILE = !!args.mobile;
const W = +(args.w || 1920), H = +(args.h || 1080), DPR = +(args.dpr || 1);
const QUALITY = args.quality || 'low';
const BIRDS = +(args.birds || 250);
const FRAMES = +(args.frames || 40);
const NAME = args.name || `passes_${QUALITY}_${W}x${H}${MOBILE ? '_mobile' : ''}`;

const { page, close } = await bootPage({
  pageName: NAME, birds: BIRDS, quality: QUALITY, width: W, height: H, dpr: DPR, mobile: MOBILE,
  freezeGovernor: !args.governor, realClock: true, harness: false, params: args.tv ? 'tv=1' : '',
  log: () => {} });

if (!await page.evaluate(() => typeof window.starlingsDebug.profile === 'function')) {
  await close();
  throw new Error('this copy of the page has no starlingsDebug.profile (added in 0.65.0)');
}
await new Promise(r => setTimeout(r, 3000));   // the ramp's last fades, and the sort's sweep
const p = await page.evaluate((n) => window.starlingsDebug.profile(n), FRAMES);
await close();
if (!p) throw new Error('the page would not profile (not flying, or a profile already running)');

console.log(`${NAME}: ${p.tier}, ${p.birds} birds (${p.simulated} simulated, ${p.instances} instances), ` +
  `canvas ${p.canvas.join('x')}, ${p.frames} frames`);
console.log(`  ${p.renderer}`);
console.log(`  pace ${p.paceMs.toFixed(1)} ms a frame (${(1000 / p.paceMs).toFixed(1)} fps); ` +
  `profiled, ${p.frameMs.toFixed(1)} ms, of which passes ${p.passesMs.toFixed(1)} ms`);
for (const r of p.passes) {
  console.log(`  ${r.ms.toFixed(1).padStart(8)} ms  ${String(r.calls).padStart(3)}x  ${r.pass}`);
}
if (args.json) fs.writeFileSync(args.json, JSON.stringify({ args, profile: p }, null, 1));
