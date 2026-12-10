package __PACKAGE__

import android.app.WallpaperManager
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.os.Build
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

/**
 * Bridge between the WebView UI and the Android live-wallpaper system.
 *
 * Exposes [isSupported] (synchronous constant, read by App.tsx to gate the button) and
 * [openChooser], which persists the chosen bird count, quality, speed and scene and launches
 * the system chooser pre-selected on [StarlingsWallpaperService].
 */
class LiveWallpaperModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName() = "LiveWallpaper"

    override fun getConstants(): Map<String, Any> =
        mapOf("isSupported" to (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q))

    @ReactMethod
    fun openChooser(birdCount: Int, quality: String, speed: Double, scene: String) {
        // Persist the count + quality mode + speed + scene the wallpaper engine should open with.
        reactContext
            .getSharedPreferences(StarlingsWallpaperService.PREFS, Context.MODE_PRIVATE)
            .edit()
            .putInt(StarlingsWallpaperService.KEY_BIRDS, birdCount)
            .putString(StarlingsWallpaperService.KEY_QUALITY, quality)
            .putFloat(StarlingsWallpaperService.KEY_SPEED, speed.toFloat())
            .putString(StarlingsWallpaperService.KEY_SCENE, scene)
            .apply()

        val intent = Intent(WallpaperManager.ACTION_CHANGE_LIVE_WALLPAPER).apply {
            putExtra(
                WallpaperManager.EXTRA_LIVE_WALLPAPER_COMPONENT,
                ComponentName(reactContext, StarlingsWallpaperService::class.java)
            )
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        }

        val activity = reactContext.currentActivity
        if (activity != null) {
            activity.startActivity(intent)
        } else {
            reactContext.startActivity(intent)
        }
    }
}
