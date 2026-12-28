/**
 * Tiny static server for previewing the production web build (dist/) locally.
 *
 * Mirrors Firebase Hosting: real files are served as-is; any unknown path falls back
 * to index.html (Firebase's `** -> /index.html` rewrite). /about and /privacy are
 * about.html and privacy.html, as with Firebase's cleanUrls.
 *
 * Used by `npm run web` (which builds dist/ first). Override the port with PORT=xxxx.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const DIST = path.join(__dirname, '..', 'dist');
const PORT = Number(process.env.PORT) || 8080;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
  '.json': 'application/json',
};

if (!fs.existsSync(path.join(DIST, 'index.html'))) {
  console.error('  serve-web: dist/ not built yet. Run "npm run build:web" first.');
  process.exit(1);
}

http
  .createServer((req, res) => {
    const urlPath = decodeURIComponent(req.url.split('?')[0]);
    const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
    let file = path.join(DIST, rel);
    if (!path.extname(file) && fs.existsSync(`${file}.html`)) file += '.html';
    // Serve real files inside dist/ only; anything else (including "../" escapes) gets
    // index.html, the catch-all rewrite behaviour.
    if (!file.startsWith(DIST + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      file = path.join(DIST, 'index.html');
    }
    fs.readFile(file, (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end('500 ' + err.code);
        return;
      }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
      res.end(data);
    });
  })
  .listen(PORT, 'localhost', () => {
    console.log(`  serve-web: serving dist/ at http://localhost:${PORT}  (Ctrl+C to stop)`);
  });
