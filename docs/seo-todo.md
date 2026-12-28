# SEO & Social — Remaining Work

Tracking what's left to maximise search rankings (especially for *starling* / *starlings* /
*murmuration* / *murmurations*) and to make shared links look good.

## Already in place

The web site is now served as the simulation directly at the root (`dist/index.html`), so all
content lives on the URL search engines index. See [`web-deploy-and-seo`](../scripts/build-web.js)
and [`starlings_gpu.html`](../starlings_gpu.html):

- Keyword-focused `<title>` + meta description, Open Graph + Twitter Card tags, canonical, robots,
  theme-color, favicons.
- JSON-LD structured data (`WebSite`, `WebApplication`, `FAQPage`).
- Crawlable `sr-only` `<h1>` + lead paragraph, plus the long-form "How it works" tab. `/about` and `/privacy` are pages of their own.
- [`robots.txt`](../robots.txt) + [`sitemap.xml`](../sitemap.xml) served from the site root.

---

## Remaining

### 1. Social sharing image (the headline gap)
- [ ] Create a dedicated **1200×630** share image (`og-image.jpg` or `.png`), **< 300 KB**.
      The OG/Twitter tags currently point at `Kinderdijk.webp` (~3.8 MB; webp OG support is uneven
      across scrapers and it's slow to fetch).
- [ ] Make it a real frame of the murmuration over Kinderdijk (birds visible), ideally with a subtle
      title/logo overlay so link cards read well at a glance.
- [ ] Wire it up: drop the file in the repo root, add its filename to the copy list in
      [`scripts/build-web.js`](../scripts/build-web.js), and repoint `og:image`, `twitter:image`,
      and the JSON-LD `image` to `https://starlingsart.com/og-image.jpg`.
- [ ] Validate rendering with the Facebook Sharing Debugger, X (Twitter) Card Validator, and
      LinkedIn Post Inspector.

### 2. Search engine setup (do once, after the first live deploy)
- [ ] **Google Search Console**: verify the domain (DNS TXT preferred), submit `sitemap.xml`, and
      "Request indexing" for `/`.
- [ ] **Bing Webmaster Tools**: add the site (can import from Search Console) and submit the sitemap.
- [ ] Confirm `https://starlingsart.com/robots.txt` and `/sitemap.xml` resolve on the live site.
- [ ] Check `site:starlingsart.com` after ~1–2 weeks to confirm indexing.

### 3. Performance / Core Web Vitals (a ranking factor)
- [ ] Optimise the LCP image: `Kinderdijk.webp` (~3.8 MB) is the largest-contentful-paint element.
      Recompress/resize it; consider a smaller mobile variant and/or a tiny blurred placeholder.
- [ ] Trim `favicon.ico` (~265 KB is heavy for a favicon).
- [ ] Run PageSpeed Insights / Lighthouse on the deployed site and address findings.

### 4. Structured data & metadata polish
- [ ] Validate the JSON-LD with Google's Rich Results Test after deploy.
- [ ] (Optional) Add a web app manifest (`manifest.json`) for installability and a minor signal
      (apple-touch-icon is already referenced).
- [ ] (Optional) Add `sameAs` social-profile links to the `Person`/author in the JSON-LD to
      strengthen E-E-A-T.

### 5. Content & authority (longer-term, the hard part)
- [ ] Head terms like "starling murmuration" are competitive (Wikipedia, RSPB, etc.). The single
      immersive page can win long-tail queries ("starling murmuration simulation", "3D murmuration
      WebGL") but climbing for head terms needs real article pages (e.g. "What is a murmuration?",
      "The science of starling flocking") and inbound links.
- [ ] (Optional) Dutch-language variant to capture "spreeuwenzwerm" (low competition); add `hreflang`
      if pursued.
- [x] Promote `/about` from a JS modal state (canonical → `/`) to a distinct,
      server-delivered content page so it can rank on its own. Done in 0.80.0.

### 6. Housekeeping (from the root-serving changeover)
- [ ] Update [`docs/commands.md`](commands.md): `npm run web` now builds `dist/` and serves it at
      `localhost:8080` (was `localhost:8081` via Expo); `npm run build:web` now assembles `dist/` via
      `scripts/build-web.js` (was `expo export`).
- [ ] Refresh `sitemap.xml` `<lastmod>` on significant content changes — or auto-generate it in
      `scripts/build-web.js`.
