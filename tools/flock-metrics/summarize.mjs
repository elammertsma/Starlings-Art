// Print a comparison table over results/<group>/*/result.json
import fs from 'node:fs';
import path from 'node:path';
const group = process.argv[2] || 'b2000';
const dir = path.join(path.dirname(new URL(import.meta.url).pathname), 'results', group);
const rows = [];
for (const v of fs.readdirSync(dir)) {
  const f = path.join(dir, v, 'result.json');
  if (!fs.existsSync(f)) continue;
  const r = JSON.parse(fs.readFileSync(f, 'utf8'));
  const a = r.aggregate;
  const g = (k, d = 3) => a[k] ? a[k].med.toFixed(d) : '-';
  const iqr = (k, d = 3) => a[k] ? `${a[k].p25.toFixed(d)}-${a[k].p75.toFixed(d)}` : '-';
  rows.push({
    variant: v,
    sharp: g('edgeSharpness'), sharpIQR: iqr('edgeSharpness'), floor: g('edgeFloor'),
    edgeSp: a.edgeWidth && a.nn2Med ? (a.edgeWidth.med / a.nn2Med.med).toFixed(2) : '-',
    halo: g('haloFrac'), loose: g('looseFrac'), bdr: g('borderDensityRatio', 2), rough: g('roughness', 2),
    nnMed: g('nnMed', 2), nnP10: g('nnP10', 2), nnR50: g('nnOverR50'), r50: g('r50', 1), R50px: g('R50', 0),
    pol: g('polarization'), polStd: a.polarizationStd.toFixed(3), locAli: g('localAlignment'),
    comps: g('components', 1), stray: g('strayFrac'), speedN: g('speedNormP50', 2), asp: g('aspect2D', 2), aspStd: a.aspect2DStd.toFixed(2),
    onScr: g('onScreen', 2), wall: r.wallSec.toFixed(0),
  });
}
rows.sort((x, y) => +x.sharp - +y.sharp);
const cols = Object.keys(rows[0] || {});
const w = cols.map(c => Math.max(c.length, ...rows.map(r => String(r[c]).length)));
console.log(cols.map((c, i) => c.padEnd(w[i])).join('  '));
for (const r of rows) console.log(cols.map((c, i) => String(r[c]).padEnd(w[i])).join('  '));
console.log('\nsharp = (R20-R80)/R50 of the screen-space density (lower = crisper; floor = value a hard edge would give at this blur)');
console.log('edgeSp = edge width in median 2D neighbour spacings; halo/loose = fraction of birds below 20% / 50% of interior density');
console.log('bdr = border/interior density ratio (real flocks > 1); comps = sub-flocks >= 2% of birds; stray = birds with NN > 3x median');
