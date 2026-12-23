/**
 * Expo config plugin: Android live wallpaper for the Starlings murmuration.
 *
 * Wires up everything needed to offer "Set as live wallpaper" on Android:
 *   1. Registers StarlingsWallpaperService in AndroidManifest (+ live_wallpaper feature).
 *   2. Registers LiveWallpaperPackage in MainApplication.
 *   3. Copies the Kotlin sources, the wallpaper xml, and the HTML/PNG assets into the
 *      generated android/ project. The wallpaper engine runs without a React context, so it
 *      loads the HTML directly from android assets (file:///android_asset/...).
 *
 * The native package name is resolved from the actual generated MainApplication.kt so the code
 * always lands in the right package regardless of any app.json package drift.
 */
const {
  withAndroidManifest,
  withMainApplication,
  withDangerousMod,
} = require('@expo/config-plugins');
const fs = require('fs');
const path = require('path');
const { applyVersionToHtml } = require('../scripts/version');

const TEMPLATE_DIR = path.join(__dirname, 'android');
const KOTLIN_FILES = [
  'StarlingsWallpaperService.kt',
  'LiveWallpaperModule.kt',
  'LiveWallpaperPackage.kt',
];
const HTML_FILE = 'starlings_gpu.html';
// Background images sit next to the HTML and are auto-discovered, so adding a new
// background option doesn't require editing this plugin. App icons/splash are excluded.
const IMAGE_EXTS = ['.webp', '.png', '.jpg', '.jpeg', '.gif'];
const SERVICE_NAME = '.StarlingsWallpaperService';

// Locally vendored copies of the CDN scripts (populate with `npm run vendor`).
const VENDOR_DIR_NAME = 'vendor';
// The HTML now ships referencing these local `vendor/<file>` paths directly (the web build serves
// them too, via scripts/sync-public.js), so the app runs fully offline without any rewriting. These
// rules are a backstop: if a stray third-party CDN URL is ever reintroduced into the HTML, it is
// rewritten to the local copy here so the android_asset build stays offline-capable.
const VENDOR_REWRITES = [
  [/https?:\/\/cdnjs\.cloudflare\.com\/[^"']*?three\.min\.js/g, 'vendor/three.min.js'],
  [/https?:\/\/unpkg\.com\/three@[^"']*?Reflector\.js/g, 'vendor/Reflector.js'],
  [/https?:\/\/cdn\.jsdelivr\.net\/[^"']*?GPUComputationRenderer\.js/g, 'vendor/GPUComputationRenderer.js'],
];

/** Basenames of images used as app icon/splash/favicon — excluded from wallpaper assets. */
function iconBasenames(config) {
  const fields = [
    config.icon,
    config.splash && config.splash.image,
    config.android &&
      config.android.adaptiveIcon &&
      config.android.adaptiveIcon.foregroundImage,
    config.web && config.web.favicon,
  ];
  return new Set(fields.filter(Boolean).map((p) => path.basename(p)));
}

/** Locate the directory containing the generated MainApplication.kt and derive its package. */
function findMainApplication(platformRoot) {
  const base = path.join(platformRoot, 'app', 'src', 'main', 'java');
  let result = null;
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name === 'MainApplication.kt') {
        const pkg = path.relative(base, dir).split(path.sep).join('.');
        result = { dir, pkg };
      }
    }
  };
  if (fs.existsSync(base)) walk(base);
  return result;
}

// 1. Register the WallpaperService and declare the live_wallpaper feature.
const withManifest = (config) =>
  withAndroidManifest(config, (cfg) => {
    const manifest = cfg.modResults.manifest;
    const app = manifest.application[0];

    manifest['uses-feature'] = manifest['uses-feature'] || [];
    if (
      !manifest['uses-feature'].some(
        (f) => f.$ && f.$['android:name'] === 'android.software.live_wallpaper'
      )
    ) {
      manifest['uses-feature'].push({
        $: {
          'android:name': 'android.software.live_wallpaper',
          'android:required': 'false',
        },
      });
    }

    app.service = app.service || [];
    if (
      !app.service.some((s) => s.$ && s.$['android:name'] === SERVICE_NAME)
    ) {
      app.service.push({
        $: {
          'android:name': SERVICE_NAME,
          'android:label': '@string/app_name',
          'android:permission': 'android.permission.BIND_WALLPAPER',
          'android:exported': 'true',
        },
        'intent-filter': [
          {
            action: [
              {
                $: {
                  'android:name': 'android.service.wallpaper.WallpaperService',
                },
              },
            ],
          },
        ],
        'meta-data': [
          {
            $: {
              'android:name': 'android.service.wallpaper',
              'android:resource': '@xml/starlings_wallpaper',
            },
          },
        ],
      });
    }
    return cfg;
  });

// 2. Register the React package (same Kotlin package as MainApplication, so no import needed).
// The template's MainApplication.kt changes between Expo SDKs, so each shape it has had is an
// anchor of its own: [the text to find, what to put in its place]. A template none of them
// matches stops the prebuild. It used to be skipped in silence, and after the SDK 58 upgrade the
// app built and ran with no LiveWallpaper module, so no "set as live wallpaper" button.
const PACKAGE_ANCHORS = [
  // SDK 58: packageList = PackageList(this).packages.apply { ... }
  [
    /PackageList\(this\)\.packages\.apply \{/,
    (m) => `${m}\n          add(LiveWallpaperPackage())`,
  ],
  // Up to SDK 57: val packages = PackageList(this).packages
  [
    /val packages = PackageList\(this\)\.packages/,
    (m) => `${m}\n            packages.add(LiveWallpaperPackage())`,
  ],
];

const withPackageRegistration = (config) =>
  withMainApplication(config, (cfg) => {
    const contents = cfg.modResults.contents;
    if (contents.includes('LiveWallpaperPackage()')) return cfg; // already registered
    const anchor = PACKAGE_ANCHORS.find(([pattern]) => pattern.test(contents));
    if (!anchor) {
      throw new Error(
        '[withLiveWallpaper] No known anchor in MainApplication.kt to register LiveWallpaperPackage. ' +
          'The Expo template has changed: add its new shape to PACKAGE_ANCHORS.'
      );
    }
    cfg.modResults.contents = contents.replace(anchor[0], anchor[1]);
    return cfg;
  });

// 3. Copy Kotlin sources, the wallpaper xml, and the HTML/PNG assets.
const withNativeFiles = (config) =>
  withDangerousMod(config, [
    'android',
    (cfg) => {
      const platformRoot = cfg.modRequest.platformProjectRoot;
      const projectRoot = cfg.modRequest.projectRoot;

      const main = findMainApplication(platformRoot);
      if (!main) {
        throw new Error(
          '[withLiveWallpaper] Could not locate MainApplication.kt to resolve the Android package.'
        );
      }

      // Kotlin sources -> same package dir as MainApplication.
      for (const file of KOTLIN_FILES) {
        const source = fs
          .readFileSync(path.join(TEMPLATE_DIR, file), 'utf8')
          .replace(/__PACKAGE__/g, main.pkg);
        fs.writeFileSync(path.join(main.dir, file), source);
      }

      // res/xml/starlings_wallpaper.xml
      const xmlDir = path.join(platformRoot, 'app', 'src', 'main', 'res', 'xml');
      fs.mkdirSync(xmlDir, { recursive: true });
      fs.copyFileSync(
        path.join(TEMPLATE_DIR, 'starlings_wallpaper.xml'),
        path.join(xmlDir, 'starlings_wallpaper.xml')
      );

      // assets/ -> loaded directly by the wallpaper engine via file:///android_asset/.
      const assetsDir = path.join(platformRoot, 'app', 'src', 'main', 'assets');
      fs.mkdirSync(assetsDir, { recursive: true });

      // Copy the simulation HTML, rewriting its CDN <script> URLs to the locally
      // vendored copies so the wallpaper and app run offline.
      let html = fs.readFileSync(path.join(projectRoot, HTML_FILE), 'utf8');
      for (const [pattern, local] of VENDOR_REWRITES) {
        html = html.replace(pattern, local);
      }
      html = applyVersionToHtml(html);
      fs.writeFileSync(path.join(assetsDir, HTML_FILE), html);

      // Stage the vendored scripts next to the HTML (file:///android_asset/vendor/...).
      const vendorSrc = path.join(projectRoot, 'assets', VENDOR_DIR_NAME);
      if (fs.existsSync(vendorSrc)) {
        const vendorDest = path.join(assetsDir, VENDOR_DIR_NAME);
        fs.mkdirSync(vendorDest, { recursive: true });
        for (const name of fs.readdirSync(vendorSrc)) {
          const src = path.join(vendorSrc, name);
          if (fs.statSync(src).isFile()) {
            fs.copyFileSync(src, path.join(vendorDest, name));
          }
        }
      } else {
        console.warn(
          '[withLiveWallpaper] assets/vendor not found — run "npm run vendor". The app will not run offline.'
        );
      }

      // Auto-copy background images sitting next to the HTML (excluding app icons),
      // so new background options are picked up on every build with no plugin edits.
      const icons = iconBasenames(cfg);
      for (const name of fs.readdirSync(projectRoot)) {
        if (
          IMAGE_EXTS.includes(path.extname(name).toLowerCase()) &&
          !icons.has(name)
        ) {
          fs.copyFileSync(
            path.join(projectRoot, name),
            path.join(assetsDir, name)
          );
        }
      }

      // The 3D backdrop: mirror assets/scene3d/ -> file:///android_asset/scene3d/, folders and
      // all (the packed Kinderdijk scene and its textures; see scripts/build-scene3d.js). The HTML
      // loads it as scene3d/<file>, like the web build's public/scene3d/.
      const scene3dDir = path.join(projectRoot, 'assets', 'scene3d');
      if (fs.existsSync(scene3dDir)) {
        const destScene3d = path.join(assetsDir, 'scene3d');
        fs.rmSync(destScene3d, { recursive: true, force: true });
        fs.cpSync(scene3dDir, destScene3d, { recursive: true });
      }

      // Drop-in icon folder: mirror assets/images/ -> file:///android_asset/images/ (all file
      // types, incl. .svg). The HTML references these as images/<file>; adding a file there is all
      // that's needed. (Matches the web build's public/images/ and iOS's cache images/.)
      const imagesDir = path.join(projectRoot, 'assets', 'images');
      if (fs.existsSync(imagesDir)) {
        const destImages = path.join(assetsDir, 'images');
        fs.mkdirSync(destImages, { recursive: true });
        for (const name of fs.readdirSync(imagesDir)) {
          const src = path.join(imagesDir, name);
          if (fs.statSync(src).isFile()) {
            fs.copyFileSync(src, path.join(destImages, name));
          }
        }
      }
      return cfg;
    },
  ]);

module.exports = (config) =>
  withNativeFiles(withPackageRegistration(withManifest(config)));
