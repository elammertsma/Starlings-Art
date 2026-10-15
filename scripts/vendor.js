/**
 * Downloads the CDN scripts used by starlings_gpu.html into assets/vendor/
 * so the native app can run fully offline.
 *
 * Run once:  npm run vendor
 *
 * The app auto-detects the vendor files at build time.
 * If they are absent, the app falls back to loading scripts from CDN (requires
 * internet on first launch; cached by the WebView after that).
 */

const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const VENDOR_DIR = path.join(__dirname, '..', 'assets', 'vendor');

const FILES = [
  {
    url: 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
    name: 'three.min.js',
  },
  {
    url: 'https://unpkg.com/three@0.128.0/examples/js/objects/Reflector.js',
    name: 'Reflector.js',
  },
  {
    url: 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/misc/GPUComputationRenderer.js',
    name: 'GPUComputationRenderer.js',
  },
  // Lucide is no longer vendored either. The page used thirteen of its glyphs and paid
  // 309 KB of blocking script for them; those thirteen are now inline SVG in the HTML.
  // See THIRD-PARTY-NOTICES.md — the paths are still Lucide's work, under ISC.
  // Tailwind is no longer vendored as a runtime CDN script. Its utility classes are precompiled
  // into assets/vendor/tailwind.css (a ~9 KB static file) by `npm run build:css`. See tailwind.config.js.
];

function download(fileUrl, dest) {
  return new Promise((resolve, reject) => {
    const parsed = url.parse(fileUrl);
    const client = parsed.protocol === 'https:' ? https : http;

    const file = fs.createWriteStream(dest);
    const req = client.get(fileUrl, (res) => {
      // Follow redirects (unpkg/tailwind redirect, sometimes to a relative path).
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        file.close();
        fs.unlink(dest, () => {});
        // Resolve relative redirect targets (e.g. tailwind's "/3.4.17") against the
        // current URL so the next request has a full host.
        const next = new URL(res.headers.location, fileUrl).href;
        download(next, dest).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) {
        reject(new Error(`HTTP ${res.statusCode} for ${fileUrl}`));
        return;
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        const size = fs.statSync(dest).size;
        resolve(size);
      });
    });
    req.on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

(async () => {
  if (!fs.existsSync(VENDOR_DIR)) {
    fs.mkdirSync(VENDOR_DIR, { recursive: true });
  }

  let ok = 0;
  let fail = 0;
  for (const { url: fileUrl, name } of FILES) {
    const dest = path.join(VENDOR_DIR, name);
    process.stdout.write(`  Downloading ${name} … `);
    try {
      const bytes = await download(fileUrl, dest);
      console.log(`OK  (${(bytes / 1024).toFixed(0)} KB)`);
      ok++;
    } catch (err) {
      console.log(`FAILED — ${err.message}`);
      fail++;
    }
  }

  console.log(`\nVendor download complete: ${ok} OK, ${fail} failed.`);
  if (fail > 0) {
    console.log('Re-run "npm run vendor" to retry failed downloads.');
    process.exit(1);
  }

  console.log('All vendor files are in assets/vendor/ — rebuild the app to bundle them.');
})();
