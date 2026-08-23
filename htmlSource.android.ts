/**
 * Android: the simulation is already on disk before the app starts.
 *
 * plugins/withLiveWallpaper.js stages the HTML, the vendored libraries, the drop-in
 * icons and the background photo into android/app/src/main/assets at prebuild time,
 * so they ship inside the APK as android_asset and load with no network access, no
 * unpacking step and no INTERNET permission. The live wallpaper service — which runs
 * without a React context — reads the exact same files.
 *
 * This module therefore does no work: it just names the file. Critically, it also
 * contains no asset `require()` calls, which is what keeps Metro from packing a
 * second copy of all those files into the Android bundle. See htmlSource.d.ts.
 */

const ANDROID_ASSET_HTML = 'file:///android_asset/starlings_gpu.html';

export async function prepareHtml(): Promise<string> {
  return ANDROID_ASSET_HTML;
}
