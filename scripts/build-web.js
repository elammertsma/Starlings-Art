/**
 * Builds the public website into dist/ for Firebase Hosting.
 *
 * The site IS the simulation: starlings_gpu.html is served directly as the site root
 * (dist/index.html) — no Expo/React web shell and no <iframe>. This keeps all page
 * content, plus the SEO markup in the HTML <head> and the crawlable "About" prose,
 * on the actual URL search engines index (https://starlingsart.com/), and drops the
 * unused ~1 MB react-native-web bundle from the web payload (faster first paint).
 *
 * The native iOS/Android apps are unaffected: App.tsx loads starlings_gpu.html from
 * bundled assets, never from this web build. (App.web.tsx / `expo start --web` still
 * work for quick local dev; they just aren't the production web build anymore.)
 *
 * Pipeline — `npm run build:web`:
 *   1. prebuild:web (npm hook) runs build:css + version + sync-public, regenerating
 *      public/ with the version-stamped HTML, the scene photos, images/ and vendor/.
 *   2. this script assembles dist/ from public/ + a few root files (favicon, icon,
 *      robots.txt, sitemap.xml), and writes /about and /privacy as pages of their own.
 * Then deploy with `firebase deploy --only hosting`.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');
const DIST = path.join(ROOT, 'dist');

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else if (entry.isFile()) fs.copyFileSync(s, d);
  }
}

if (!fs.existsSync(PUBLIC)) {
  console.error('  build-web: public/ is missing. Run "npm run sync" first (prebuild:web does this).');
  process.exit(1);
}

// Start from a clean dist/ so stale artifacts (old Expo _expo bundle, Kinderdijk.png) don't linger.
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

// Copy every generated web asset from public/ (the scene photos, vendor/, images/) into dist/,
// EXCEPT the HTML — that becomes index.html below, so the simulation is the root document.
for (const entry of fs.readdirSync(PUBLIC, { withFileTypes: true })) {
  if (entry.name === 'starlings_gpu.html') continue;
  const s = path.join(PUBLIC, entry.name);
  const d = path.join(DIST, entry.name);
  if (entry.isDirectory()) copyDir(s, d);
  else if (entry.isFile()) fs.copyFileSync(s, d);
}

// The simulation HTML (already version-stamped by sync-public) becomes the site root, without the
// parts only the app needs: the Privacy Policy dialog, which is a page of its own here.
const html = fs.readFileSync(path.join(PUBLIC, 'starlings_gpu.html'), 'utf8');
const appOnly = / *<!-- app-only:start -->[\s\S]*?<!-- app-only:end -->\n/g;
if (!appOnly.test(html)) throw new Error('build-web: no app-only markers in starlings_gpu.html');
fs.writeFileSync(path.join(DIST, 'index.html'), html.replace(appOnly, ''));

// /about and /privacy: plain pages without the simulation, so that search engines have something
// to index at those addresses. The text the app shows too (how the simulation works, the sources,
// the policy) is copied from between the page: markers in starlings_gpu.html; the rest is in web/.
// Firebase serves about.html at /about (cleanUrls in firebase.json). Keep them files, not folders
// with an index.html: those answer at /about/, which Cloudflare refuses.
const WEB = path.join(ROOT, 'web');
const read = (name) => fs.readFileSync(path.join(WEB, name), 'utf8');
function section(name) {
  const m = html.match(new RegExp(`<!-- page:${name}:start -->\\n([\\s\\S]*?)\\s*<!-- page:${name}:end -->`));
  if (!m) throw new Error(`build-web: no page:${name} markers in starlings_gpu.html`);
  return m[1];
}
function fill(template, values) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!(key in values)) throw new Error(`build-web: nothing to put in {{${key}}}`);
    return values[key];
  });
}
function writePage(name, values) {
  const page = fill(read('page.html'), { path: `/${name}`, head: '', ...values });
  fs.writeFileSync(path.join(DIST, `${name}.html`), page);
}

const ABOUT_HEADING = 'How starling murmurations work';
const ABOUT_DESCRIPTION = 'What a starling murmuration is, why starlings do it, when you can see one, ' +
  'and how a flock of up to 100,000 birds is simulated in your browser. With sources.';
const sources = section('sources');
const articleData = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: ABOUT_HEADING,
  description: ABOUT_DESCRIPTION,
  url: 'https://starlingsart.com/about',
  image: 'https://starlingsart.com/scene3d/about-murmuration.jpg',
  inLanguage: 'en',
  datePublished: '2026-12-28',
  author: { '@type': 'Person', name: 'Eric Lammertsma', url: 'https://www.unleashing.tech' },
  isPartOf: { '@id': 'https://starlingsart.com/#website' },
  citation: [...sources.matchAll(/<li>[^<]*<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g)]
    .map(([, url, name]) => ({ '@type': 'ScholarlyArticle', name, url })),
};
writePage('about', {
  title: 'How Starling Murmurations Work | Starlings Art',
  heading: ABOUT_HEADING,
  description: ABOUT_DESCRIPTION,
  head: `    <script type="application/ld+json">\n${JSON.stringify(articleData, null, 2)}\n    </script>`,
  body: fill(read('about.html'), {
    how: section('how'),
    sources: sources.replace(/(<\/?)h(\d)>/g, (_, tag, n) => `${tag}h${n - 1}>`),
  }),
});
writePage('privacy', {
  title: 'Privacy Policy | Starlings Art',
  heading: 'Privacy Policy',
  description: 'What the Starlings website and app do and do not collect. No accounts, no ads, no cookies.',
  body: section('privacy').replace(/(<\/?)h3>/g, '$1h2>'),
});
// In scene3d/ because Cloudflare lets that folder through and refuses other new paths.
fs.copyFileSync(path.join(WEB, 'about-murmuration.jpg'), path.join(DIST, 'scene3d', 'about-murmuration.jpg'));

// Static SEO + branding files served straight from the root. Firebase serves real files
// before applying the catch-all rewrite, so these are reachable at /favicon.ico, /robots.txt, etc.
for (const name of ['favicon.ico', 'Starlings_icon_512.png', 'robots.txt', 'sitemap.xml']) {
  const src = path.join(ROOT, name);
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(DIST, name));
  else console.warn(`  build-web: WARNING missing ${name} (skipped)`);
}

console.log('  build-web: dist/ assembled — index.html = simulation, about.html, privacy.html, plus assets, icons, robots.txt, sitemap.xml.');
