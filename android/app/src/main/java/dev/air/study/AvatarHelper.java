package dev.air.study;

import android.content.ContentResolver;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Outline;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Handler;
import android.os.Looper;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewOutlineProvider;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.SeekBar;
import android.widget.TextView;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.function.Consumer;

final class AvatarHelper {
    private static final ExecutorService LOADER = Executors.newFixedThreadPool(2);
    private static final Handler MAIN = new Handler(Looper.getMainLooper());
    private static final Map<String, Bitmap> CACHE = new ConcurrentHashMap<>();

    private AvatarHelper() {}

    static void clearCache(String url) {
        if (url != null) CACHE.remove(url);
    }

    static FrameLayout makeAvatarView(
            PortalViews app,
            String avatarUrl,
            String initial,
            int sizeDp,
            String contentDesc,
            Runnable onClick) {
        FrameLayout root = new FrameLayout(app);
        GradientDrawable bg = new GradientDrawable(
                GradientDrawable.Orientation.TL_BR,
                new int[]{0xFF8E24AA, app.BLUE});
        bg.setShape(GradientDrawable.OVAL);
        root.setBackground(bg);
        root.setClipToOutline(true);
        root.setOutlineProvider(new ViewOutlineProvider() {
            @Override
            public void getOutline(View view, Outline outline) {
                outline.setOval(0, 0, view.getWidth(), view.getHeight());
            }
        });
        if (contentDesc != null) {
            root.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_YES);
            root.setContentDescription(contentDesc);
        }

        TextView letter = app.text(initial, Math.max(12, Math.round(sizeDp * 0.42f)), Color.WHITE, true);
        letter.setGravity(Gravity.CENTER);
        root.addView(letter, new FrameLayout.LayoutParams(-1, -1));

        ImageView iv = new ImageView(app);
        iv.setScaleType(ImageView.ScaleType.CENTER_CROP);
        iv.setVisibility(View.GONE);
        root.addView(iv, new FrameLayout.LayoutParams(-1, -1));

        String clean = avatarUrl == null ? "" : avatarUrl.trim();
        if (clean.startsWith("https://")) {
            Bitmap cached = CACHE.get(clean);
            if (cached != null && !cached.isRecycled()) {
                iv.setImageBitmap(cached);
                iv.setVisibility(View.VISIBLE);
                letter.setVisibility(View.INVISIBLE);
            } else {
                LOADER.execute(() -> {
                    Bitmap bmp = downloadBitmap(clean);
                    if (bmp != null) {
                        CACHE.put(clean, bmp);
                        MAIN.post(() -> {
                            if (root.isAttachedToWindow()) {
                                iv.setImageBitmap(bmp);
                                iv.setVisibility(View.VISIBLE);
                                letter.setVisibility(View.INVISIBLE);
                            }
                        });
                    }
                });
            }
        }

        if (onClick != null) {
            LiquidGlass.attachPressSwell(root, true, onClick);
        }
        return root;
    }

    private static Bitmap downloadBitmap(String urlStr) {
        HttpURLConnection conn = null;
        try {
            conn = (HttpURLConnection) new URL(urlStr).openConnection();
            conn.setConnectTimeout(8000);
            conn.setReadTimeout(10000);
            conn.setInstanceFollowRedirects(true);
            int code = conn.getResponseCode();
            if (code < 200 || code >= 300) return null;
            try (InputStream in = conn.getInputStream()) {
                BitmapFactory.Options opts = new BitmapFactory.Options();
                opts.inPreferredConfig = Bitmap.Config.ARGB_8888;
                return BitmapFactory.decodeStream(in, null, opts);
            }
        } catch (Exception ignored) {
            return null;
        } finally {
            if (conn != null) conn.disconnect();
        }
    }

    static Bitmap decodeSampled(ContentResolver cr, Uri uri, int maxSide) throws Exception {
        BitmapFactory.Options bounds = new BitmapFactory.Options();
        bounds.inJustDecodeBounds = true;
        try (InputStream s1 = cr.openInputStream(uri)) {
            BitmapFactory.decodeStream(s1, null, bounds);
        }
        if (bounds.outWidth <= 0 || bounds.outHeight <= 0) return null;
        int sample = 1;
        int maxDim = Math.max(bounds.outWidth, bounds.outHeight);
        while (maxDim / (sample * 2) >= maxSide) sample *= 2;

        BitmapFactory.Options opts = new BitmapFactory.Options();
        opts.inSampleSize = sample;
        try (InputStream s2 = cr.openInputStream(uri)) {
            return BitmapFactory.decodeStream(s2, null, opts);
        }
    }

    static void showCropDialog(MainActivity app, Uri sourceUri, Consumer<byte[]> onCropped) {
        Bitmap loaded;
        try {
            loaded = decodeSampled(app.getContentResolver(), sourceUri, 1024);
        } catch (Exception e) {
            LiquidGlass.showToast(app, "Could not open image.", true);
            return;
        }
        if (loaded == null) {
            LiquidGlass.showToast(app, "Select a valid JPEG or PNG image.", true);
            return;
        }
        final Bitmap src = loaded;
        final float[] state = {1.0f, 0f, 0f}; // zoom, offsetX, offsetY
        final int boxSize = app.dp(220);

        final View[] canvasHolder = new View[1];
        View cropPreview = new View(app) {
            private final Paint imgPaint = new Paint(Paint.ANTI_ALIAS_FLAG | Paint.FILTER_BITMAP_FLAG);
            private final Paint ringPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
            private final Path clip = new Path();
            private float lastX, lastY;

            {
                ringPaint.setStyle(Paint.Style.STROKE);
                ringPaint.setStrokeWidth(app.dp(2));
                ringPaint.setColor(app.BLUE);
                setOnTouchListener((v, ev) -> {
                    switch (ev.getActionMasked()) {
                        case MotionEvent.ACTION_DOWN:
                            lastX = ev.getX();
                            lastY = ev.getY();
                            return true;
                        case MotionEvent.ACTION_MOVE:
                            state[1] += ev.getX() - lastX;
                            state[2] += ev.getY() - lastY;
                            lastX = ev.getX();
                            lastY = ev.getY();
                            invalidate();
                            return true;
                    }
                    return false;
                });
            }

            @Override
            protected void onDraw(Canvas canvas) {
                super.onDraw(canvas);
                int w = getWidth(), h = getHeight();
                float r = Math.min(w, h) / 2f;
                clip.reset();
                clip.addCircle(w / 2f, h / 2f, r - app.dp(2), Path.Direction.CW);
                canvas.save();
                canvas.clipPath(clip);
                float minSide = Math.min(src.getWidth(), src.getHeight());
                float scale = (w / minSide) * state[0];
                float dw = src.getWidth() * scale;
                float dh = src.getHeight() * scale;
                float maxOx = Math.max(0f, (dw - w) / 2f);
                float maxOy = Math.max(0f, (dh - h) / 2f);
                state[1] = Math.max(-maxOx, Math.min(maxOx, state[1]));
                state[2] = Math.max(-maxOy, Math.min(maxOy, state[2]));
                float dx = (w - dw) / 2f + state[1];
                float dy = (h - dh) / 2f + state[2];
                android.graphics.RectF dst = new android.graphics.RectF(dx, dy, dx + dw, dy + dh);
                canvas.drawBitmap(src, null, dst, imgPaint);
                canvas.restore();
                canvas.drawCircle(w / 2f, h / 2f, r - app.dp(2), ringPaint);
            }
        };
        canvasHolder[0] = cropPreview;

        final android.app.Dialog[] ref = new android.app.Dialog[1];
        ref[0] = GlassControls.showDialog(
                app,
                "Adjust profile picture",
                "Drag to center and pinch/slide to zoom inside the circle.",
                box -> {
                    LinearLayout wrap = app.rowLayout();
                    wrap.setGravity(Gravity.CENTER);
                    wrap.addView(cropPreview, new LinearLayout.LayoutParams(boxSize, boxSize));
                    box.addView(wrap, new LinearLayout.LayoutParams(-1, -2));
                    app.space(box, 12);

                    box.addView(app.text("Zoom", 12, app.MUTED, true));
                    SeekBar slider = new SeekBar(app);
                    slider.setMax(200);
                    slider.setProgress(0);
                    slider.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() {
                        @Override public void onProgressChanged(SeekBar seekBar, int p, boolean fromUser) {
                            state[0] = 1.0f + (p / 100f);
                            cropPreview.invalidate();
                        }
                        @Override public void onStartTrackingTouch(SeekBar seekBar) {}
                        @Override public void onStopTrackingTouch(SeekBar seekBar) {}
                    });
                    box.addView(slider, new LinearLayout.LayoutParams(-1, -2));
                },
                footer -> {
                    LiquidGlass.glassButton(app, footer, "Save photo", 0, true, true, () -> {
                        int exportSize = 512;
                        Bitmap out = Bitmap.createBitmap(exportSize, exportSize, Bitmap.Config.ARGB_8888);
                        Canvas c = new Canvas(out);
                        c.drawColor(0xFF1E1C1E);
                        float minSide = Math.min(src.getWidth(), src.getHeight());
                        float scale = (exportSize / minSide) * state[0];
                        float dw = src.getWidth() * scale;
                        float dh = src.getHeight() * scale;
                        float ratio = (float) exportSize / Math.max(1, boxSize);
                        float maxOx = Math.max(0f, (dw - exportSize) / 2f);
                        float maxOy = Math.max(0f, (dh - exportSize) / 2f);
                        float ox = Math.max(-maxOx, Math.min(maxOx, state[1] * ratio));
                        float oy = Math.max(-maxOy, Math.min(maxOy, state[2] * ratio));
                        float dx = (exportSize - dw) / 2f + ox;
                        float dy = (exportSize - dh) / 2f + oy;
                        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG | Paint.FILTER_BITMAP_FLAG);
                        c.drawBitmap(src, null, new android.graphics.RectF(dx, dy, dx + dw, dy + dh), p);

                        ByteArrayOutputStream bos = new ByteArrayOutputStream();
                        out.compress(Bitmap.CompressFormat.JPEG, 88, bos);
                        out.recycle();
                        if (ref[0] != null) ref[0].dismiss();
                        onCropped.accept(bos.toByteArray());
                    });
                    LiquidGlass.glassButton(app, footer, "Cancel", 0, false, true, () -> {
                        if (ref[0] != null) ref[0].dismiss();
                    });
                });
    }
}
