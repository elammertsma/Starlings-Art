#!/usr/bin/env node
/**
 * Measures the RUNNING flock and prints a comparison table. This is how you tell whether
 * a behaviour change actually did what you think - by reading per-bird state off the GPU
 * while the sim runs, not by watching it.
 *
 *   node tools/measure-live.js                                  # 60s of the current build
 *   node tools/measure-live.js --seconds=120 --birds=4000
 *   node tools/measure-live.js --variants=variants.example.js    # A/B one knob at a time
 *
 * Reported per 5-second bucket, averaged:
 *   flipShare   share of samples where a bird REVERSED its turn - smooth flight is a few
 *               percent, the jittery build measured 29%
 *   bank        mean and p90 |bank| angle
 *   brake       mean and p95 of the deliberate-deceleration signal (drives the flare pose)
 *   speedNorm   p10/p50/p90 of where the flock sits in its own speed band (clamped at 1)
 *   burst%      share of birds above the CRUISE cap - the burst ceiling being spent
 *   mph         measured airspeed, mean / p99 / max, via the sim's own metresPerUnit()
 *
 * >>> Runs a VISIBLE browser on purpose. A hidden or headless page stops compositing,
 * >>> rAF stalls, and you measure a frozen flock. Do not "fix" that by faking the clock:
 * >>> a pumped clock collapses the flock onto its speed floor and every speed-dependent
 * >>> number comes out wrong. Let it run in real time.
 *
 * Needs the dev server: `npm run web` in another terminal.
 */
const path = require('path');
const { buildVariant, rebuildDist, measure, cleanVariants } = require('./lib/live');

const args = Object.fromEntries(process.argv.slice(2)
  .filter(a => a.startsWith('--'))
  .map(a => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
if (args.help) { console.log(require('fs').readFileSync(__filename, 'utf8').split('*/')[0]); process.exit(0); }

// A variants file exports [{ name, edits, label }] - see tools/variants.example.js.
const spec = args.variants
  ? require(path.resolve(args.variants))
  : [{ name: 'current', edits: [], label: 'current build' }];

(async () => {
  console.log('Building instrumented copies...');
  for (const v of spec) buildVariant(v.name, v.edits || []);
  rebuildDist();

  const seconds = Number(args.seconds || 60);
  console.log(`Measuring ${spec.length} variant(s), ${seconds}s each, in a visible browser.`);
  const runs = await measure(spec.map(v => v.name), {
    seconds, birds: Number(args.birds || 2000), quality: args.quality || 'low',
    onPhase: v => console.log(`  -> ${v}`),
  });

  const avg = (bs, k) => {
    const x = bs.map(b => b[k]).filter(v => v != null && isFinite(v));
    return x.length ? x.reduce((s, v) => s + v, 0) / x.length : NaN;
  };
  const f = (v, n = 2) => Number.isFinite(v) ? v.toFixed(n) : '—';

  console.log('\nvariant        buckets  fps   flip%   bank°  p90°   brake  p95    sn p10/p50/p90' +
              '   burst%  mph mean/p99/max');
  runs.forEach((r, i) => {
    const bs = (r.b || []).filter(b => b.flipShare != null);
    const label = (spec[i].label || spec[i].name).slice(0, 13).padEnd(13);
    const fps = (r.fps || '').match(/FPS: (\d+)/);
    console.log(
      `${label}  ${String(bs.length).padStart(6)}  ${(fps ? fps[1] : '—').padStart(4)}  ` +
      `${f(avg(bs, 'flipShare'), 1).padStart(5)}  ${f(avg(bs, 'bankMeanDeg'), 1).padStart(5)}  ` +
      `${f(avg(bs, 'bankP90Deg'), 1).padStart(5)}  ${f(avg(bs, 'brakeMean')).padStart(5)}  ` +
      `${f(avg(bs, 'brakeP95')).padStart(5)}  ` +
      `${f(avg(bs, 'snP10')).padStart(4)}/${f(avg(bs, 'snP50'))}/${f(avg(bs, 'snP90'))}   ` +
      `${f(avg(bs, 'burstPct'), 2).padStart(5)}   ` +
      `${f(avg(bs, 'mphMean'), 1)}/${f(avg(bs, 'mphP99'), 1)}/${f(avg(bs, 'mphMax'), 1)}`);
  });

  if (runs.errors && runs.errors.length) {
    console.log(`\nconsole errors: ${runs.errors.length}`);
    runs.errors.slice(0, 5).forEach(e => console.log('  ! ' + e.slice(0, 160)));
  } else {
    console.log('\nconsole errors: 0');
  }
  if (!args.keep) { cleanVariants(); rebuildDist(); console.log('scratch variants removed (--keep to leave them)'); }
})().catch(e => { console.error(e.message); process.exit(1); });
