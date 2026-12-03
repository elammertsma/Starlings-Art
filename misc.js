const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = '/home/user/Starlings-Art';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.css': 'text/css' };
const srv = http.createServer((q, r) => {
  let u = decodeURIComponent(q.url.split('?')[0]); if (u.startsWith('/vendor/')) u = '/assets' + u;
  fs.readFile(path.join(ROOT, u), (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); r.end(d); } });
}).listen(0, async () => {
  const port = srv.address().port;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: 960, height: 540 } });
  // WebGL refused on the first two loads after a loss, as a browser that has blocked the page would.
  await ctx.addInitScript(() => {
    const k = '__blocked'; const left = parseInt(sessionStorage.getItem(k) || '0', 10);
    if (left > 0) { sessionStorage.setItem(k, String(left - 1)); const g = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; }
  });
  const pg = await ctx.newPage();
  const T0 = Date.now(); const ts = () => ((Date.now() - T0) / 1000).toFixed(0) + 's';
  pg.on('console', m => { const t = m.text(); if (/Starlings\]|Crash|Error creating/i.test(t)) console.log(ts(), '[page]', t.slice(0, 200)); });
  pg.on('pageerror', e => console.log(ts(), '[pageerror]', String(e).slice(0, 300)));
  pg.on('framenavigated', f => { if (f === pg.mainFrame()) console.log(ts(), '[nav]'); });
  await pg.goto(`http://localhost:${port}/starlings_gpu.html?probe=0`);
  const state = () => pg.evaluate(() => ({ birds: Math.round(smoothActiveBoids), lost: renderer.getContext().isContextLost(), q: QUALITY, n: gpuLoss && gpuLoss.n, retry: sessionStorage.getItem('starlings_gpu_retry'), msg: document.getElementById('fps-counter').innerText.slice(0, 60) })).catch(e => ({ err: String(e).slice(0, 90) }));
  await pg.waitForTimeout(6000);
  await pg.evaluate(() => { sessionStorage.setItem('__blocked', '2'); renderer.getContext().getExtension('WEBGL_lose_context').loseContext(); });
  for (const w of [8, 6, 16, 6]) { await pg.waitForTimeout(w * 1000); console.log(ts(), JSON.stringify(await state())); }
  await pg.waitForTimeout(62000);
  console.log(ts(), 'after a stable minute:', JSON.stringify(await state()), await pg.evaluate(() => localStorage.getItem('starlings_gpu_loss')));
  await b.close(); srv.close();
});
