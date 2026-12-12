package dev.air.study;

import android.app.AlertDialog;
import android.app.Dialog;
import android.content.ContentValues;
import android.content.pm.ActivityInfo;
import android.graphics.*;
import android.graphics.pdf.PdfRenderer;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.os.ParcelFileDescriptor;
import android.provider.MediaStore;
import android.text.InputType;
import android.view.*;
import android.widget.*;
import java.io.*;
import java.net.URL;
import java.util.UUID;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.function.IntConsumer;
import javax.net.ssl.HttpsURLConnection;

/** The active slide stays in the app's private cache only while it is being read. */
final class Slides {
    private static final float MIN_ZOOM = 1f;
    private static final float MAX_ZOOM = 4f;
    private static final float ZOOM_STEP = 0.25f;

    private Slides() {}

    static File load(File cache, String chapter, String accessToken) throws Exception {
        HttpsURLConnection c = (HttpsURLConnection) new URL("https://air-omega.vercel.app/api/chapter-slides?chapterId=" + UUID.fromString(chapter)).openConnection();
        File file = null;
        try {
            c.setReadTimeout(25000);
            c.setConnectTimeout(12000);
            c.setInstanceFollowRedirects(false);
            c.setRequestProperty("Authorization", "Bearer " + accessToken);
            int status = c.getResponseCode();
            if (status == 404) return null;
            if (status != 200) throw new AirApi.Failure(status, "AIR could not load these slides (" + status + ").");
            file = File.createTempFile("chapter-", ".pdf", cache);
            try (InputStream in = c.getInputStream(); OutputStream out = new FileOutputStream(file)) {
                byte[] buffer = new byte[8192];
                int n, total = 0;
                while ((n = in.read(buffer)) != -1) {
                    total += n;
                    if (total > 25 * 1024 * 1024) throw new IOException("Slide file is too large.");
                    out.write(buffer, 0, n);
                }
            }
            return file;
        } catch (Exception e) {
            if (file != null) file.delete();
            throw e;
        } finally {
            c.disconnect();
        }
    }

    static void show(AirViews screen, File file) throws Exception {
        show(screen, file, "Chapter slides", 1, false, "slides.pdf", null);
    }

    static void show(AirViews screen, File file, String title, int initialPage, boolean allowDownload, String filename, IntConsumer onPageChange) throws Exception {
        ParcelFileDescriptor fd = ParcelFileDescriptor.open(file, ParcelFileDescriptor.MODE_READ_ONLY);
        PdfRenderer pdf;
        byte[] downloadBytes = null;
        try {
            if (allowDownload) downloadBytes = readAllBytes(file);
            pdf = new PdfRenderer(fd);
        } catch (Exception e) {
            fd.close();
            throw e;
        } finally {
            file.delete();
        }

        final int count = pdf.getPageCount();
        if (count == 0) {
            pdf.close();
            screen.label(screen.body, "This PDF is empty.");
            return;
        }

        final Object pdfLock = new Object();
        final ExecutorService thumbExec = Executors.newSingleThreadExecutor();
        final Bitmap[] thumbCache = new Bitmap[count];
        final int[] page = {Math.max(0, Math.min(count - 1, initialPage - 1))};
        final float[] zoom = {MIN_ZOOM};
        final float[] pan = {0f, 0f};
        final boolean[] showThumbs = {false};
        final boolean[] isFullscreen = {false};
        final boolean[] overlayVisible = {true};
        final boolean[] closed = {false};
        final Dialog[] fullDialog = {null};
        final int[] savedOrientation = {screen.getRequestedOrientation()};
        final byte[] pdfBytes = downloadBytes;

        LinearLayout host = screen.column();
        screen.body.addView(host, -1, -2);

        Runnable[] renderHolder = new Runnable[1];

        Runnable applyImmersiveWindow = () -> {
            if (fullDialog[0] == null || fullDialog[0].getWindow() == null) return;
            Window w = fullDialog[0].getWindow();
            w.setLayout(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT);
            if (Build.VERSION.SDK_INT >= 28) {
                WindowManager.LayoutParams lp = w.getAttributes();
                lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
                w.setAttributes(lp);
            }
            w.getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
        };

        renderHolder[0] = () -> {
            if (closed[0] || screen.isDestroyed()) return;
            LinearLayout parentTarget = host;
            if (isFullscreen[0]) {
                if (fullDialog[0] == null) {
                    savedOrientation[0] = screen.getRequestedOrientation();
                    screen.setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
                    Dialog d = new Dialog(screen, android.R.style.Theme_Black_NoTitleBar_Fullscreen);
                    d.setOnDismissListener(di -> {
                        screen.setRequestedOrientation(savedOrientation[0]);
                        if (!closed[0] && isFullscreen[0]) {
                            isFullscreen[0] = false;
                            fullDialog[0] = null;
                            renderHolder[0].run();
                        }
                    });
                    fullDialog[0] = d;
                }
                overlayVisible[0] = true;
                FrameLayout fsRoot = new FrameLayout(screen);
                fsRoot.setBackgroundColor(Color.BLACK);
                fullDialog[0].setContentView(fsRoot);
                applyImmersiveWindow.run();
                if (!fullDialog[0].isShowing()) fullDialog[0].show();
                applyImmersiveWindow.run();
                buildFullscreenUi(screen, fsRoot, pdf, pdfLock, closed, thumbExec, thumbCache, count, title,
                        allowDownload, pdfBytes, filename, page, zoom, pan, showThumbs, overlayVisible,
                        isFullscreen, onPageChange, renderHolder[0]);
                return;
            } else {
                screen.setRequestedOrientation(savedOrientation[0]);
                if (fullDialog[0] != null) {
                    Dialog d = fullDialog[0];
                    fullDialog[0] = null;
                    d.setOnDismissListener(null);
                    if (d.isShowing()) d.dismiss();
                }
                host.removeAllViews();
            }

            buildViewerUi(screen, parentTarget, pdf, pdfLock, closed, thumbExec, thumbCache, count, title,
                    allowDownload, pdfBytes, filename, page, zoom, pan, showThumbs, isFullscreen, onPageChange, renderHolder[0]);
        };

        host.addOnAttachStateChangeListener(new View.OnAttachStateChangeListener() {
            public void onViewAttachedToWindow(View v) {}
            public void onViewDetachedFromWindow(View v) {
                closed[0] = true;
                if (isFullscreen[0]) {
                    isFullscreen[0] = false;
                    screen.setRequestedOrientation(savedOrientation[0]);
                }
                if (fullDialog[0] != null) {
                    fullDialog[0].setOnDismissListener(null);
                    if (fullDialog[0].isShowing()) fullDialog[0].dismiss();
                    fullDialog[0] = null;
                }
                thumbExec.shutdownNow();
                synchronized (pdfLock) {
                    try { pdf.close(); } catch (Exception ignored) {}
                }
            }
        });

        renderHolder[0].run();
    }

    private static void buildFullscreenUi(
            AirViews screen, FrameLayout root, PdfRenderer pdf, Object pdfLock, boolean[] closed,
            ExecutorService thumbExec, Bitmap[] thumbCache, int count, String title,
            boolean allowDownload, byte[] pdfBytes, String filename,
            int[] page, float[] zoom, float[] pan, boolean[] showThumbs, boolean[] overlayVisible,
            boolean[] isFullscreen, IntConsumer onPageChange, Runnable onExitFullscreen) {

        ImageView picture = new ImageView(screen);
        picture.setScaleType(ImageView.ScaleType.FIT_CENTER);
        picture.setBackgroundColor(Color.BLACK);
        root.addView(picture, new FrameLayout.LayoutParams(-1, -1, Gravity.CENTER));

        // Top floating overlay HUD
        LinearLayout topHud = screen.rowLayout();
        topHud.setPadding(screen.dp(16), screen.dp(10), screen.dp(16), screen.dp(10));
        topHud.setBackgroundColor(0xD8141214);
        topHud.setGravity(Gravity.CENTER_VERTICAL);

        TextView titleTxt = screen.text(title == null || title.isEmpty() ? "Presentation" : title, 15, Color.WHITE, true);
        titleTxt.setSingleLine(true);
        titleTxt.setEllipsize(android.text.TextUtils.TruncateAt.END);
        topHud.addView(titleTxt, new LinearLayout.LayoutParams(0, -2, 1));

        final View badgeView;
        final TextView badge;
        if (screen instanceof PortalViews) {
            LiquidGlass.BadgeView bv = new LiquidGlass.BadgeView((PortalViews) screen, (page[0] + 1) + " / " + count, Color.WHITE, 0x44FFFFFF, 0x77FFFFFF);
            badgeView = bv;
            badge = null;
            topHud.addView(bv);
            bv.setTag("fs_badge");
        } else {
            TextView tv = screen.mono((page[0] + 1) + " / " + count, 12, Color.WHITE, true);
            tv.setPadding(screen.dp(10), screen.dp(4), screen.dp(10), screen.dp(4));
            tv.setBackground(screen.strokeBg(0x33FFFFFF, 0x55FFFFFF, 20));
            badgeView = tv;
            badge = tv;
            topHud.addView(tv);
        }

        ImageView thumbBtn = null;
        if (count > 1) {
            thumbBtn = iconButton(screen, R.drawable.ic_grid_2x2, "Show slide thumbnails", Color.WHITE, 0, 0);
            topHud.addView(thumbBtn);
        }
        if (allowDownload && pdfBytes != null) {
            ImageView dlBtn = iconButton(screen, R.drawable.ic_download, "Download PDF", Color.WHITE, 0, 0);
            dlBtn.setOnClickListener(v -> savePdfToDownloads(screen, pdfBytes, filename));
            topHud.addView(dlBtn);
        }
        ImageView exitBtn = iconButton(screen, R.drawable.ic_minimize, "Exit fullscreen", Color.WHITE, 0x33FFFFFF, 0x66FFFFFF);
        exitBtn.setOnClickListener(v -> {
            isFullscreen[0] = false;
            onExitFullscreen.run();
        });
        topHud.addView(exitBtn);
        root.addView(topHud, new FrameLayout.LayoutParams(-1, -2, Gravity.TOP));

        // Bottom floating overlay HUD
        LinearLayout bottomWrap = screen.column();
        bottomWrap.setBackgroundColor(0xD8141214);

        HorizontalScrollView thumbScroll = new HorizontalScrollView(screen);
        thumbScroll.setHorizontalScrollBarEnabled(false);
        thumbScroll.setVisibility(showThumbs[0] && count > 1 ? View.VISIBLE : View.GONE);
        LinearLayout thumbList = screen.rowLayout();
        thumbList.setPadding(screen.dp(12), screen.dp(8), screen.dp(12), screen.dp(4));
        thumbScroll.addView(thumbList);
        bottomWrap.addView(thumbScroll);

        LinearLayout navBar = screen.rowLayout();
        navBar.setPadding(screen.dp(12), screen.dp(6), screen.dp(12), screen.dp(10));
        navBar.setGravity(Gravity.CENTER_VERTICAL);

        ImageView prevBtn = iconButton(screen, R.drawable.ic_chevron_left, "Previous slide", Color.WHITE, 0, 0);
        navBar.addView(prevBtn);

        GlassControls.GlassRangeSlider slider = null;
        if (count > 1) {
            slider = new GlassControls.GlassRangeSlider(screen, 1, 0xFFE8514D);
            slider.setMax(count - 1);
            slider.setProgress(page[0]);
            navBar.addView(slider, new LinearLayout.LayoutParams(0, -2, 1));
        } else {
            navBar.addView(new View(screen), new LinearLayout.LayoutParams(0, 1, 1));
        }

        ImageView nextBtn = iconButton(screen, R.drawable.ic_chevron, "Next slide", Color.WHITE, 0, 0);
        navBar.addView(nextBtn);

        ImageView zoomOut = iconButton(screen, R.drawable.ic_zoom_out, "Zoom out", Color.WHITE, 0, 0);
        TextView zoomTxt = screen.mono("Fit", 12, Color.WHITE, true);
        zoomTxt.setGravity(Gravity.CENTER);
        zoomTxt.setMinWidth(screen.dp(48));
        zoomTxt.setMinimumHeight(screen.dp(44));
        zoomTxt.setContentDescription("Reset zoom to fit");
        ImageView zoomIn = iconButton(screen, R.drawable.ic_zoom_in, "Zoom in", Color.WHITE, 0, 0);
        navBar.addView(zoomOut);
        navBar.addView(zoomTxt);
        navBar.addView(zoomIn);
        bottomWrap.addView(navBar);

        root.addView(bottomWrap, new FrameLayout.LayoutParams(-1, -2, Gravity.BOTTOM));

        final GlassControls.GlassRangeSlider finalSlider = slider;
        final LinearLayout[] thumbFrames = new LinearLayout[count];

        Runnable applyTransform = () -> {
            picture.setScaleX(zoom[0]);
            picture.setScaleY(zoom[0]);
            float maxTx = Math.max(0f, (picture.getWidth() * (zoom[0] - 1f)) * 0.5f);
            float maxTy = Math.max(0f, (picture.getHeight() * (zoom[0] - 1f)) * 0.5f);
            pan[0] = Math.max(-maxTx, Math.min(maxTx, pan[0]));
            pan[1] = Math.max(-maxTy, Math.min(maxTy, pan[1]));
            picture.setTranslationX(pan[0]);
            picture.setTranslationY(pan[1]);
            zoomTxt.setText(zoom[0] <= MIN_ZOOM + 0.01f ? "Fit" : Math.round(zoom[0] * 100) + "%");
            zoomOut.setEnabled(zoom[0] > MIN_ZOOM + 0.01f);
            zoomOut.setAlpha(zoomOut.isEnabled() ? 1f : 0.4f);
            zoomIn.setEnabled(zoom[0] < MAX_ZOOM - 0.01f);
            zoomIn.setAlpha(zoomIn.isEnabled() ? 1f : 0.4f);
        };

        Runnable updateThumbHighlight = () -> {
            for (int i = 0; i < count; i++) {
                if (thumbFrames[i] == null) continue;
                boolean act = i == page[0];
                thumbFrames[i].setBackground(screen.strokeBg(Color.WHITE, act ? 0xFFE8514D : 0x55FFFFFF, 6));
                if (act) {
                    final View targetThumb = thumbFrames[i];
                    thumbScroll.post(() -> thumbScroll.smoothScrollTo(Math.max(0, targetThumb.getLeft() - screen.dp(40)), 0));
                }
            }
        };

        Runnable drawSlide = () -> {
            Bitmap bmp;
            synchronized (pdfLock) {
                if (closed[0]) return;
                try (PdfRenderer.Page p = pdf.openPage(page[0])) {
                    int maxDim = Math.max(screen.getResources().getDisplayMetrics().widthPixels, screen.getResources().getDisplayMetrics().heightPixels);
                    int baseW = Math.min(2400, Math.max(1280, maxDim));
                    int targetW = zoom[0] > 1.5f ? Math.min(3200, Math.round(baseW * 1.4f)) : baseW;
                    float scale = (float) targetW / p.getWidth();
                    int w = Math.max(1, Math.round(scale * p.getWidth()));
                    int h = Math.max(1, Math.round(scale * p.getHeight()));
                    bmp = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
                    bmp.eraseColor(Color.WHITE);
                    p.render(bmp, null, null, PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY);
                }
            }
            picture.setImageBitmap(bmp);
            int num = page[0] + 1;
            if (badgeView instanceof LiquidGlass.BadgeView) {
                ((LiquidGlass.BadgeView) badgeView).setText(num + " / " + count);
            } else if (badge != null) {
                badge.setText(num + " / " + count);
            }
            picture.setContentDescription("Slide " + num + " of " + count);
            prevBtn.setEnabled(page[0] > 0);
            prevBtn.setAlpha(page[0] > 0 ? 1f : 0.4f);
            nextBtn.setEnabled(page[0] < count - 1);
            nextBtn.setAlpha(page[0] < count - 1 ? 1f : 0.4f);
            if (finalSlider != null && finalSlider.getProgress() != page[0]) finalSlider.setProgress(page[0]);
            applyTransform.run();
            updateThumbHighlight.run();
            if (onPageChange != null) onPageChange.accept(num);
        };

        IntConsumer goTo = targetIndex -> {
            int clamped = Math.max(0, Math.min(count - 1, targetIndex));
            if (clamped == page[0]) return;
            page[0] = clamped;
            zoom[0] = MIN_ZOOM;
            pan[0] = 0f;
            pan[1] = 0f;
            drawSlide.run();
        };

        prevBtn.setOnClickListener(v -> goTo.accept(page[0] - 1));
        nextBtn.setOnClickListener(v -> goTo.accept(page[0] + 1));
        if (finalSlider != null) {
            finalSlider.setOnChangeListener((progress, fromUser) -> {
                if (fromUser) goTo.accept(progress);
            });
        }

        zoomOut.setOnClickListener(v -> {
            zoom[0] = Math.max(MIN_ZOOM, zoom[0] - ZOOM_STEP);
            if (zoom[0] <= MIN_ZOOM + 0.01f) { zoom[0] = MIN_ZOOM; pan[0] = 0f; pan[1] = 0f; }
            drawSlide.run();
        });
        zoomIn.setOnClickListener(v -> {
            zoom[0] = Math.min(MAX_ZOOM, zoom[0] + ZOOM_STEP);
            drawSlide.run();
        });
        zoomTxt.setOnClickListener(v -> {
            zoom[0] = MIN_ZOOM;
            pan[0] = 0f;
            pan[1] = 0f;
            drawSlide.run();
        });

        Runnable loadThumbs = () -> {
            if (thumbList.getChildCount() > 0) { updateThumbHighlight.run(); return; }
            for (int i = 0; i < count; i++) {
                final int idx = i;
                LinearLayout card = screen.column();
                card.setPadding(screen.dp(2), screen.dp(2), screen.dp(2), screen.dp(2));
                card.setBackground(screen.strokeBg(Color.WHITE, i == page[0] ? 0xFFE8514D : 0x55FFFFFF, 6));
                ImageView iv = new ImageView(screen);
                iv.setScaleType(ImageView.ScaleType.FIT_CENTER);
                iv.setBackgroundColor(Color.WHITE);
                card.addView(iv, screen.dp(80), screen.dp(46));
                card.setOnClickListener(v -> goTo.accept(idx));
                LinearLayout.LayoutParams tlp = new LinearLayout.LayoutParams(-2, -2);
                if (i > 0) tlp.leftMargin = screen.dp(6);
                thumbList.addView(card, tlp);
                thumbFrames[i] = card;
                if (thumbCache[i] != null) {
                    iv.setImageBitmap(thumbCache[i]);
                } else {
                    thumbExec.execute(() -> {
                        Bitmap tb = null;
                        synchronized (pdfLock) {
                            try (PdfRenderer.Page p = pdf.openPage(idx)) {
                                int tw = 192;
                                int th = Math.max(1, Math.round(tw * (float) p.getHeight() / p.getWidth()));
                                tb = Bitmap.createBitmap(tw, th, Bitmap.Config.ARGB_8888);
                                tb.eraseColor(Color.WHITE);
                                p.render(tb, null, null, PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY);
                            } catch (Exception ignored) {}
                        }
                        if (tb != null) {
                            thumbCache[idx] = tb;
                            final Bitmap finalTb = tb;
                            screen.runOnUiThread(() -> { if (iv.isAttachedToWindow()) iv.setImageBitmap(finalTb); });
                        }
                    });
                }
            }
            updateThumbHighlight.run();
        };

        if (thumbBtn != null) {
            final ImageView fThumbBtn = thumbBtn;
            thumbBtn.setOnClickListener(v -> {
                showThumbs[0] = !showThumbs[0];
                thumbScroll.setVisibility(showThumbs[0] ? View.VISIBLE : View.GONE);
                fThumbBtn.setBackground(showThumbs[0] ? screen.strokeBg(0x33E8514D, 0xFFE8514D, 8) : null);
                if (showThumbs[0]) loadThumbs.run();
            });
            if (showThumbs[0]) loadThumbs.run();
        }

        ScaleGestureDetector scaleDet = new ScaleGestureDetector(screen, new ScaleGestureDetector.SimpleOnScaleGestureListener() {
            @Override public boolean onScale(ScaleGestureDetector d) {
                zoom[0] = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom[0] * d.getScaleFactor()));
                if (zoom[0] <= MIN_ZOOM + 0.01f) { zoom[0] = MIN_ZOOM; pan[0] = 0f; pan[1] = 0f; }
                applyTransform.run();
                return true;
            }
        });
        GestureDetector gestureDet = new GestureDetector(screen, new GestureDetector.SimpleOnGestureListener() {
            @Override public boolean onSingleTapConfirmed(MotionEvent e) {
                overlayVisible[0] = !overlayVisible[0];
                int vis = overlayVisible[0] ? View.VISIBLE : View.GONE;
                topHud.setVisibility(vis);
                bottomWrap.setVisibility(vis);
                return true;
            }
            @Override public boolean onDoubleTap(MotionEvent e) {
                if (zoom[0] > MIN_ZOOM + 0.01f) {
                    zoom[0] = MIN_ZOOM; pan[0] = 0f; pan[1] = 0f;
                } else {
                    zoom[0] = 2f;
                }
                drawSlide.run();
                return true;
            }
            @Override public boolean onScroll(MotionEvent e1, MotionEvent e2, float dx, float dy) {
                if (zoom[0] > MIN_ZOOM + 0.01f) {
                    pan[0] -= dx;
                    pan[1] -= dy;
                    applyTransform.run();
                    return true;
                }
                return false;
            }
            @Override public boolean onFling(MotionEvent e1, MotionEvent e2, float vx, float vy) {
                if (zoom[0] > MIN_ZOOM + 0.01f || e1 == null || e2 == null) return false;
                float dx = e2.getX() - e1.getX();
                if (Math.abs(dx) > screen.dp(48) && Math.abs(vx) > 200) {
                    if (dx < 0) goTo.accept(page[0] + 1); else goTo.accept(page[0] - 1);
                    return true;
                }
                return false;
            }
        });
        picture.setOnTouchListener((v, event) -> {
            scaleDet.onTouchEvent(event);
            gestureDet.onTouchEvent(event);
            return true;
        });

        drawSlide.run();
    }

    private static void buildViewerUi(
            AirViews screen, LinearLayout target, PdfRenderer pdf, Object pdfLock, boolean[] closed,
            ExecutorService thumbExec, Bitmap[] thumbCache, int count, String title,
            boolean allowDownload, byte[] pdfBytes, String filename,
            int[] page, float[] zoom, float[] pan, boolean[] showThumbs, boolean[] isFullscreen,
            IntConsumer onPageChange, Runnable onToggleFullscreen) {

        int dp1 = screen.dp(1);
        LinearLayout root = screen.column();
        int sMode = (screen instanceof PortalViews) ? ((PortalViews) screen).mode : 0;
        root.setBackground(isFullscreen[0]
                ? screen.bg(screen.PAPER, 0)
                : LiquidGlass.surfaceDrawable(screen, sMode, screen.WHITE, screen.LINE, 14, 0.72f, false));
        LinearLayout.LayoutParams rootLp = new LinearLayout.LayoutParams(-1, isFullscreen[0] ? -1 : -2);
        if (!isFullscreen[0]) rootLp.topMargin = screen.dp(10);
        target.addView(root, rootLp);

        // Header: Title + Badge + [Thumbnails, Download, Fullscreen]
        LinearLayout header = screen.rowLayout();
        header.setPadding(screen.dp(12), screen.dp(8), screen.dp(8), screen.dp(8));
        header.setBackgroundColor(Color.TRANSPARENT);

        TextView titleView = screen.text(title == null || title.isEmpty() ? "Presentation" : title, 15, screen.INK, true);
        titleView.setSingleLine(true);
        titleView.setEllipsize(android.text.TextUtils.TruncateAt.END);
        header.addView(titleView, new LinearLayout.LayoutParams(0, -2, 1));

        final View headerBadgeView;
        final TextView headerBadge;
        LinearLayout.LayoutParams badgeLp = new LinearLayout.LayoutParams(-2, -2);
        badgeLp.leftMargin = screen.dp(8);
        badgeLp.rightMargin = screen.dp(4);
        if (screen instanceof PortalViews) {
            LiquidGlass.BadgeView bv = new LiquidGlass.BadgeView((PortalViews) screen, (page[0] + 1) + " / " + count, screen.MUTED, screen.PAPER, screen.LINE);
            headerBadgeView = bv;
            headerBadge = null;
            header.addView(bv, badgeLp);
        } else {
            TextView tv = screen.mono((page[0] + 1) + " / " + count, 12, screen.MUTED, true);
            tv.setPadding(screen.dp(9), screen.dp(3), screen.dp(9), screen.dp(3));
            tv.setBackground(screen.strokeBg(screen.PAPER, screen.LINE, 20));
            headerBadgeView = tv;
            headerBadge = tv;
            header.addView(tv, badgeLp);
        }

        ImageView thumbBtn = null;
        if (count > 1) {
            thumbBtn = iconButton(screen, R.drawable.ic_grid_2x2,
                    showThumbs[0] ? "Hide slide thumbnails" : "Show slide thumbnails",
                    showThumbs[0] ? screen.BLUE : screen.INK,
                    showThumbs[0] ? screen.ACCENT_SOFT : 0,
                    showThumbs[0] ? screen.BLUE : 0);
            header.addView(thumbBtn);
        }

        if (allowDownload && pdfBytes != null) {
            ImageView dlBtn = iconButton(screen, R.drawable.ic_download, "Download PDF", screen.INK, 0, 0);
            dlBtn.setOnClickListener(v -> savePdfToDownloads(screen, pdfBytes, filename));
            header.addView(dlBtn);
        }

        ImageView fsBtn = iconButton(screen,
                isFullscreen[0] ? R.drawable.ic_minimize : R.drawable.ic_maximize,
                isFullscreen[0] ? "Exit fullscreen" : "Enter fullscreen",
                isFullscreen[0] ? screen.BLUE : screen.INK,
                isFullscreen[0] ? screen.ACCENT_SOFT : 0,
                isFullscreen[0] ? screen.BLUE : 0);
        fsBtn.setOnClickListener(v -> {
            isFullscreen[0] = !isFullscreen[0];
            onToggleFullscreen.run();
        });
        header.addView(fsBtn);

        root.addView(header);
        screen.divider(root);

        // Stage container
        FrameLayout stageWrap = new FrameLayout(screen);
        stageWrap.setPadding(screen.dp(12), screen.dp(12), screen.dp(12), screen.dp(12));
        stageWrap.setBackgroundColor(Color.TRANSPARENT);
        stageWrap.setClipChildren(true);

        FrameLayout paperCard = new FrameLayout(screen);
        paperCard.setBackground(screen.bg(Color.WHITE, 8));
        paperCard.setClipToOutline(true);
        paperCard.setElevation(screen.dp(4));
        paperCard.setClipChildren(true);

        ImageView picture = new ImageView(screen);
        picture.setAdjustViewBounds(true);
        picture.setScaleType(ImageView.ScaleType.FIT_CENTER);
        paperCard.addView(picture, new FrameLayout.LayoutParams(-1, isFullscreen[0] ? -1 : -2, Gravity.CENTER));
        stageWrap.addView(paperCard, new FrameLayout.LayoutParams(-1, isFullscreen[0] ? -1 : -2, Gravity.CENTER));
        root.addView(stageWrap, isFullscreen[0] ? new LinearLayout.LayoutParams(-1, 0, 1) : new LinearLayout.LayoutParams(-1, -2));

        screen.divider(root);

        // Controls panel
        LinearLayout controls = screen.column();
        controls.setPadding(screen.dp(14), screen.dp(10), screen.dp(14), screen.dp(12));
        controls.setBackgroundColor(Color.TRANSPARENT);
        root.addView(controls);

        GlassControls.GlassRangeSlider slider = null;
        if (count > 1) {
            TextView progLabel = screen.text("Slide progress", 13, screen.MUTED, false);
            controls.addView(progLabel);
            int mode = (screen instanceof PortalViews) ? ((PortalViews) screen).mode : 0;
            slider = new GlassControls.GlassRangeSlider(screen, mode, screen.BLUE);
            slider.setMax(count - 1);
            slider.setProgress(page[0]);
            LinearLayout.LayoutParams slp = new LinearLayout.LayoutParams(-1, -2);
            slp.topMargin = screen.dp(4);
            slp.bottomMargin = screen.dp(6);
            controls.addView(slider, slp);
        }

        // Controls Row: [ < [ 20 ] / 20 > ] and [ ZoomOut | Fit | ZoomIn ]
        LinearLayout navRow = screen.rowLayout();
        controls.addView(navRow);

        ImageView prevBtn = iconButton(screen, R.drawable.ic_chevron_left, "Previous slide", screen.INK, 0, 0);
        navRow.addView(prevBtn);

        TextView jumpInput = screen.mono(String.valueOf(page[0] + 1), 14, screen.INK, true);
        jumpInput.setGravity(Gravity.CENTER);
        jumpInput.setMinWidth(screen.dp(50));
        jumpInput.setMinHeight(screen.dp(40));
        jumpInput.setPadding(screen.dp(10), screen.dp(6), screen.dp(10), screen.dp(6));
        jumpInput.setBackground(screen.strokeBg(screen.PAPER, screen.LINE, 8));
        jumpInput.setContentDescription("Current slide number");
        navRow.addView(jumpInput);

        TextView totalTxt = screen.mono(" / " + count, 14, screen.MUTED, false);
        totalTxt.setPadding(screen.dp(4), 0, screen.dp(4), 0);
        navRow.addView(totalTxt);

        ImageView nextBtn = iconButton(screen, R.drawable.ic_chevron, "Next slide", screen.INK, 0, 0);
        navRow.addView(nextBtn);

        navRow.addView(new View(screen), new LinearLayout.LayoutParams(0, 1, 1));

        LinearLayout zoomRow;
        if (screen instanceof PortalViews) {
            zoomRow = LiquidGlass.glassButtonGroup((PortalViews) screen, controls, 20);
            LinearLayout.LayoutParams zlp = new LinearLayout.LayoutParams(-2, -2);
            zlp.topMargin = screen.dp(8);
            zoomRow.setLayoutParams(zlp);
        } else {
            zoomRow = screen.rowLayout();
            LinearLayout.LayoutParams zlp = new LinearLayout.LayoutParams(-1, -2);
            zlp.topMargin = screen.dp(6);
            controls.addView(zoomRow, zlp);
        }

        ImageView zoomOutBtn = iconButton(screen, R.drawable.ic_zoom_out, "Zoom out", screen.INK, 0, 0);
        zoomRow.addView(zoomOutBtn);
        if (screen instanceof PortalViews) LiquidGlass.addGroupSeparator((PortalViews) screen, zoomRow);

        TextView zoomLabel = screen.mono("Fit", 13, screen.INK, true);
        zoomLabel.setGravity(Gravity.CENTER);
        zoomLabel.setMinWidth(screen.dp(56));
        zoomLabel.setMinHeight(screen.dp(44));
        zoomLabel.setPadding(screen.dp(8), 0, screen.dp(8), 0);
        zoomLabel.setContentDescription("Reset zoom to fit");
        zoomRow.addView(zoomLabel);
        if (screen instanceof PortalViews) LiquidGlass.addGroupSeparator((PortalViews) screen, zoomRow);

        ImageView zoomInBtn = iconButton(screen, R.drawable.ic_zoom_in, "Zoom in", screen.INK, 0, 0);
        zoomRow.addView(zoomInBtn);

        // Thumbnail strip
        HorizontalScrollView thumbScroll = new HorizontalScrollView(screen);
        thumbScroll.setHorizontalScrollBarEnabled(false);
        thumbScroll.setBackgroundColor(Color.TRANSPARENT);
        thumbScroll.setVisibility(showThumbs[0] && count > 1 ? View.VISIBLE : View.GONE);
        LinearLayout thumbList = screen.rowLayout();
        thumbList.setPadding(screen.dp(10), screen.dp(10), screen.dp(10), screen.dp(10));
        thumbScroll.addView(thumbList);
        root.addView(thumbScroll);

        final GlassControls.GlassRangeSlider finalSlider = slider;
        final LinearLayout[] thumbFrames = new LinearLayout[count];

        Runnable applyTransform = () -> {
            picture.setScaleX(zoom[0]);
            picture.setScaleY(zoom[0]);
            float maxTx = Math.max(0f, (picture.getWidth() * (zoom[0] - 1f)) * 0.5f);
            float maxTy = Math.max(0f, (picture.getHeight() * (zoom[0] - 1f)) * 0.5f);
            pan[0] = Math.max(-maxTx, Math.min(maxTx, pan[0]));
            pan[1] = Math.max(-maxTy, Math.min(maxTy, pan[1]));
            picture.setTranslationX(pan[0]);
            picture.setTranslationY(pan[1]);
            zoomLabel.setText(zoom[0] <= MIN_ZOOM + 0.01f ? "Fit" : Math.round(zoom[0] * 100) + "%");
            zoomOutBtn.setEnabled(zoom[0] > MIN_ZOOM + 0.01f);
            zoomOutBtn.setAlpha(zoomOutBtn.isEnabled() ? 1f : 0.4f);
            zoomInBtn.setEnabled(zoom[0] < MAX_ZOOM - 0.01f);
            zoomInBtn.setAlpha(zoomInBtn.isEnabled() ? 1f : 0.4f);
        };

        Runnable updateThumbHighlight = () -> {
            for (int i = 0; i < count; i++) {
                if (thumbFrames[i] == null) continue;
                boolean act = i == page[0];
                thumbFrames[i].setBackground(screen.strokeBg(screen.WHITE, act ? screen.BLUE : screen.LINE, 8));
                if (act) {
                    final View targetThumb = thumbFrames[i];
                    thumbScroll.post(() -> thumbScroll.smoothScrollTo(Math.max(0, targetThumb.getLeft() - screen.dp(40)), 0));
                }
            }
        };

        Runnable drawSlide = () -> {
            Bitmap bmp;
            synchronized (pdfLock) {
                if (closed[0]) return;
                try (PdfRenderer.Page p = pdf.openPage(page[0])) {
                    int baseW = Math.min(1600, screen.getResources().getDisplayMetrics().widthPixels);
                    int targetW = zoom[0] > 1.5f ? Math.min(2880, Math.round(baseW * 1.6f)) : baseW;
                    float scale = (float) targetW / p.getWidth();
                    int w = Math.max(1, Math.round(scale * p.getWidth()));
                    int h = Math.max(1, Math.round(scale * p.getHeight()));
                    bmp = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
                    bmp.eraseColor(Color.WHITE);
                    p.render(bmp, null, null, PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY);
                }
            }
            picture.setImageBitmap(bmp);
            int num = page[0] + 1;
            if (headerBadgeView instanceof LiquidGlass.BadgeView) {
                ((LiquidGlass.BadgeView) headerBadgeView).setText(num + " / " + count);
            } else if (headerBadge != null) {
                headerBadge.setText(num + " / " + count);
            }
            jumpInput.setText(String.valueOf(num));
            picture.setContentDescription("Slide " + num + " of " + count);
            prevBtn.setEnabled(page[0] > 0);
            prevBtn.setAlpha(page[0] > 0 ? 1f : 0.4f);
            nextBtn.setEnabled(page[0] < count - 1);
            nextBtn.setAlpha(page[0] < count - 1 ? 1f : 0.4f);
            if (finalSlider != null && finalSlider.getProgress() != page[0]) finalSlider.setProgress(page[0]);
            applyTransform.run();
            updateThumbHighlight.run();
            if (onPageChange != null) onPageChange.accept(num);
        };

        IntConsumer goTo = targetIndex -> {
            int clamped = Math.max(0, Math.min(count - 1, targetIndex));
            if (clamped == page[0]) return;
            page[0] = clamped;
            zoom[0] = MIN_ZOOM;
            pan[0] = 0f;
            pan[1] = 0f;
            drawSlide.run();
        };

        prevBtn.setOnClickListener(v -> goTo.accept(page[0] - 1));
        nextBtn.setOnClickListener(v -> goTo.accept(page[0] + 1));

        jumpInput.setOnClickListener(v -> {
            if (screen instanceof PortalViews) {
                PortalViews pv = (PortalViews) screen;
                final android.app.Dialog[] ref = new android.app.Dialog[1];
                ref[0] = GlassControls.showDialog(pv, "Go to slide (1–" + count + ")", null, body -> {
                    EditText input = GlassControls.glassInput(pv, body, "Slide number", InputType.TYPE_CLASS_NUMBER);
                    input.setText(String.valueOf(page[0] + 1));
                    input.selectAll();
                    LiquidGlass.glassButton(pv, body, "Go", 0, true, true, () -> {
                        try {
                            goTo.accept(Integer.parseInt(input.getText().toString().trim()) - 1);
                        } catch (NumberFormatException ignored) {}
                        if (ref[0] != null) ref[0].dismiss();
                    });
                });
            } else {
                EditText input = new EditText(screen);
                input.setInputType(InputType.TYPE_CLASS_NUMBER);
                input.setText(String.valueOf(page[0] + 1));
                input.selectAll();
                new AlertDialog.Builder(screen)
                        .setTitle("Go to slide (1–" + count + ")")
                        .setView(input)
                        .setNegativeButton("Cancel", null)
                        .setPositiveButton("Go", (d, w) -> {
                            try {
                                goTo.accept(Integer.parseInt(input.getText().toString().trim()) - 1);
                            } catch (NumberFormatException ignored) {}
                        }).show();
            }
        });

        if (finalSlider != null) {
            finalSlider.setOnChangeListener((progress, fromUser) -> {
                if (fromUser) goTo.accept(progress);
            });
        }

        zoomOutBtn.setOnClickListener(v -> {
            zoom[0] = Math.max(MIN_ZOOM, zoom[0] - ZOOM_STEP);
            if (zoom[0] <= MIN_ZOOM + 0.01f) { zoom[0] = MIN_ZOOM; pan[0] = 0f; pan[1] = 0f; }
            drawSlide.run();
        });
        zoomInBtn.setOnClickListener(v -> {
            zoom[0] = Math.min(MAX_ZOOM, zoom[0] + ZOOM_STEP);
            drawSlide.run();
        });
        zoomLabel.setOnClickListener(v -> {
            zoom[0] = MIN_ZOOM;
            pan[0] = 0f;
            pan[1] = 0f;
            drawSlide.run();
        });

        // Gestures: pinch-zoom, double-tap, pan when zoomed, swipe when Fit
        ScaleGestureDetector scaleDetector = new ScaleGestureDetector(screen, new ScaleGestureDetector.SimpleOnScaleGestureListener() {
            @Override public boolean onScale(ScaleGestureDetector d) {
                zoom[0] = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom[0] * d.getScaleFactor()));
                if (zoom[0] <= MIN_ZOOM + 0.01f) { zoom[0] = MIN_ZOOM; pan[0] = 0f; pan[1] = 0f; }
                applyTransform.run();
                return true;
            }
        });
        GestureDetector gestureDetector = new GestureDetector(screen, new GestureDetector.SimpleOnGestureListener() {
            @Override public boolean onDoubleTap(MotionEvent e) {
                if (zoom[0] > MIN_ZOOM + 0.01f) {
                    zoom[0] = MIN_ZOOM; pan[0] = 0f; pan[1] = 0f;
                } else {
                    zoom[0] = 2f;
                }
                drawSlide.run();
                return true;
            }
            @Override public boolean onScroll(MotionEvent e1, MotionEvent e2, float dx, float dy) {
                if (zoom[0] > MIN_ZOOM + 0.01f) {
                    pan[0] -= dx;
                    pan[1] -= dy;
                    applyTransform.run();
                    return true;
                }
                return false;
            }
            @Override public boolean onFling(MotionEvent e1, MotionEvent e2, float vx, float vy) {
                if (zoom[0] > MIN_ZOOM + 0.01f || e1 == null || e2 == null) return false;
                float dx = e2.getX() - e1.getX();
                if (Math.abs(dx) > screen.dp(48) && Math.abs(vx) > 200) {
                    if (dx < 0) goTo.accept(page[0] + 1); else goTo.accept(page[0] - 1);
                    return true;
                }
                return false;
            }
        });
        paperCard.setOnTouchListener((v, event) -> {
            if (zoom[0] > MIN_ZOOM + 0.01f || event.getPointerCount() > 1) {
                v.getParent().requestDisallowInterceptTouchEvent(true);
            }
            scaleDetector.onTouchEvent(event);
            gestureDetector.onTouchEvent(event);
            return true;
        });

        // Build thumbnail strip items lazily when toggled
        Runnable loadThumbs = () -> {
            if (thumbList.getChildCount() > 0) { updateThumbHighlight.run(); return; }
            for (int i = 0; i < count; i++) {
                final int idx = i;
                LinearLayout card = screen.column();
                card.setPadding(screen.dp(3), screen.dp(3), screen.dp(3), screen.dp(3));
                card.setBackground(screen.strokeBg(screen.WHITE, i == page[0] ? screen.BLUE : screen.LINE, 8));
                ImageView iv = new ImageView(screen);
                iv.setScaleType(ImageView.ScaleType.FIT_CENTER);
                iv.setBackgroundColor(Color.WHITE);
                card.addView(iv, screen.dp(92), screen.dp(52));
                TextView num = screen.mono(String.valueOf(i + 1), 11, screen.MUTED, true);
                num.setGravity(Gravity.CENTER);
                card.addView(num);
                card.setOnClickListener(v -> goTo.accept(idx));
                LinearLayout.LayoutParams tlp = new LinearLayout.LayoutParams(-2, -2);
                if (i > 0) tlp.leftMargin = screen.dp(8);
                thumbList.addView(card, tlp);
                thumbFrames[i] = card;

                if (thumbCache[i] != null) {
                    iv.setImageBitmap(thumbCache[i]);
                } else {
                    thumbExec.execute(() -> {
                        Bitmap tb = null;
                        synchronized (pdfLock) {
                            try (PdfRenderer.Page p = pdf.openPage(idx)) {
                                int tw = 192;
                                int th = Math.max(1, Math.round(tw * (float) p.getHeight() / p.getWidth()));
                                tb = Bitmap.createBitmap(tw, th, Bitmap.Config.ARGB_8888);
                                tb.eraseColor(Color.WHITE);
                                p.render(tb, null, null, PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY);
                            } catch (Exception ignored) {}
                        }
                        if (tb != null) {
                            thumbCache[idx] = tb;
                            final Bitmap finalTb = tb;
                            screen.runOnUiThread(() -> { if (iv.isAttachedToWindow()) iv.setImageBitmap(finalTb); });
                        }
                    });
                }
            }
            updateThumbHighlight.run();
        };

        if (thumbBtn != null) {
            final ImageView fThumbBtn = thumbBtn;
            thumbBtn.setOnClickListener(v -> {
                showThumbs[0] = !showThumbs[0];
                thumbScroll.setVisibility(showThumbs[0] ? View.VISIBLE : View.GONE);
                fThumbBtn.setColorFilter(showThumbs[0] ? screen.BLUE : screen.INK);
                fThumbBtn.setBackground(showThumbs[0] ? screen.strokeBg(screen.ACCENT_SOFT, screen.BLUE, 8) : null);
                if (showThumbs[0]) loadThumbs.run();
            });
            if (showThumbs[0]) loadThumbs.run();
        }

        drawSlide.run();
    }

    private static ImageView iconButton(AirViews screen, int resId, String desc, int tint, int fill, int border) {
        ImageView iv = new ImageView(screen);
        iv.setImageResource(resId);
        iv.setColorFilter(tint);
        iv.setContentDescription(desc);
        iv.setPadding(screen.dp(11), screen.dp(11), screen.dp(11), screen.dp(11));
        if (border != 0) iv.setBackground(screen.strokeBg(fill, border, 8));
        iv.setLayoutParams(new LinearLayout.LayoutParams(screen.dp(44), screen.dp(44)));
        iv.setFocusable(true);
        iv.setClickable(true);
        return iv;
    }

    private static byte[] readAllBytes(File file) throws IOException {
        try (InputStream in = new FileInputStream(file); ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            byte[] buf = new byte[8192];
            int n;
            while ((n = in.read(buf)) != -1) out.write(buf, 0, n);
            return out.toByteArray();
        }
    }

    private static void savePdfToDownloads(AirViews screen, byte[] bytes, String filename) {
        String safeName = (filename == null || filename.trim().isEmpty()) ? "air-slides.pdf" : filename.trim();
        if (!safeName.toLowerCase().endsWith(".pdf")) safeName += ".pdf";
        try {
            if (Build.VERSION.SDK_INT >= 29) {
                ContentValues cv = new ContentValues();
                cv.put(MediaStore.Downloads.DISPLAY_NAME, safeName);
                cv.put(MediaStore.Downloads.MIME_TYPE, "application/pdf");
                cv.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
                Uri uri = screen.getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, cv);
                if (uri == null) throw new IOException("Could not create download file.");
                try (OutputStream out = screen.getContentResolver().openOutputStream(uri)) {
                    if (out == null) throw new IOException("Could not write download file.");
                    out.write(bytes);
                }
            } else {
                File dir = Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS);
                if (!dir.exists()) dir.mkdirs();
                try (OutputStream out = new FileOutputStream(new File(dir, safeName))) {
                    out.write(bytes);
                }
            }
            if (screen instanceof PortalViews) {
                LiquidGlass.showToast((PortalViews) screen, "Saved " + safeName + " to Downloads", false);
            } else {
                Toast.makeText(screen, "Saved " + safeName + " to Downloads", Toast.LENGTH_SHORT).show();
            }
        } catch (Exception e) {
            if (screen instanceof PortalViews) {
                LiquidGlass.showToast((PortalViews) screen, "Could not save PDF: " + e.getMessage(), true);
            } else {
                Toast.makeText(screen, "Could not save PDF: " + e.getMessage(), Toast.LENGTH_SHORT).show();
            }
        }
    }

    static void image(AirViews screen, String url) {
        imageInto(screen, screen.body, url);
    }

    static void imageInto(AirViews screen, LinearLayout target, String url) {
        ImageView view = new ImageView(screen);
        view.setAdjustViewBounds(true);
        view.setContentDescription("Question diagram");
        target.addView(view, -1, -2);
        new Thread(() -> {
            HttpsURLConnection c = null;
            try {
                c = (HttpsURLConnection) new URL(url).openConnection();
                c.setConnectTimeout(8000);
                c.setReadTimeout(10000);
                try (InputStream in = c.getInputStream(); ByteArrayOutputStream out = new ByteArrayOutputStream()) {
                    byte[] buf = new byte[8192];
                    int n;
                    while ((n = in.read(buf)) != -1) {
                        if (out.size() + n > 8 * 1024 * 1024) throw new IOException("Image too large");
                        out.write(buf, 0, n);
                    }
                    byte[] bytes = out.toByteArray();
                    BitmapFactory.Options options = new BitmapFactory.Options();
                    options.inJustDecodeBounds = true;
                    BitmapFactory.decodeByteArray(bytes, 0, bytes.length, options);
                    options.inJustDecodeBounds = false;
                    options.inSampleSize = 1;
                    while (Math.max(options.outWidth, options.outHeight) / options.inSampleSize > 1800) options.inSampleSize *= 2;
                    Bitmap bmp = BitmapFactory.decodeByteArray(bytes, 0, bytes.length, options);
                    if (bmp == null) throw new IOException("Unsupported image");
                    screen.runOnUiThread(() -> { if (view.isAttachedToWindow()) view.setImageBitmap(bmp); });
                }
            } catch (Exception e) {
                screen.runOnUiThread(() -> { if (view.isAttachedToWindow()) screen.label(target, "The question diagram could not be loaded."); });
            } finally {
                if (c != null) c.disconnect();
            }
        }, "AIR diagram").start();
    }
}
