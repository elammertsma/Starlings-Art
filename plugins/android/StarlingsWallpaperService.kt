package __PACKAGE__

import android.app.Presentation
import android.content.Context
import android.content.SharedPreferences
import android.hardware.display.DisplayManager
import android.hardware.display.VirtualDisplay
import android.os.Handler
import android.os.Looper
import android.service.wallpaper.WallpaperService
import android.view.MotionEvent
import android.view.Surface
import android.view.SurfaceHolder
import android.view.View
import android.webkit.WebView

/**
 * Live wallpaper that renders the WebGL murmuration ([starlings_gpu.html]).
 *
 * A WebView cannot draw straight onto a wallpaper Surface with hardware acceleration, so we
 * render it into a [VirtualDisplay] backed by the wallpaper Surface and host it in a
 * [Presentation]. This keeps WebGL GPU-accelerated. Touches from the home screen are forwarded
 * into the offscreen WebView so the birds keep reacting (predator interaction).
 *
 * Targets Android 10+ (API 29); the chooser button is hidden on older devices.
 */
class StarlingsWallpaperService : WallpaperService() {

    override fun onCreateEngine(): Engine = StarlingsEngine()

    inner class StarlingsEngine : Engine() {
        private val mainHandler = Handler(Looper.getMainLooper())
        private var virtualDisplay: VirtualDisplay? = null
        private var presentation: Presentation? = null
        private var webView: WebView? = null
        private val prefs by lazy { getSharedPreferences(PREFS, Context.MODE_PRIVATE) }

        // Re-setting the wallpaper from the app writes new bird-count/quality prefs but does NOT
        // recreate an already-running engine, so reload the WebView with the new params on change.
        // (Strong field reference required: SharedPreferences holds the listener only weakly.)
        private val prefsListener = SharedPreferences.OnSharedPreferenceChangeListener { _, key ->
            if (key == KEY_BIRDS || key == KEY_QUALITY) {
                mainHandler.post { webView?.loadUrl(buildUrl()) }
            }
        }

        override fun onCreate(surfaceHolder: SurfaceHolder) {
            super.onCreate(surfaceHolder)
            // Receive touch events so we can forward them to the WebView.
            setTouchEventsEnabled(true)
            prefs.registerOnSharedPreferenceChangeListener(prefsListener)
        }

        override fun onSurfaceChanged(holder: SurfaceHolder, format: Int, width: Int, height: Int) {
            super.onSurfaceChanged(holder, format, width, height)
            // Surface dimensions can change (e.g. rotation); rebuild the pipeline.
            tearDown()
            createPresentation(holder.surface, width, height)
        }

        override fun onSurfaceDestroyed(holder: SurfaceHolder) {
            tearDown()
            super.onSurfaceDestroyed(holder)
        }

        override fun onVisibilityChanged(visible: Boolean) {
            super.onVisibilityChanged(visible)
            // Pause rendering when the wallpaper is not visible to save battery.
            //
            // onPause()/onResume() suspends the WebView's compositor, which halts the
            // requestAnimationFrame loop. Toggling the view's visibility additionally flips the
            // page's Page Visibility API (document.hidden), so the simulation's own
            // visibilitychange handler engages: it explicitly cancels its rAF loop and, after a
            // long pause, resets the flock state to avoid birds "exploding" on resume. We change
            // visibility while the WebView is still processing (INVISIBLE before onPause, VISIBLE
            // after onResume) so those JS handlers are guaranteed to run.
            mainHandler.post {
                webView?.let { web ->
                    if (visible) {
                        web.onResume()
                        web.visibility = View.VISIBLE
                    } else {
                        web.visibility = View.INVISIBLE
                        web.onPause()
                    }
                }
            }
        }

        override fun onTouchEvent(event: MotionEvent) {
            super.onTouchEvent(event)
            // The WebView fills the VirtualDisplay at the wallpaper resolution, so coordinates
            // already line up. The HTML's existing touch listeners drive the predator.
            mainHandler.post { webView?.dispatchTouchEvent(event) }
        }

        override fun onDestroy() {
            prefs.unregisterOnSharedPreferenceChangeListener(prefsListener)
            tearDown()
            super.onDestroy()
        }

        private fun createPresentation(surface: Surface, width: Int, height: Int) {
            if (!surface.isValid || width <= 0 || height <= 0) return
            mainHandler.post {
                val displayManager =
                    getSystemService(Context.DISPLAY_SERVICE) as DisplayManager
                val density = resources.displayMetrics.densityDpi
                val display = displayManager.createVirtualDisplay(
                    "StarlingsWallpaper", width, height, density, surface,
                    DisplayManager.VIRTUAL_DISPLAY_FLAG_PRESENTATION
                ) ?: return@post
                virtualDisplay = display

                val web = WebView(this@StarlingsWallpaperService).apply {
                    settings.javaScriptEnabled = true
                    settings.domStorageEnabled = true
                    settings.mediaPlaybackRequiresUserGesture = false
                    @Suppress("SetJavaScriptEnabled")
                    settings.allowFileAccess = true
                    settings.allowFileAccessFromFileURLs = true
                    settings.allowUniversalAccessFromFileURLs = true
                    setBackgroundColor(0xFF000000.toInt())
                }
                webView = web

                val pres = Presentation(this@StarlingsWallpaperService, display.display).apply {
                    setContentView(web)
                }
                presentation = pres
                try {
                    pres.show()
                } catch (e: Exception) {
                    // BadTokenException etc. on unsupported configurations — fail quietly,
                    // the wallpaper simply won't render rather than crashing the host.
                    tearDown()
                    return@post
                }

                web.loadUrl(buildUrl())
            }
        }

        /** Asset URL for the current bird-count + quality prefs. */
        private fun buildUrl(): String {
            val birds = prefs.getInt(KEY_BIRDS, 0)
            val quality = prefs.getString(KEY_QUALITY, null)
            val birdsParam = if (birds > 0) "&birds=$birds" else ""
            val qualityParam = if (!quality.isNullOrEmpty()) "&quality=$quality" else ""
            return "file:///android_asset/starlings_gpu.html?wallpaper=1$birdsParam$qualityParam"
        }

        private fun tearDown() {
            mainHandler.post {
                presentation?.dismiss()
                presentation = null
                webView?.apply {
                    loadUrl("about:blank")
                    destroy()
                }
                webView = null
                virtualDisplay?.release()
                virtualDisplay = null
            }
        }
    }

    companion object {
        const val PREFS = "starlings_wallpaper"
        const val KEY_BIRDS = "bird_count"
        const val KEY_QUALITY = "quality_mode"
    }
}
