package studio.forma.kinetic;

import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Shader;
import android.service.wallpaper.WallpaperService;
import android.view.SurfaceHolder;
import android.os.Handler;
import android.os.Looper;

public class FormaWallpaperService extends WallpaperService {
    @Override public Engine onCreateEngine() { return new Engine(); }

    private final class Engine extends WallpaperService.Engine {
        private final Handler handler = new Handler(Looper.getMainLooper());
        private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private boolean visible;
        private long started = System.currentTimeMillis();
        private final Runnable frame = new Runnable() { @Override public void run() { draw(); } };

        @Override public void onVisibilityChanged(boolean isVisible) { visible = isVisible; if (visible) { started = System.currentTimeMillis(); draw(); } else handler.removeCallbacks(frame); }
        @Override public void onSurfaceChanged(SurfaceHolder holder, int format, int width, int height) { draw(); }
        @Override public void onSurfaceDestroyed(SurfaceHolder holder) { visible = false; handler.removeCallbacks(frame); }

        private void draw() {
            if (!visible) return;
            SurfaceHolder holder = getSurfaceHolder(); Canvas canvas = null;
            try {
                canvas = holder.lockCanvas(); if (canvas == null) return;
                android.content.SharedPreferences prefs = getSharedPreferences("forma_wallpaper", 0);
                int top = color(prefs.getString("top", "101117")), bottom = color(prefs.getString("bottom", "2b2434"));
                float w = canvas.getWidth(), h = canvas.getHeight(), t = (System.currentTimeMillis() - started) / 1000f;
                paint.setShader(new LinearGradient(0, 0, w, h, top, bottom, Shader.TileMode.CLAMP)); canvas.drawRect(0, 0, w, h, paint); paint.setShader(null);
                float cx = w * .5f + (float)Math.sin(t * .18) * w * .06f, cy = h * .48f + (float)Math.cos(t * .15) * h * .04f;
                paint.setShader(new android.graphics.RadialGradient(cx, cy, Math.min(w, h) * .34f, 0x88ffffff, 0x00101018, Shader.TileMode.CLAMP)); canvas.drawCircle(cx, cy, Math.min(w, h) * .34f, paint); paint.setShader(null);
                paint.setColor(0x22ffffff); paint.setStyle(Paint.Style.STROKE); paint.setStrokeWidth(Math.max(2, w * .004f)); canvas.drawCircle(cx, cy, Math.min(w, h) * (.18f + .01f * (float)Math.sin(t)), paint); paint.setStyle(Paint.Style.FILL);
            } finally { if (canvas != null) holder.unlockCanvasAndPost(canvas); }
            handler.removeCallbacks(frame); handler.postDelayed(frame, 50);
        }
        private int color(String value) { try { return Color.parseColor(value.startsWith("#") ? value : "#" + value); } catch (Exception e) { return 0xff101117; } }
    }
}
