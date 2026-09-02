// usage: node montage.mjs <out.png> <shot_NN.png> <dir1> <dir2> ... (2-6 dirs) -> labelled grid of the sky band
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire('/opt/node22/lib/node_modules/playwright/package.json');
const { chromium } = require('playwright');
const [out, shot, ...dirs] = process.argv.slice(2);
const tiles = dirs.map(d => {
  const f = path.join(d, shot);
  const b64 = fs.readFileSync(f).toString('base64');
  let label = path.basename(d);
  try { const r = JSON.parse(fs.readFileSync(path.join(d, 'result.json'), 'utf8')); const a = r.aggregate;
    label += `  sharp ${a.edgeSharpness.med.toFixed(2)}  halo ${a.haloFrac.med.toFixed(2)}  pol ${a.polarization.med.toFixed(2)}  nn ${a.nnMed.med.toFixed(1)}  r50 ${a.r50.med.toFixed(0)}`; } catch {}
  return { b64, label };
});
const cols = tiles.length <= 2 ? tiles.length : 2;
const html = `<style>body{margin:0;background:#111;font:13px monospace;color:#eee}.g{display:grid;grid-template-columns:repeat(${cols},640px);gap:4px}.t{position:relative;width:640px;height:260px;overflow:hidden}.t img{position:absolute;left:0;top:-75px;width:640px}.t span{position:absolute;left:4px;top:4px;background:rgba(0,0,0,.6);padding:2px 4px}</style><div class="g">` +
  tiles.map(t => `<div class="t"><img src="data:image/png;base64,${t.b64}"><span>${t.label}</span></div>`).join('') + '</div>';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: cols * 644, height: Math.ceil(tiles.length / cols) * 264 } });
await page.setContent(html);
await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log('wrote', out);
