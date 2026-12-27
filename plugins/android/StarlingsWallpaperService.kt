package __PACKAGE__

import android.annotation.SuppressLint
import android.app.Presentation
import android.content.Context
import android.content.SharedPreferences
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.hardware.display.DisplayManager
import android.hardware.display.VirtualDisplay
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.os.PowerManager
import android.service.wallpaper.WallpaperService
import android.view.MotionEvent
import android.view.PixelCopy
import android.view.SurfaceHolder
import android.view.View
import android.view.ViewGroup
import android.webkit.JavascriptInterface
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.ImageView
import java.io.File
import java.util.concurrent.CopyOnWriteArrayList
import java.util.concurrent.Executors

/**
 * Live wallpaper that renders the WebGL murmuration ([starlings_gpu.html]).
 *
 * A WebView cannot draw straight onto a wallpaper Surface with hardware acceleration, so we
 * render it into a [VirtualDisplay] backed by the wallpaper Surface and host it in a
 * [Presentation]. This keeps WebGL GPU-accelerated. Touches from the home screen are forwarded
 * into the offscreen WebView so the birds keep reacting (predator interaction).
 *
 * ## Being idle when hidden
 *
 * A wallpaper is invisible most of its life - screen off, or any app covering the launcher - and
 * what it is hiding here is a GPGPU flock simulation plus an eight-pass render stack. Genuinely
 * stopping is therefore the whole battery story, and three independent things do it, because any
 * one of them failing on some device would otherwise leave the simulation running at full rate
 * behind a black screen:
 *
 *  1. **The page stops itself.** [WebView.onPause] is documented as best-effort and explicitly
 *     does NOT stop JavaScript, and a WebView rendered onto a wallpaper surface does not reliably
 *     fire the page's own `visibilitychange`. So we tell the page directly - it cancels its
 *     requestAnimationFrame loop and the compute passes stop with it.
 *  2. **The virtual display loses its Surface.** With nothing to present to it is no longer a
 *     vsync target, so nothing can drive a frame even if the page were still animating.
 *  3. **The pipeline is destroyed after [IDLE_TEARDOWN_MS] hidden**, so a long absence costs
 *     nothing at all, not even retained GPU memory.
 *
 * `WebView.pauseTimers()` looks like the obvious fourth, and is deliberately not used: it is
 * documented as process-global, and the wallpaper shares its process with the app's own WebView,
 * so pausing timers the moment the user opens Starlings would freeze the app they just opened.
 *
 * ## Its last picture, while it loads
 *
 * The page takes seconds to load, and does so again after a long absence, a change of battery
 * saver and every restart of the phone. So the wallpaper keeps a picture of what it last showed
 * ([keepPicture], each time it goes out of view), and lays it over the page while the page loads
 * ([showCover]). The page starts under it with its whole flock (`?cover=1`), says when that is
 * flying ([PageHost]), and the picture fades out over it. A picture is only ever shown for the
 * settings and the size it was taken with, so new settings load as they always did.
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

        /** The last picture, over the page while it loads; null when there is none to show. */
        private var cover: ImageView? = null

        /** Which load of the page is the current one: a page's word counts only for its own. */
        private var loadId = 0

        /** Whether the current page has said that its whole flock is flying. See [PageHost]. */
        private var pageLive = false

        /** What the loaded page shows, as the name of its picture. See [pictureName]. */
        private var loadedPicture = ""

        /** Last size the system reported for our surface, built or not. */
        private var lastWidth = 0
        private var lastHeight = 0

        /** Size the live pipeline was built for; a change means the display has to be rebuilt. */
        private var builtWidth = 0
        private var builtHeight = 0

        /** When this engine last went out of view; 0 while visible. See [evictSurplusPipelines]. */
        private var hiddenSince = 0L

        private val prefs by lazy { getSharedPreferences(PREFS, Context.MODE_PRIVATE) }
        private var pendingReload = false

        /** Whether the document currently loaded was built for power save. See [buildUrl]. */
        private var loadedPowerSave = false
        private var thermalListener: PowerManager.OnThermalStatusChangedListener? = null

        // Re-setting the wallpaper from the app writes new prefs but does NOT recreate an
        // already-running engine, so a running page has to pick the change up itself. A bird
        // count applies live; quality and scene are applied by a reload here (quality is
        // compiled into the GPGPU shaders at init; the page can switch a scene in place, but the
        // wallpaper's is changed from the app, out of its sight), so those are worth re-parsing
        // a 660 KB document and recompiling every shader for.
        private val applyPrefs = Runnable {
            val web = webView ?: return@Runnable
            val birds = prefs.getInt(KEY_BIRDS, 0)
            if (pendingReload || birds <= 0) {
                pendingReload = false
                loadPage()
            } else {
                web.evaluateJavascript(jsSetBirdCount(birds), null)
                loadedPicture = pictureName()
            }
        }

        // (Strong field reference required: SharedPreferences holds the listener only weakly.)
        private val prefsListener = SharedPreferences.OnSharedPreferenceChangeListener { _, key ->
            if (key != KEY_BIRDS && key != KEY_QUALITY && key != KEY_SPEED && key != KEY_SCENE) return@OnSharedPreferenceChangeListener
            // Quality, speed and scene all bake into the page at load - quality and scene compile
            // the shaders, speed sets the physics cadence - so they need the full reload, not a JS
            // call. A scene changed on its own, with the rest as they were, reloads too.
            if (key == KEY_QUALITY || key == KEY_SPEED || key == KEY_SCENE) pendingReload = true
            // The keys are written in one commit, which notifies once per changed key. Coalesce,
            // so setting the wallpaper again is one reload rather than a reload plus a stray call.
            mainHandler.removeCallbacks(applyPrefs)
            mainHandler.post(applyPrefs)
        }

        private val idleTeardown = Runnable { tearDown() }

        /** A page that never says it is live is shown as it is. */
        private val coverTimeout = Runnable { fadeCover() }

        override fun onCreate(surfaceHolder: SurfaceHolder) {
            super.onCreate(surfaceHolder)
            // Receive touch events so we can forward them to the WebView.
            setTouchEventsEnabled(true)
            // Nothing here reacts to home-screen scroll, so don't pay the IPC on every swipe.
            setOffsetNotificationsEnabled(false)
            prefs.registerOnSharedPreferenceChangeListener(prefsListener)
            watchThermalStatus()
            engines.add(this)
        }

        override fun onSurfaceChanged(holder: SurfaceHolder, format: Int, width: Int, height: Int) {
            super.onSurfaceChanged(holder, format, width, height)
            mainHandler.post {
                if (width <= 0 || height <= 0) return@post
                lastWidth = width
                lastHeight = height
                val display = virtualDisplay
                when {
                    // Nothing built yet. Build only if we are actually visible: a hidden engine
                    // that built here would render at full rate behind a black screen until its
                    // next visibility change - which, for the lock-screen engine, may be a long
                    // time coming.
                    display == null -> if (isVisible) createPipeline(width, height)

                    // Same geometry, different Surface. Launchers recreate the wallpaper surface
                    // across screen-off/on cycles, and rebuilding would re-parse the document and
                    // recompile every shader to end up showing the same thing; just re-point the
                    // display at the new Surface. (While hidden there is nothing to re-point -
                    // show() attaches whatever the current Surface is.)
                    width == builtWidth && height == builtHeight ->
                        if (isVisible) display.setSurface(holder.surface)

                    // A genuine size change (rotation, unfold): the pipeline is sized for the old
                    // one, so it does have to be rebuilt.
                    else -> {
                        tearDown()
                        if (isVisible) createPipeline(width, height)
                    }
                }
            }
        }

        override fun onSurfaceDestroyed(holder: SurfaceHolder) {
            mainHandler.post { tearDown() }
            super.onSurfaceDestroyed(holder)
        }

        override fun onVisibilityChanged(visible: Boolean) {
            super.onVisibilityChanged(visible)
            mainHandler.post { if (visible) show() else hide() }
        }

        override fun onTouchEvent(event: MotionEvent) {
            super.onTouchEvent(event)
            // The WebView fills the VirtualDisplay at the wallpaper resolution, so coordinates
            // already line up. The HTML's existing touch listeners drive the predator.
            mainHandler.post { if (isVisible) webView?.dispatchTouchEvent(event) }
        }

        override fun onDestroy() {
            engines.remove(this)
            prefs.unregisterOnSharedPreferenceChangeListener(prefsListener)
            unwatchThermalStatus()
            mainHandler.removeCallbacks(applyPrefs)
            mainHandler.post { tearDown() }
            super.onDestroy()
        }

        /** Coming back into view: rebuild if we were torn down, otherwise re-attach and resume. */
        private fun show() {
            mainHandler.removeCallbacks(idleTeardown)
            hiddenSince = 0L

            val web = webView
            if (web == null) {
                createPipeline(lastWidth, lastHeight)
            } else {
                val surface = surfaceHolder.surface
                // An invalid Surface means one is on its way: onSurfaceChanged will re-point us.
                if (surface != null && surface.isValid) virtualDisplay?.setSurface(surface)
                web.onResume()
                web.visibility = View.VISIBLE
                web.evaluateJavascript(jsSetVisible(true), null)
                web.invalidate()
            }
            // Battery saver may have come or gone while we were hidden.
            reloadIfPowerStateChanged()
            // Last, so ours is counted against the cap rather than added on top of it.
            evictSurplusPipelines()
        }

        /** Going out of view: stop the simulation, then take away anything that could drive it. */
        private fun hide() {
            hiddenSince = System.currentTimeMillis()
            // First, while the window still holds the last frame it drew.
            keepPicture()
            webView?.let { web ->
                // Order matters. The page has to be told while it is still able to run the script,
                // and it is the only one of these three that stops the simulation's own work
                // rather than merely stopping it reaching a screen.
                web.evaluateJavascript(jsSetVisible(false), null)
                web.visibility = View.INVISIBLE
                web.onPause()
            }
            if (virtualDisplay == null) return
            virtualDisplay?.setSurface(null)
            mainHandler.postDelayed(idleTeardown, IDLE_TEARDOWN_MS)
        }

        /**
         * Android runs one engine per wallpaper surface, so the home screen, the lock screen and
         * the chooser's preview can all exist at once - and each of ours is a full WebGL
         * simulation holding a GPU context. Hidden ones cost no power (see [hide]), so this is
         * about resident memory, not battery, and it deliberately does NOT evict on every
         * transition: the lock screen handing over to the home screen is the commonest thing that
         * happens to a wallpaper, and tearing the other one down there would put a page load and
         * a fade-in on every single unlock. Only the surplus above [MAX_LIVE_PIPELINES] goes, and
         * the longest-hidden one goes first.
         */
        private fun evictSurplusPipelines() {
            val live = engines.filter { it.virtualDisplay != null }
            if (live.size <= MAX_LIVE_PIPELINES) return
            live.filter { it !== this && !it.isVisible }
                .sortedBy { it.hiddenSince }
                .take(live.size - MAX_LIVE_PIPELINES)
                .forEach { it.tearDown() }
        }

        @SuppressLint("SetJavaScriptEnabled")
        private fun createPipeline(width: Int, height: Int) {
            if (virtualDisplay != null) return
            val surface = surfaceHolder.surface
            if (surface == null || !surface.isValid || width <= 0 || height <= 0) return

            val displayManager = getSystemService(Context.DISPLAY_SERVICE) as DisplayManager
            val density = resources.displayMetrics.densityDpi
            val display = displayManager.createVirtualDisplay(
                "StarlingsWallpaper", width, height, density, surface,
                DisplayManager.VIRTUAL_DISPLAY_FLAG_PRESENTATION
            ) ?: return
            virtualDisplay = display
            builtWidth = width
            builtHeight = height

            val web = WebView(this@StarlingsWallpaperService).apply {
                settings.javaScriptEnabled = true
                settings.domStorageEnabled = true
                settings.mediaPlaybackRequiresUserGesture = false
                settings.allowFileAccess = true
                settings.allowFileAccessFromFileURLs = true
                settings.allowUniversalAccessFromFileURLs = true
                setBackgroundColor(0xFF000000.toInt())
                addJavascriptInterface(PageHost(), "StarlingsHost")
                webViewClient = object : WebViewClient() {
                    override fun onPageFinished(view: WebView, url: String) {
                        // A document can finish loading after the engine has gone hidden (a first
                        // load, or a quality reload), and it starts out animating. Re-assert the
                        // state we are actually in so a fresh page never runs behind a black
                        // screen waiting for a visibility change that has already happened.
                        view.evaluateJavascript(
                            this@StarlingsEngine.jsSetVisible(this@StarlingsEngine.isVisible), null)
                    }
                }
            }
            webView = web

            val pres = Presentation(this@StarlingsWallpaperService, display.display).apply {
                // The page, with room above it for its last picture (see showCover).
                setContentView(FrameLayout(context).apply { addView(web) })
            }
            presentation = pres
            // A fresh build already reads the current prefs, so any quality or scene change is now
            // applied. Loaded before the window shows, so that its first frame has the picture.
            pendingReload = false
            loadPage()
            try {
                pres.show()
            } catch (e: Exception) {
                // BadTokenException etc. on unsupported configurations — fail quietly,
                // the wallpaper simply won't render rather than crashing the host.
                tearDown()
            }
        }

        /** Loads the page for the current prefs, behind the last picture of them if there is one. */
        private fun loadPage() {
            val web = webView ?: return
            loadId++
            pageLive = false
            loadedPicture = pictureName()
            web.loadUrl(buildUrl(showCover()))
        }

        /**
         * What the page calls as `StarlingsHost.live(load)`, once per load, when its whole flock is
         * flying. It comes in on a thread of the WebView's own. A page that was replaced meanwhile
         * names an older load, and is not listened to.
         */
        private inner class PageHost {
            @JavascriptInterface
            fun live(load: Int) {
                mainHandler.post {
                    if (load == loadId && webView != null) {
                        pageLive = true
                        fadeCover()
                    }
                }
            }
        }

        /**
         * The name of the picture of the current settings at the current size. Anything that
         * changes what the wallpaper looks like is in it, except battery saver: that comes and
         * goes by itself, and the page fades in over the picture either way.
         */
        private fun pictureName(): String {
            val settings = "${sceneName()}-${prefs.getString(KEY_QUALITY, null) ?: "auto"}" +
                "-${prefs.getInt(KEY_BIRDS, 0)}-${builtWidth}x$builtHeight"
            return settings.replace(NOT_IN_A_FILE_NAME, "_") + ".jpg"
        }

        /**
         * Keeps what the wallpaper shows as its last picture. Copied from the window rather than
         * asked of the page: the window has the finished frame already, photo, scene and birds in
         * one, where the page would have to draw it once more. Not before the page is live, when
         * the frame is half a start or the old picture itself. [then] runs once the copy is
         * taken, or at once where there is nothing to copy.
         */
        private fun keepPicture(then: (() -> Unit)? = null) {
            val window = presentation?.window
            if (!pageLive || window == null || builtWidth <= 0 || builtHeight <= 0) {
                then?.invoke()
                return
            }
            val picture = Bitmap.createBitmap(builtWidth, builtHeight, Bitmap.Config.ARGB_8888)
            val file = File(pictureDir(), loadedPicture)
            try {
                PixelCopy.request(window, picture, { result ->
                    if (result == PixelCopy.SUCCESS) {
                        lastPicture = file.name to picture
                        pictureWriter.execute { writePicture(picture, file) }
                    }
                    then?.invoke()
                }, mainHandler)
            } catch (e: IllegalArgumentException) {
                // The window has not drawn anything yet, or no longer has a surface.
                then?.invoke()
            }
        }

        private fun pictureDir() = File(noBackupFilesDir, "wallpaper_pictures")

        /**
         * Lays the last picture of the current settings over the page. True if there is one, or if
         * one is there already (a second reload before the first was done).
         */
        private fun showCover(): Boolean {
            mainHandler.removeCallbacks(coverTimeout)
            removeCover()
            val holder = webView?.parent as? FrameLayout ?: return false
            val file = File(pictureDir(), loadedPicture)
            // The one in memory is on its way to the file, which may not be there yet.
            val picture = lastPicture?.takeIf { it.first == file.name }?.second
                ?: BitmapFactory.decodeFile(file.path) ?: return false
            cover = ImageView(holder.context).apply {
                scaleType = ImageView.ScaleType.FIT_XY
                setImageBitmap(picture)
            }
            holder.addView(cover)
            mainHandler.postDelayed(coverTimeout, COVER_TIMEOUT_MS)
            return true
        }

        /** Fades the picture out over the page, which is flying under it by now. */
        private fun fadeCover() {
            mainHandler.removeCallbacks(coverTimeout)
            val view = cover ?: return
            view.animate().alpha(0f).setDuration(COVER_FADE_MS).withEndAction {
                if (cover === view) removeCover()
            }
        }

        private fun removeCover() {
            val view = cover ?: return
            cover = null
            view.animate().cancel()
            (view.parent as? ViewGroup)?.removeView(view)
        }

        /**
         * Battery saver, or thermal throttling the user can actually feel.
         *
         * SEVERE is the first level Android defines as affecting the user experience - MODERATE
         * is throttling the system expects nobody to notice, and backing off there would give up
         * fidelity for no reason. Neither of these reads needs a permission or a manifest entry.
         */
        private fun powerSaveActive(): Boolean {
            val pm = getSystemService(Context.POWER_SERVICE) as? PowerManager ?: return false
            if (pm.isPowerSaveMode) return true
            return Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q &&
                pm.currentThermalStatus >= PowerManager.THERMAL_STATUS_SEVERE
        }

        /**
         * Thermal status is the signal that actually tracks a hot phone, and it is free to watch:
         * the callback is rare and the registration costs nothing while nothing changes. Battery
         * saver is polled alongside it and on the way back into view ([show]), which is soon
         * enough - the wallpaper is hidden whenever the user is somewhere they could toggle it.
         */
        private fun watchThermalStatus() {
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) return
            val pm = getSystemService(Context.POWER_SERVICE) as? PowerManager ?: return
            val listener = PowerManager.OnThermalStatusChangedListener {
                mainHandler.post { reloadIfPowerStateChanged() }
            }
            thermalListener = listener
            pm.addThermalStatusListener(mainExecutor, listener)
        }

        private fun unwatchThermalStatus() {
            val listener = thermalListener ?: return
            thermalListener = null
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) return
            (getSystemService(Context.POWER_SERVICE) as? PowerManager)
                ?.removeThermalStatusListener(listener)
        }

        /**
         * The quality tier and the flock budget are both fixed at load - the tier's constants are
         * compiled into the GPGPU shaders - so a change of power state costs a reload. Only when
         * it genuinely flipped, and only while on screen: a hidden engine picks the new state up
         * from [buildUrl] when it is next shown or rebuilt.
         */
        private fun reloadIfPowerStateChanged() {
            if (!isVisible) return
            if (webView == null || powerSaveActive() == loadedPowerSave) return
            // What is on screen now is the picture to load behind.
            keepPicture {
                if (isVisible && powerSaveActive() != loadedPowerSave) loadPage()
            }
        }

        /**
         * The scene the wallpaper shows. No scene pref - a wallpaper set before scenes existed -
         * stays on the Kinderdijk it was set with ([SCENE_BEFORE_SCENES]), not the page's default.
         */
        private fun sceneName() = prefs.getString(KEY_SCENE, null) ?: SCENE_BEFORE_SCENES

        /**
         * Asset URL for the current bird-count + quality + speed + scene prefs, and the power state
         * it is built for - which it records in [loadedPowerSave], so a later change can be spotted.
         * The scene goes in only as a plain name; the page ignores one it does not know. [covered]
         * is whether the last picture lies over the page while it loads (see [showCover]), and
         * the load's number is what the page names in its answer (see [PageHost]).
         */
        private fun buildUrl(covered: Boolean): String {
            val birds = prefs.getInt(KEY_BIRDS, 0)
            val quality = prefs.getString(KEY_QUALITY, null)
            val speed = prefs.getFloat(KEY_SPEED, 0f)
            val scene = sceneName()
            val birdsParam = if (birds > 0) "&birds=$birds" else ""
            val qualityParam = if (!quality.isNullOrEmpty()) "&quality=$quality" else ""
            val speedParam = if (speed > 0f) "&speed=$speed" else ""
            val sceneParam = if (SCENE_NAME.matches(scene)) "&scene=$scene" else ""
            loadedPowerSave = powerSaveActive()
            val powerSaveParam = if (loadedPowerSave) "&powersave=1" else ""
            val coverParam = if (covered) "&cover=1" else ""
            return "file:///android_asset/starlings_gpu.html" +
                "?wallpaper=1$birdsParam$qualityParam$speedParam$sceneParam$powerSaveParam" +
                "$coverParam&load=$loadId"
        }

        // Guarded so they are harmless on a document that has not defined them yet (about:blank
        // between a teardown and the next load, or a page still parsing).
        private fun jsSetVisible(visible: Boolean) =
            "window.starlingsSetVisible && window.starlingsSetVisible($visible);"

        private fun jsSetBirdCount(birds: Int) =
            "window.starlingsSetBirdCount && window.starlingsSetBirdCount($birds);"

        private fun tearDown() {
            mainHandler.removeCallbacks(idleTeardown)
            mainHandler.removeCallbacks(coverTimeout)
            removeCover()
            pageLive = false
            presentation?.dismiss()
            presentation = null
            webView?.let { web ->
                // Out of the hierarchy before destroy(), as WebView.destroy() requires.
                (web.parent as? ViewGroup)?.removeView(web)
                web.loadUrl("about:blank")
                web.destroy()
            }
            webView = null
            virtualDisplay?.release()
            virtualDisplay = null
            builtWidth = 0
            builtHeight = 0
        }
    }

    companion object {
        const val PREFS = "starlings_wallpaper"
        const val KEY_BIRDS = "bird_count"
        const val KEY_QUALITY = "quality_mode"
        // The speed slider's multiplier. 0 (or absent) means the user never set one, so the
        // page is left to its own TIME_SCALE_DEFAULT rather than being pinned to 1.0x.
        const val KEY_SPEED = "speed_mult"
        // The scene it shows (see SCENES in the page): a name such as "waddenzee". Absent on a
        // wallpaper set before scenes existed, which showed Kinderdijk and keeps it, whatever the
        // page's default.
        const val KEY_SCENE = "scene"
        private const val SCENE_BEFORE_SCENES = "kinderdijk"
        private val SCENE_NAME = Regex("[a-z0-9_-]+")
        private val NOT_IN_A_FILE_NAME = Regex("[^A-Za-z0-9_-]")

        /** Every engine alive in this process. See [StarlingsEngine.evictSurplusPipelines]. */
        private val engines = CopyOnWriteArrayList<StarlingsEngine>()

        /**
         * The picture on its way to its file, by the file's name: a reload right after it was taken
         * reads it here. Dropped once it is written, so none stays in memory.
         */
        @Volatile
        private var lastPicture: Pair<String, Bitmap>? = null

        /** Compressing a full screen takes tens of milliseconds, and the disk its own time. */
        private val pictureWriter by lazy { Executors.newSingleThreadExecutor() }

        /** How many pictures are kept: portrait and landscape of the last two settings. */
        private const val MAX_PICTURES = 4

        /** How long the picture takes to fade out over the live page. */
        private const val COVER_FADE_MS = 1000L

        /** The longest the picture stays over a page that never says it is live. */
        private const val COVER_TIMEOUT_MS = 60_000L

        private fun writePicture(picture: Bitmap, file: File) {
            try {
                val dir = file.parentFile ?: return
                dir.mkdirs()
                // Written beside it and moved into place, so a process that dies half way
                // leaves the picture before it, not a torn one.
                val part = File(dir, "${file.name}.part")
                part.outputStream().use { picture.compress(Bitmap.CompressFormat.JPEG, 92, it) }
                part.renameTo(file)
                dir.listFiles().orEmpty().sortedByDescending { it.lastModified() }
                    .drop(MAX_PICTURES).forEach { it.delete() }
            } catch (e: Exception) {
                // No room on the disk: the next load shows an older picture, or none.
            } finally {
                if (lastPicture?.second === picture) lastPicture = null
            }
        }

        /**
         * How long an engine may sit hidden before its pipeline is destroyed outright.
         *
         * A paused pipeline already costs no measurable power, so this is about retained memory
         * and about not trusting step 1 and 2 absolutely. Rebuilding costs a page load and a
         * fade-in, so the window is set well past a normal screen-off/on cycle: an absence this
         * long is a night or a day at a desk, where a fresh flock on the next unlock reads as
         * intended rather than as a glitch.
         */
        private const val IDLE_TEARDOWN_MS = 30L * 60L * 1000L

        /**
         * How many engines may hold a built pipeline at once. Two covers the ordinary home-screen
         * and lock-screen pair, so neither has to be rebuilt as the user moves between them; a
         * third (the chooser preview) evicts the one that has been out of view longest.
         */
        private const val MAX_LIVE_PIPELINES = 2
    }
}
