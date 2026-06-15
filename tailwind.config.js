/**
 * Static build of the Tailwind utility classes used by starlings_gpu.html.
 *
 * This replaces the Tailwind Play CDN runtime (cdn.tailwindcss.com), which shipped
 * ~400 KB of JS and compiled the CSS in the browser on every load. The page's class
 * set is fixed, so we precompile it once into a small static stylesheet.
 *
 * Regenerate after changing classes in the HTML:  npm run build:css
 * Output: assets/vendor/tailwind.css (vendored like the other libraries).
 *
 * `content` scans the whole HTML file, including class names that appear inside the
 * inline <script> (e.g. the dynamically-built quality menu), so they are not purged.
 */
module.exports = {
  content: ['./starlings_gpu.html'],
  theme: { extend: {} },
  plugins: [],
};
