#!/usr/bin/env node
/**
 * Draws the bird in chosen poses, from the SHIPPED mesh and the SHIPPED pose maths.
 *
 *   node tools/render-poses.js                          # one wingbeat, frontal + angled
 *   node tools/render-poses.js --set=flight             # glide / fast glide / dive / flare / bank
 *   node tools/render-poses.js --views=top,side,front   # any of front, top, side, angled
 *   node tools/render-poses.js --out=temp/wing.svg --png=temp/wing.png
 *
 * Add a set below when you need to see something new - that is the point of this tool.
 */
const path = require('path');
const { meshTriangles, constants } = require('./lib/sim-source');
const { poseAt, posedTriangles } = require('./lib/pose-model');
const { grid, writeFigure } = require('./lib/draw');

const args = Object.fromEntries(process.argv.slice(2)
  .filter(a => a.startsWith('--'))
  .map(a => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
if (args.help) { console.log(require('fs').readFileSync(__filename, 'utf8').split('*/')[0]); process.exit(0); }

const C = constants();
const mesh = meshTriangles();
const deg = r => (r * 180 / Math.PI);

/** One full wingbeat, sampled at the five moments that define its shape. */
function wingbeatSet() {
  const M = [
    [-Math.PI / 2,        '1 · bottom reversal',  'wing straight, plunged low'],
    [0,                   '2 · mid-upstroke',     'arm rising, hand droops behind it'],
    [Math.PI / 2,         '3 · top reversal',     'raised V, ~4/5 extended, still opening'],
    [Math.PI / 2 + 0.55,  '4 · early downstroke', 'fully extended, angled up; tip whips past the arm'],
    [Math.PI,             '5 · mid-downstroke',   'locked straight - the force stroke'],
  ];
  return M.map(([th, title, note]) => {
    const P = poseAt(th);
    const arm = P.beat * (C.FLAP_ARM_UP_DEG + C.FLAP_ARM_DOWN_DEG) / 2
              + P.flapAmp * (C.FLAP_ARM_UP_DEG - C.FLAP_ARM_DOWN_DEG) / 2;
    return { title, note,
      detail: `arm ${arm >= 0 ? '+' : ''}${arm.toFixed(0)}°  ·  hinge ${deg(P.hinge) >= 0 ? '+' : ''}${deg(P.hinge).toFixed(0)}°  ·  flex ${P.wFlex.toFixed(2)}`,
      tris: posedTriangles(mesh, P) };
  });
}

/** The flight-mode poses, with the beat held at mid-downstroke so the shape is legible. */
function flightSet() {
  const base = poseAt(Math.PI);   // wings level, no beat displacement
  const S = [
    [{},                                  'Glide (slow)',   'full spread'],
    [{ wFold: 0.5 },                      'Fast glide',     'hand swept, tail narrowing'],
    [{ wFold: 1 },                        'Dive / deep fold', 'span ~0.72, tail a spike'],
    [{ wFlare: 1 },                       'Flare / brake',  'wrists forward, tail fanned'],
    [{ asym: 1 },                         'Banked turn',    'outer wing forward, inner back'],
  ];
  return S.map(([w, title, note]) => ({
    title, note,
    detail: Object.entries(w).map(([k, v]) => `${k} ${v}`).join(' · ') || 'all weights 0',
    tris: posedTriangles(mesh, { ...base, wFlex: 0, ...w }),
  }));
}

const set = args.set || 'wingbeat';
const cases = set === 'flight' ? flightSet() : wingbeatSet();
const views = String(args.views || 'front,angled').split(',');
const out = args.out || path.join('temp', `poses-${set}.svg`);
const png = args.png || out.replace(/\.svg$/, '.png');

const fig = grid({
  cases, views,
  title: set === 'flight' ? 'Flight poses' : 'One wingbeat, five moments',
  subtitle: 'Shipped mesh and shipped pose maths, replayed by tools/lib/pose-model.js.',
});
writeFigure(out, fig, { png });
console.log(`wrote ${out}  and  ${png}   (${fig.width}x${fig.height})`);
for (const c of cases) console.log('  ' + c.title.padEnd(26) + (c.detail || ''));
