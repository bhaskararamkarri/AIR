package dev.air.study;

import android.animation.Animator;
import android.animation.AnimatorListenerAdapter;
import android.animation.ObjectAnimator;
import android.animation.ValueAnimator;
import android.annotation.SuppressLint;
import android.content.Context;
import android.content.res.ColorStateList;
import android.graphics.*;
import android.graphics.drawable.*;
import android.os.Build;
import android.view.*;
import android.view.animation.DecelerateInterpolator;
import android.view.animation.LinearInterpolator;
import android.view.animation.OvershootInterpolator;
import android.widget.*;
import androidx.core.graphics.ColorUtils;
import java.util.ArrayList;
import java.util.List;

/**
 * Native Android implementation of the bilalgursen/liquid-glass kit
 * (https://github.com/bilalgursen/liquid-glass) adapted with heavy
 * Apple-style frosted translucency, specular rims, Android 12+/13+ GPU
 * RenderEffect & AGSL RuntimeShader optics, and damped spring physics.
 */
final class LiquidGlass {
    private static final String AGSL_REFRACT = ""
            + "uniform shader contents;\n"
            + "uniform float2 size;\n"
            + "uniform float radius;\n"
            + "half4 main(float2 fragCoord) {\n"
            + "  float2 p = fragCoord - size * 0.5;\n"
            + "  float2 b = max(size * 0.5 - radius, float2(1.0));\n"
            + "  float2 d = abs(p) - b;\n"
            + "  float sdf = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;\n"
            + "  float bevel = clamp(1.0 - abs(sdf) / 3.2, 0.0, 1.0);\n"
            + "  float2 dir = length(p) > 0.001 ? normalize(p) : float2(0.0);\n"
            + "  float2 uv = clamp(fragCoord - dir * (bevel * bevel * 1.4), float2(0.0), size - 1.0);\n"
            + "  half4 col = contents.eval(uv);\n"
            + "  float rim = clamp(1.0 - abs(sdf + 0.8) / 2.0, 0.0, 1.0);\n"
            + "  float topLight = clamp(0.5 - p.y / max(size.y, 1.0), 0.0, 1.0);\n"
            + "  col.rgb += half3(rim * (0.08 + 0.12 * topLight));\n"
            + "  return col;\n"
            + "}\n";

    private LiquidGlass() {}

    static boolean isHardwareShaderSafe() {
        return Build.VERSION.SDK_INT >= 33 && !"robolectric".equalsIgnoreCase(Build.FINGERPRINT);
    }

    static boolean isBlurSafe() {
        return Build.VERSION.SDK_INT >= 31 && !"robolectric".equalsIgnoreCase(Build.FINGERPRINT);
    }

    static int glassStyleOf(Context ctx) {
        return (ctx instanceof PortalViews) ? ((PortalViews) ctx).glassStyle : 0;
    }

    static boolean reduceAnimOf(Context ctx) {
        return (ctx instanceof PortalViews) && ((PortalViews) ctx).reduceAnim;
    }

    static boolean hapticsOf(Context ctx) {
        return !(ctx instanceof PortalViews) || ((PortalViews) ctx).hapticsOn;
    }

    /** Ambient liquid mesh background behind frosted cards matching Opentune Light / Graphite / Pure Black OLED. */
    static Drawable ambientBackground(int mode, int paper, int blue, int[] tints) {
        if (mode == 2) {
            return new GradientDrawable(GradientDrawable.Orientation.TL_BR, new int[]{paper, paper, paper});
        }
        int t0 = tints != null && tints.length > 0 ? tints[0] : blue;
        int t1 = tints != null && tints.length > 1 ? tints[1] : t0;
        int t2 = tints != null && tints.length > 2 ? tints[2] : blue;
        boolean dark = PortalViews.isDarkMode(mode);
        if (dark) {
            int cTop = ColorUtils.blendARGB(paper, ColorUtils.blendARGB(t1, blue, 0.45f), 0.14f);
            int cMid = paper;
            int cBot = ColorUtils.blendARGB(paper, t0, 0.12f);
            return new GradientDrawable(GradientDrawable.Orientation.TL_BR, new int[]{cTop, cMid, cBot});
        }
        int cTop = ColorUtils.blendARGB(paper, ColorUtils.blendARGB(t1, blue, 0.55f), 0.24f);
        int cMid = ColorUtils.blendARGB(paper, ColorUtils.blendARGB(t0, t2, 0.50f), 0.14f);
        int cBot = ColorUtils.blendARGB(paper, ColorUtils.blendARGB(blue, t2, 0.45f), 0.22f);
        return new GradientDrawable(GradientDrawable.Orientation.TL_BR, new int[]{cTop, cMid, cBot});
    }

    /**
     * Light-mode calibrated frosted glass surface matching Opentune Glass.kt:
     * White @ 20%-30% frost film over blended base, diagonal specular rim gradient
     * (85% -> 30% -> 65% light / 60% -> 14% -> 44% dark), and crisp top-edge glint.
     */
    static Drawable surfaceDrawable(Context ctx, int mode, int baseFill, int lineCol, float radiusDp, float opacity, boolean elevatedShadow) {
        return new SpecularSurfaceDrawable(ctx, mode, baseFill, lineCol, radiusDp, opacity, elevatedShadow);
    }

    private static final class SpecularSurfaceDrawable extends Drawable {
        private final float radiusPx;
        private final float strokePx;
        private final float outlineAlpha;
        private final int topFill;
        private final int botFill;
        private final int rimStart;
        private final int rimMid;
        private final int rimEnd;
        private final int sheenTop;
        private final Paint fillPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint sheenPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint rimPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF rect = new RectF();
        private final RectF rimRect = new RectF();
        private final RectF outerShadowRect = new RectF();
        private final Paint outerShadowPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final boolean drawSoftHalo;

        SpecularSurfaceDrawable(Context ctx, int mode, int baseFill, int lineCol, float radiusDp, float opacity, boolean elevatedShadow) {
            float d = ctx.getResources().getDisplayMetrics().density;
            this.radiusPx = radiusDp * d;
            this.strokePx = Math.max(1f, (elevatedShadow ? 1.15f : 0.9f) * d);
            boolean dark = PortalViews.isDarkMode(mode);
            int neutralLift = mode == 2 ? 0xFF2D2D30 : 0xFF3A3A3C;
            boolean modalSurface = opacity >= 0.93f;
            int style = glassStyleOf(ctx); // 0=Crystal, 1=Frosted, 2=Solid
            this.outlineAlpha = modalSurface ? 0.48f : 0f;
            this.drawSoftHalo = elevatedShadow && !modalSurface && radiusDp > 0f;

            outerShadowPaint.setStyle(Paint.Style.STROKE);
            outerShadowPaint.setStrokeWidth(Math.max(1.5f, 2f * d));
            outerShadowPaint.setColor(dark ? 0x26000000 : 0x121D1D1F);

            if (dark) {
                float topRatio = (style == 2 || modalSurface) ? (style == 2 ? 1f : 0.86f)
                        : style == 1
                        ? (elevatedShadow ? 0.72f : 0.56f)
                        : (elevatedShadow ? Math.min(0.56f, opacity * 0.62f) : Math.max(0.24f, Math.min(0.46f, opacity * 0.54f)));
                float botRatio = (style == 2 || modalSurface) ? (style == 2 ? 1f : 0.78f)
                        : style == 1
                        ? (elevatedShadow ? 0.58f : 0.44f)
                        : Math.max(0.16f, topRatio * 0.70f);
                this.topFill = ColorUtils.setAlphaComponent(ColorUtils.blendARGB(baseFill, neutralLift, style == 2 ? 0.08f : 0.24f), Math.round(255 * topRatio));
                this.botFill = ColorUtils.setAlphaComponent(baseFill, Math.round(255 * botRatio));
                this.rimStart = ColorUtils.setAlphaComponent(style == 2 ? lineCol : Color.WHITE, style == 2 ? 0x90 : (elevatedShadow ? 0x99 : 0x6E));
                this.rimMid = ColorUtils.setAlphaComponent(style == 2 ? lineCol : Color.WHITE, style == 2 ? 0x70 : 0x24);
                this.rimEnd = ColorUtils.setAlphaComponent(style == 2 ? lineCol : Color.WHITE, style == 2 ? 0x90 : 0x66);
                this.sheenTop = style == 2 ? 0x0CFFFFFF : 0x28FFFFFF;
            } else {
                // Crystal (default translucent), Frosted (balanced blur feel), or Solid (Opentune Material high-contrast)
                float topRatio = (style == 2) ? 1f
                        : modalSurface ? 0.80f
                        : style == 1 ? (elevatedShadow ? 0.72f : 0.56f)
                        : (elevatedShadow ? Math.max(0.32f, Math.min(0.46f, opacity * 0.48f)) : Math.max(0.16f, Math.min(0.32f, opacity * 0.36f)));
                float botRatio = (style == 2) ? 1f
                        : modalSurface ? 0.70f
                        : style == 1 ? (elevatedShadow ? 0.54f : 0.40f)
                        : Math.max(0.08f, topRatio * 0.50f);
                int topBase = style == 2 ? baseFill : ColorUtils.blendARGB(baseFill, Color.WHITE, 0.35f);
                this.topFill = ColorUtils.setAlphaComponent(topBase, Math.round(255 * topRatio));
                this.botFill = ColorUtils.setAlphaComponent(baseFill, Math.round(255 * botRatio));
                int specHi = ColorUtils.blendARGB(lineCol, Color.WHITE, style == 2 ? 0.15f : 0.55f);
                this.rimStart = style == 2 ? lineCol : ColorUtils.setAlphaComponent(Color.WHITE, 0xD8);
                this.rimMid = style == 2 ? lineCol : ColorUtils.setAlphaComponent(specHi, elevatedShadow ? 0xA8 : 0x86);
                this.rimEnd = style == 2 ? lineCol : ColorUtils.setAlphaComponent(Color.WHITE, 0xB4);
                this.sheenTop = style == 2 ? 0x10FFFFFF : 0x44FFFFFF;
            }

            fillPaint.setStyle(Paint.Style.FILL);
            sheenPaint.setStyle(Paint.Style.FILL);
            rimPaint.setStyle(Paint.Style.STROKE);
            rimPaint.setStrokeWidth(strokePx);
        }

        @Override
        protected void onBoundsChange(Rect b) {
            super.onBoundsChange(b);
            if (b.isEmpty()) return;
            rect.set(b);
            rimRect.set(b);
            rimRect.inset(strokePx * 0.5f, strokePx * 0.5f);
            outerShadowRect.set(b);
            outerShadowRect.offset(0f, strokePx * 0.55f);
            fillPaint.setShader(new LinearGradient(b.left, b.top, b.left, b.bottom, topFill, botFill, Shader.TileMode.CLAMP));
            sheenPaint.setShader(new LinearGradient(b.left, b.top, b.left, b.top + b.height() * 0.46f, sheenTop, 0x00FFFFFF, Shader.TileMode.CLAMP));
            rimPaint.setShader(new LinearGradient(
                    b.left, b.top, b.right, b.bottom,
                    new int[]{rimStart, rimMid, rimEnd},
                    new float[]{0f, 0.45f, 1f},
                    Shader.TileMode.CLAMP));
        }

        @Override
        public void draw(Canvas canvas) {
            if (getBounds().isEmpty()) return;
            if (drawSoftHalo) {
                canvas.drawRoundRect(outerShadowRect, radiusPx, radiusPx, outerShadowPaint);
            }
            canvas.drawRoundRect(rect, radiusPx, radiusPx, fillPaint);
            canvas.drawRoundRect(rect, radiusPx, radiusPx, sheenPaint);
            float rr = Math.max(0f, radiusPx - strokePx * 0.5f);
            canvas.drawRoundRect(rimRect, rr, rr, rimPaint);
        }

        @Override public void setAlpha(int alpha) {
            fillPaint.setAlpha(alpha);
            sheenPaint.setAlpha(alpha);
            rimPaint.setAlpha(alpha);
            invalidateSelf();
        }
        @Override public void setColorFilter(ColorFilter cf) {
            fillPaint.setColorFilter(cf);
            sheenPaint.setColorFilter(cf);
            rimPaint.setColorFilter(cf);
            invalidateSelf();
        }
        @Override public void getOutline(Outline outline) {
            outline.setRoundRect(getBounds(), radiusPx);
            outline.setAlpha(outlineAlpha);
        }
        @Override public int getOpacity() { return PixelFormat.TRANSLUCENT; }
    }

    static Drawable tintedGlassDrawable(Context ctx, int tintFill, int rimTint, float radiusDp) {
        return new TintedGlassDrawable(ctx, tintFill, rimTint, radiusDp);
    }

    /** Single rounded drawable for tinted glass pills/buttons so Outline never falls back to a rectangular box. */
    private static final class TintedGlassDrawable extends Drawable {
        private final float radiusPx;
        private final float strokePx;
        private final int topCol;
        private final int botCol;
        private final Paint fillPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint glossPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint rimPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint haloPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF rect = new RectF();
        private final RectF rimRect = new RectF();
        private final RectF haloRect = new RectF();

        TintedGlassDrawable(Context ctx, int tintFill, int rimTint, float radiusDp) {
            float d = ctx.getResources().getDisplayMetrics().density;
            this.radiusPx = radiusDp * d;
            this.strokePx = Math.max(1f, d);
            this.topCol = ColorUtils.blendARGB(tintFill, Color.WHITE, 0.18f);
            this.botCol = tintFill;

            fillPaint.setStyle(Paint.Style.FILL);
            glossPaint.setStyle(Paint.Style.FILL);
            rimPaint.setStyle(Paint.Style.STROKE);
            rimPaint.setStrokeWidth(strokePx);
            rimPaint.setColor(ColorUtils.setAlphaComponent(rimTint, 0x58));

            haloPaint.setStyle(Paint.Style.STROKE);
            haloPaint.setStrokeWidth(Math.max(1.5f, 1.8f * d));
            haloPaint.setColor(0x16000000);
        }

        @Override
        protected void onBoundsChange(Rect b) {
            super.onBoundsChange(b);
            if (b.isEmpty()) return;
            rect.set(b);
            rimRect.set(b);
            rimRect.inset(strokePx * 0.5f, strokePx * 0.5f);
            haloRect.set(b);
            haloRect.offset(0f, strokePx * 0.6f);
            fillPaint.setShader(new LinearGradient(b.left, b.top, b.left, b.bottom, topCol, botCol, Shader.TileMode.CLAMP));
            glossPaint.setShader(new LinearGradient(b.left, b.top, b.left, b.top + b.height() * 0.5f, 0x40FFFFFF, 0x00FFFFFF, Shader.TileMode.CLAMP));
        }

        @Override
        public void draw(Canvas canvas) {
            if (getBounds().isEmpty()) return;
            canvas.drawRoundRect(haloRect, radiusPx, radiusPx, haloPaint);
            canvas.drawRoundRect(rect, radiusPx, radiusPx, fillPaint);
            canvas.drawRoundRect(rect, radiusPx, radiusPx, glossPaint);
            float rr = Math.max(0f, radiusPx - strokePx * 0.5f);
            canvas.drawRoundRect(rimRect, rr, rr, rimPaint);
        }

        @Override public void setAlpha(int alpha) {
            fillPaint.setAlpha(alpha);
            glossPaint.setAlpha(alpha);
            rimPaint.setAlpha(alpha);
            haloPaint.setAlpha(alpha);
            invalidateSelf();
        }
        @Override public void setColorFilter(ColorFilter cf) {
            fillPaint.setColorFilter(cf);
            glossPaint.setColorFilter(cf);
            rimPaint.setColorFilter(cf);
            haloPaint.setColorFilter(cf);
            invalidateSelf();
        }
        @Override public void getOutline(Outline outline) {
            outline.setRoundRect(getBounds(), radiusPx);
            outline.setAlpha(0f);
        }
        @Override public int getOpacity() { return PixelFormat.TRANSLUCENT; }
    }

    /** Applies optional AGSL lens refraction / RenderEffect on API 33+ hardware surfaces. */
    static void applyLensOptics(View view, float radiusDp) {
        if (!isHardwareShaderSafe()) return;
        view.addOnLayoutChangeListener((v, l, t, r, b, ol, ot, or, ob) -> {
            int w = r - l, h = b - t;
            if (w <= 0 || h <= 0) return;
            applyShaderEffectApi33(v, w, h, radiusDp);
        });
    }

    @android.annotation.TargetApi(33)
    private static void applyShaderEffectApi33(View v, int w, int h, float radiusDp) {
        try {
            RuntimeShader shader = new RuntimeShader(AGSL_REFRACT);
            shader.setFloatUniform("size", (float) w, (float) h);
            shader.setFloatUniform("radius", radiusDp * v.getResources().getDisplayMetrics().density);
            v.setRenderEffect(RenderEffect.createRuntimeShaderEffect(shader, "contents"));
        } catch (Throwable ignored) {}
    }

    private static final class TouchSpotlightDrawable extends Drawable {
        private float touchX = -1f, touchY = -1f, strength = 0f;
        private final boolean dark;
        private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF rect = new RectF();

        TouchSpotlightDrawable(boolean dark) {
            this.dark = dark;
        }

        void update(float x, float y, float s) {
            this.touchX = x;
            this.touchY = y;
            this.strength = Math.max(0f, Math.min(1f, s));
            invalidateSelf();
        }

        @Override
        public void draw(Canvas canvas) {
            if (strength < 0.01f || touchX < 0f || touchY < 0f) return;
            Rect b = getBounds();
            if (b.isEmpty()) return;
            rect.set(b);
            float rad = Math.max(12f, Math.max(b.width(), b.height()) * 0.62f);
            float alphaFactor = (dark ? 0.30f : 0.42f) * strength;
            int inner = ColorUtils.setAlphaComponent(Color.WHITE, Math.round(255 * alphaFactor));
            paint.setShader(new android.graphics.RadialGradient(touchX, touchY, rad, inner, 0x00FFFFFF, Shader.TileMode.CLAMP));
            canvas.drawRect(rect, paint);
        }

        @Override public void setAlpha(int alpha) { paint.setAlpha(alpha); }
        @Override public void setColorFilter(ColorFilter cf) { paint.setColorFilter(cf); }
        @Override public int getOpacity() { return PixelFormat.TRANSLUCENT; }
    }

    /**
     * Spring press-swell, opposite-touch pivot (`liquidTouch`), and finger radial spotlight (`touchLight`).
     */
    @SuppressLint("ClickableViewAccessibility")
    static void attachPressSwell(View v, boolean pull, Runnable onClick) {
        v.setFocusable(true);
        v.setClickable(true);
        v.setClipToOutline(true);
        if (v instanceof Button) v.setStateListAnimator(null);
        boolean dark = (v.getContext() instanceof PortalViews) && ((PortalViews) v.getContext()).isDark();
        TouchSpotlightDrawable spotlight = new TouchSpotlightDrawable(dark);
        RippleDrawable ripple = new RippleDrawable(ColorStateList.valueOf(0x1CA1A1A6), null, null);
        v.setForeground(new LayerDrawable(new Drawable[]{ripple, spotlight}));
        final float[] down = {0f, 0f};
        final float d = v.getResources().getDisplayMetrics().density;
        final float maxPull = 9f * d;
        v.setOnTouchListener((view, ev) -> {
            if (reduceAnimOf(view.getContext())) return false;
            int vw = Math.max(1, view.getWidth());
            int vh = Math.max(1, view.getHeight());
            switch (ev.getActionMasked()) {
                case MotionEvent.ACTION_DOWN:
                    down[0] = ev.getRawX();
                    down[1] = ev.getRawY();
                    float rx = Math.max(0f, Math.min(1f, ev.getX() / vw));
                    float ry = Math.max(0f, Math.min(1f, ev.getY() / vh));
                    view.setPivotX(vw * (1f - rx));
                    view.setPivotY(vh * (1f - ry));
                    float sx = 1f + Math.min(0.05f, (8f * d) / vw);
                    float sy = 1f + Math.min(0.05f, (5f * d) / vh);
                    view.animate().scaleX(sx).scaleY(sy).setDuration(140)
                            .setInterpolator(new DecelerateInterpolator()).start();
                    spotlight.update(ev.getX(), ev.getY(), 1f);
                    break;
                case MotionEvent.ACTION_MOVE:
                    spotlight.update(ev.getX(), ev.getY(), 1f);
                    if (pull) {
                        float dx = Math.max(-maxPull, Math.min(maxPull, (ev.getRawX() - down[0]) * 0.25f));
                        float dy = Math.max(-maxPull, Math.min(maxPull, (ev.getRawY() - down[1]) * 0.25f));
                        view.setTranslationX(dx);
                        view.setTranslationY(dy);
                    }
                    break;
                case MotionEvent.ACTION_UP:
                case MotionEvent.ACTION_CANCEL:
                    view.animate().scaleX(1f).scaleY(1f).translationX(0f).translationY(0f)
                            .setDuration(280).setInterpolator(new OvershootInterpolator(1.6f)).start();
                    spotlight.update(ev.getX(), ev.getY(), 0f);
                    break;
            }
            return false;
        });
        if (onClick != null) v.setOnClickListener(clicked -> {
            if (hapticsOf(clicked.getContext())) clicked.performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY);
            onClick.run();
        });
    }

    /** GlassCard container (heavy translucent frost + specular rim). */
    static LinearLayout glassCard(AirViews app, LinearLayout parent, int mode, int padDp, int radiusDp, boolean elevated) {
        LinearLayout c = app.column();
        c.setPadding(app.dp(padDp), app.dp(padDp), app.dp(padDp), app.dp(padDp));
        boolean dark = PortalViews.isDarkMode(mode);
        float opacity = elevated ? (dark ? 0.68f : 0.78f) : (dark ? 0.60f : 0.72f);
        c.setBackground(surfaceDrawable(app, mode, app.WHITE, app.LINE, radiusDp, opacity, elevated));
        c.setClipToOutline(true);
        c.setElevation(app.dp(elevated ? 6 : 2));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
        lp.topMargin = app.dp(8);
        if (parent != null) parent.addView(c, lp);
        return c;
    }

    /** GlassButton pill (`clear` frosted or `tinted` CTA) with press swell + pull physics. */
    static LinearLayout glassButton(PortalViews app, LinearLayout parent, String label, int iconRes, boolean tinted, boolean pull, Runnable action) {
        LinearLayout btn = app.rowLayout();
        btn.setGravity(Gravity.CENTER);
        btn.setMinimumHeight(app.dp(46));
        btn.setPadding(app.dp(18), app.dp(10), app.dp(18), app.dp(10));
        int fg = tinted ? app.CTA_FG : app.INK;
        if (tinted) {
            btn.setBackground(tintedGlassDrawable(app, app.CTA_BG, Color.WHITE, 24));
        } else {
            btn.setBackground(surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 24, app.isDark() ? 0.64f : 0.76f, false));
        }
        btn.setElevation(app.dp(tinted ? 4 : 2));
        if (iconRes != 0) {
            btn.addView(app.glyph(iconRes, fg), app.dp(17), app.dp(17));
            app.spaceRow(btn, 8);
        }
        btn.addView(app.text(label, 14, fg, true));
        attachPressSwell(btn, pull, action);
        if (parent != null) {
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
            lp.topMargin = app.dp(9);
            parent.addView(btn, lp);
        }
        return btn;
    }

    /** GlassBadge: translucent pill with animated specular sheen (`NEET YYYY`, `N facts`, `N / M`). */
    static final class BadgeView extends FrameLayout {
        private float sweepPhase = -0.35f;
        private final Paint sweepPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final TextView labelView;
        private ValueAnimator anim;

        BadgeView(PortalViews app, String label, int fg, int fill, int border) {
            super(app);
            setBackground(surfaceDrawable(app, app.mode, fill, border, 20, app.isDark() ? 0.68f : 0.78f, false));
            setClipToOutline(true);
            labelView = app.mono(label, 12, fg, true);
            labelView.setPadding(app.dp(12), app.dp(5), app.dp(12), app.dp(5));
            addView(labelView, new LayoutParams(-2, -2, Gravity.CENTER));
            sweepPaint.setStyle(Paint.Style.FILL);
        }

        void setText(String text) { labelView.setText(text); }

        @Override protected void onAttachedToWindow() {
            super.onAttachedToWindow();
            if ("robolectric".equalsIgnoreCase(Build.FINGERPRINT) || reduceAnimOf(getContext())) return;
            anim = ValueAnimator.ofFloat(-0.4f, 1.4f);
            anim.setDuration(2600);
            anim.setRepeatCount(ValueAnimator.INFINITE);
            anim.setInterpolator(new LinearInterpolator());
            anim.addUpdateListener(a -> {
                sweepPhase = (float) a.getAnimatedValue();
                invalidate();
            });
            anim.start();
        }

        @Override protected void onDetachedFromWindow() {
            if (anim != null) { anim.cancel(); anim = null; }
            super.onDetachedFromWindow();
        }

        @Override protected void dispatchDraw(Canvas canvas) {
            super.dispatchDraw(canvas);
            int w = getWidth(), h = getHeight();
            if (w <= 0 || h <= 0) return;
            float cx = sweepPhase * w;
            float band = Math.max(24f, w * 0.28f);
            sweepPaint.setShader(new LinearGradient(cx - band, 0, cx + band, h,
                    new int[]{0x00FFFFFF, 0x3CFFFFFF, 0x00FFFFFF}, new float[]{0f, 0.5f, 1f}, Shader.TileMode.CLAMP));
            canvas.drawRect(0, 0, w, h, sweepPaint);
        }
    }

    /**
     * GlassActionButton (Merge verb): idle `[Label]  ( -> )` with detached droplet
     * that melts into `[Pending  (o)]`, celebrates `[Success  (v)]`, or recovers on error.
     */
    static final class ActionButton extends LinearLayout {
        private final PortalViews app;
        private final TextView labelView;
        private final FrameLayout droplet;
        private final ImageView iconView;
        private final ProgressBar spinner;
        private final View gap;
        private final String idleLabel, pendingLabel, successLabel, errorLabel;
        private int state = 0; // 0 idle, 1 pending, 2 success

        ActionButton(PortalViews app, String idleLabel, String pendingLabel, String successLabel, String errorLabel,
                     boolean primary, java.util.function.Consumer<ActionButton> onTrigger) {
            super(app);
            this.app = app;
            this.idleLabel = idleLabel;
            this.pendingLabel = pendingLabel;
            this.successLabel = successLabel;
            this.errorLabel = errorLabel;

            setOrientation(HORIZONTAL);
            setGravity(Gravity.CENTER_VERTICAL);

            LinearLayout body = app.rowLayout();
            body.setGravity(Gravity.CENTER);
            body.setMinimumHeight(app.dp(46));
            body.setPadding(app.dp(18), app.dp(10), app.dp(18), app.dp(10));
            int fg = primary ? app.CTA_FG : app.INK;
            body.setBackground(primary
                    ? tintedGlassDrawable(app, app.CTA_BG, Color.WHITE, 24)
                    : surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 24, 0.80f, false));
            body.setElevation(app.dp(3));

            labelView = app.text(idleLabel, 14, fg, true);
            body.addView(labelView);

            gap = new View(app);
            addView(body, new LayoutParams(0, -2, 1));
            addView(gap, new LayoutParams(app.dp(8), 1));

            droplet = new FrameLayout(app);
            droplet.setBackground(primary
                    ? tintedGlassDrawable(app, app.BLUE, Color.WHITE, 23)
                    : surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 23, 0.84f, false));
            droplet.setElevation(app.dp(4));

            iconView = app.glyph(R.drawable.ic_go, primary ? Color.WHITE : app.INK);
            droplet.addView(iconView, new FrameLayout.LayoutParams(app.dp(18), app.dp(18), Gravity.CENTER));

            spinner = new ProgressBar(app);
            spinner.setIndeterminate(true);
            spinner.setVisibility(GONE);
            spinner.getIndeterminateDrawable().setColorFilter(primary ? Color.WHITE : app.BLUE, PorterDuff.Mode.SRC_IN);
            droplet.addView(spinner, new FrameLayout.LayoutParams(app.dp(20), app.dp(20), Gravity.CENTER));

            addView(droplet, new LayoutParams(app.dp(46), app.dp(46)));

            attachPressSwell(this, true, () -> {
                if (state == 1) return;
                setPending();
                onTrigger.accept(this);
            });
        }

        void setPending() {
            state = 1;
            labelView.setText(pendingLabel);
            iconView.setVisibility(GONE);
            spinner.setVisibility(VISIBLE);
            animateGap(0);
            droplet.animate().translationX(-app.dp(6)).scaleX(1.04f).scaleY(1.04f).setDuration(200).start();
        }

        void setSuccess() {
            state = 2;
            labelView.setText(successLabel);
            spinner.setVisibility(GONE);
            iconView.setImageResource(R.drawable.ic_check);
            iconView.setVisibility(VISIBLE);
            droplet.animate().translationX(-app.dp(6)).scaleX(1.12f).scaleY(1.12f).setDuration(180)
                    .withEndAction(() -> droplet.animate().scaleX(1f).scaleY(1f).setDuration(200).start()).start();
        }

        void setFailed() {
            state = 0;
            labelView.setText(errorLabel == null || errorLabel.isEmpty() ? idleLabel : errorLabel);
            spinner.setVisibility(GONE);
            iconView.setImageResource(R.drawable.ic_go);
            iconView.setVisibility(VISIBLE);
            animateGap(app.dp(8));
            droplet.animate().translationX(0f).scaleX(1f).scaleY(1f).setDuration(240)
                    .setInterpolator(new OvershootInterpolator(1.5f)).start();
        }

        private void animateGap(int targetPx) {
            ValueAnimator a = ValueAnimator.ofInt(gap.getLayoutParams().width, targetPx);
            a.setDuration(220);
            a.addUpdateListener(val -> {
                gap.getLayoutParams().width = (int) val.getAnimatedValue();
                gap.requestLayout();
            });
            a.start();
        }
    }

    /** GlassTabs with animated travelling GlassLens pill indicator (`Travel` verb). */
    static HorizontalScrollView glassTabs(PortalViews app, LinearLayout parent, String[] labels, int activeIndex, java.util.function.IntConsumer onSelect) {
        HorizontalScrollView strip = new HorizontalScrollView(app);
        strip.setHorizontalScrollBarEnabled(false);
        strip.setFillViewport(true);

        FrameLayout track = new FrameLayout(app);
        track.setBackground(surfaceDrawable(app, app.mode, app.elevated, app.LINE, 20, app.isDark() ? 0.55f : 0.68f, false));
        track.setPadding(app.dp(4), app.dp(4), app.dp(4), app.dp(4));

        // Travelling lens pill behind active item (never MATCH_PARENT inside wrap FrameLayout, 0 elevation so text paints on top)
        View lens = new View(app);
        lens.setBackground(tintedGlassDrawable(app, app.CTA_BG, Color.WHITE, 16));
        FrameLayout.LayoutParams lensLp = new FrameLayout.LayoutParams(app.dp(72), app.dp(42));
        track.addView(lens, lensLp);

        LinearLayout row = new LinearLayout(app);
        row.setOrientation(LinearLayout.HORIZONTAL);
        List<TextView> items = new ArrayList<>();
        final int[] curIdx = {Math.max(0, Math.min(labels.length - 1, activeIndex))};

        Runnable positionLensImmediate = () -> row.post(() -> {
            if (curIdx[0] < 0 || curIdx[0] >= items.size()) return;
            View target = items.get(curIdx[0]);
            if (target.getWidth() <= 0 || target.getHeight() <= 0) return;
            if (lensLp.width != target.getWidth() || lensLp.height != target.getHeight()) {
                lensLp.width = target.getWidth();
                lensLp.height = target.getHeight();
                lens.setLayoutParams(lensLp);
            }
            lens.setTranslationX(target.getLeft());
            lens.setTranslationY(target.getTop());
        });

        for (int i = 0; i < labels.length; i++) {
            final int idx = i;
            boolean active = i == curIdx[0];
            TextView t = app.text(labels[i], 13, active ? app.CTA_FG : app.MUTED, true);
            t.setSingleLine(true);
            t.setGravity(Gravity.CENTER);
            t.setMinHeight(app.dp(42));
            t.setPadding(app.dp(6), 0, app.dp(6), 0);
            t.setSelected(active);
            t.setClickable(true);
            t.setFocusable(true);
            t.setOnClickListener(v -> {
                if (idx != curIdx[0]) {
                    int old = curIdx[0];
                    curIdx[0] = idx;
                    for (int k = 0; k < items.size(); k++) {
                        boolean sel = k == idx;
                        items.get(k).setSelected(sel);
                        items.get(k).setTextColor(sel ? app.CTA_FG : app.MUTED);
                    }
                    View from = items.get(old);
                    View to = items.get(idx);
                    if (to.getWidth() > 0) {
                        animateStretchLens(lens, lensLp, from.getLeft(), from.getLeft() + from.getWidth(),
                                to.getLeft(), to.getLeft() + to.getWidth());
                    }
                }
                onSelect.accept(idx);
            });
            items.add(t);
            row.addView(t, new LinearLayout.LayoutParams(0, -2, 1));
        }

        row.addOnLayoutChangeListener((v, l, t, r, b, ol, ot, or, ob) -> positionLensImmediate.run());
        track.addView(row, new FrameLayout.LayoutParams(-1, -2));
        strip.addView(track, new FrameLayout.LayoutParams(-1, -2));

        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
        lp.topMargin = app.dp(12);
        lp.bottomMargin = app.dp(8);
        if (parent != null) parent.addView(strip, lp);
        return strip;
    }

    /** Opentune StretchLens dual-edge spring animation: leading edge leads, trailing edge follows. */
    private static void animateStretchLens(
            View lens, FrameLayout.LayoutParams lp,
            float startLeft, float startRight,
            float endLeft, float endRight) {
        final boolean movingRight = endLeft >= startLeft;
        ValueAnimator anim = ValueAnimator.ofFloat(0f, 1f);
        anim.setDuration(320);
        anim.addUpdateListener(a -> {
            float t = (float) a.getAnimatedValue();
            float lead = (float) (1.0 - Math.pow(1.0 - t, 2.4));
            float trail = (float) Math.pow(t, 1.35);
            float fL = movingRight ? trail : lead;
            float fR = movingRight ? lead : trail;
            float curL = startLeft + (endLeft - startLeft) * fL;
            float curR = startRight + (endRight - startRight) * fR;
            lp.width = Math.max(1, Math.round(curR - curL));
            lens.setLayoutParams(lp);
            lens.setTranslationX(curL);
        });
        anim.start();
    }

    /** Floating bottom navigation dock with sliding StretchLens pill. */
    static View addFloatingGlassDock(PortalViews app, FrameLayout content, String[] destinations, int[] navIcons, String active, java.util.function.Consumer<String> onNavigate) {
        return addFloatingDockWithSearchOrb(app, content, destinations, navIcons, active, onNavigate, null);
    }

    /** Opentune BottomChrome: DockPill (`Home | Study | Exams | Profile`) paired with circular SearchOrb. */
    static View addFloatingDockWithSearchOrb(
            PortalViews app,
            FrameLayout content,
            String[] destinations,
            int[] navIcons,
            String active,
            java.util.function.Consumer<String> onNavigate,
            Runnable onSearch) {
        LinearLayout bottomRow = app.rowLayout();
        bottomRow.setGravity(Gravity.CENTER_VERTICAL);

        FrameLayout dockShell = new FrameLayout(app);
        dockShell.setPadding(app.dp(6), app.dp(5), app.dp(6), app.dp(5));
        dockShell.setBackground(surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 36, app.isDark() ? 0.80f : 0.90f, true));
        dockShell.setClipToOutline(true);
        dockShell.setElevation(app.dp(12));

        View activeLens = new View(app);
        int pillBg = ColorUtils.blendARGB(app.WHITE, app.BLUE, app.isDark() ? 0.28f : 0.16f);
        activeLens.setBackground(surfaceDrawable(app, app.mode, pillBg, app.BLUE, 30, 0.88f, false));
        FrameLayout.LayoutParams lensLp = new FrameLayout.LayoutParams(app.dp(72), app.dp(50));
        dockShell.addView(activeLens, lensLp);

        LinearLayout navRow = new LinearLayout(app);
        navRow.setOrientation(LinearLayout.HORIZONTAL);
        List<LinearLayout> tabs = new ArrayList<>();
        int activeIdx = 0;
        for (int i = 0; i < destinations.length; i++) if (destinations[i].equals(active)) activeIdx = i;

        for (int i = 0; i < destinations.length; i++) {
            final int idx = i;
            final String dest = destinations[i];
            boolean selected = dest.equals(active);
            LinearLayout item = app.column();
            item.setGravity(Gravity.CENTER);
            item.setMinimumHeight(app.dp(48));
            int hPad = destinations.length >= 5 ? app.dp(2) : app.dp(4);
            item.setPadding(hPad, app.dp(4), hPad, app.dp(4));
            int tint = selected ? app.BLUE : app.MUTED;
            item.addView(app.glyph(navIcons[i], tint), app.dp(18), app.dp(18));
            app.space(item, 2);
            TextView caption = app.text(dest, destinations.length >= 5 ? 11 : 12, tint, selected);
            caption.setSingleLine(true);
            caption.setGravity(Gravity.CENTER);
            item.addView(caption);
            item.setSelected(selected);
            item.setContentDescription(dest);
            final int fromIdx = activeIdx;
            attachPressSwell(item, false, () -> {
                if (idx != fromIdx && fromIdx < tabs.size()) {
                    View f = tabs.get(fromIdx), to = tabs.get(idx);
                    if (to.getWidth() > 0 && f.getWidth() > 0) {
                        animateStretchLens(activeLens, lensLp, f.getLeft(), f.getLeft() + f.getWidth(),
                                to.getLeft(), to.getLeft() + to.getWidth());
                    }
                }
                onNavigate.accept(dest);
            });
            tabs.add(item);
            navRow.addView(item, new LinearLayout.LayoutParams(0, -2, 1));
        }

        final int selIndex = activeIdx;
        navRow.addOnLayoutChangeListener((v, l, t, r, b, ol, ot, or, ob) -> navRow.post(() -> {
            View target = tabs.get(selIndex);
            if (target.getWidth() > 0 && target.getHeight() > 0) {
                if (lensLp.width != target.getWidth() || lensLp.height != target.getHeight()) {
                    lensLp.width = target.getWidth();
                    lensLp.height = target.getHeight();
                    activeLens.setLayoutParams(lensLp);
                }
                activeLens.setTranslationX(target.getLeft());
                activeLens.setTranslationY(target.getTop());
            }
        }));

        dockShell.addView(navRow, new FrameLayout.LayoutParams(-1, -2));
        bottomRow.addView(dockShell, new LinearLayout.LayoutParams(0, -2, 1));

        if (onSearch != null) {
            app.spaceRow(bottomRow, 8);
            FrameLayout orb = new FrameLayout(app);
            orb.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_YES);
            orb.setContentDescription("Quick search");
            orb.setBackground(surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 30, app.isDark() ? 0.80f : 0.90f, true));
            orb.setClipToOutline(true);
            orb.setElevation(app.dp(12));
            ImageView sIcon = app.glyph(R.drawable.ic_search, app.INK);
            orb.addView(sIcon, new FrameLayout.LayoutParams(app.dp(22), app.dp(22), Gravity.CENTER));
            attachPressSwell(orb, true, onSearch);
            bottomRow.addView(orb, new LinearLayout.LayoutParams(app.dp(58), app.dp(58)));
        }

        FrameLayout.LayoutParams lp = new FrameLayout.LayoutParams(-1, -2, Gravity.BOTTOM | Gravity.CENTER_HORIZONTAL);
        lp.setMargins(app.dp(12), 0, app.dp(12), app.dp(12));
        content.addView(bottomRow, lp);
        return bottomRow;
    }

    /** Opentune TopEdgeFrost progressive blur/fade strip under the top edge when scrolling. */
    static final class TopEdgeFrostView extends View {
        private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final int edgeColor;

        TopEdgeFrostView(Context ctx, int edgeColor) {
            super(ctx);
            this.edgeColor = edgeColor;
        }

        @Override
        protected void onSizeChanged(int w, int h, int oldw, int oldh) {
            super.onSizeChanged(w, h, oldw, oldh);
            if (h <= 0) return;
            paint.setShader(new LinearGradient(
                    0f, 0f, 0f, h,
                    new int[]{
                            ColorUtils.setAlphaComponent(edgeColor, 0xD8),
                            ColorUtils.setAlphaComponent(edgeColor, 0x58),
                            ColorUtils.setAlphaComponent(edgeColor, 0x00)
                    },
                    new float[]{0f, 0.55f, 1f},
                    Shader.TileMode.CLAMP));
        }

        @Override
        protected void onDraw(Canvas canvas) {
            if (getWidth() > 0 && getHeight() > 0) canvas.drawRect(0f, 0f, getWidth(), getHeight(), paint);
        }
    }

    /** Opentune Components.kt Placeholder: frosted skeleton card with sweeping diagonal shimmer. */
    static final class SkeletonView extends View {
        private float sweep = -0.3f;
        private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF rect = new RectF();
        private final float radiusPx;
        private final int baseFill;
        private final int sweepCol;
        private ValueAnimator anim;

        SkeletonView(Context ctx, int mode, int baseFill, int lineCol, float radiusDp) {
            super(ctx);
            float d = ctx.getResources().getDisplayMetrics().density;
            this.radiusPx = radiusDp * d;
            boolean dark = PortalViews.isDarkMode(mode);
            this.baseFill = ColorUtils.setAlphaComponent(baseFill, dark ? 0x48 : 0x8C);
            this.sweepCol = dark ? 0x26FFFFFF : 0x70FFFFFF;
            setBackground(surfaceDrawable(ctx, mode, baseFill, lineCol, radiusDp, dark ? 0.45f : 0.65f, false));
        }

        @Override
        protected void onAttachedToWindow() {
            super.onAttachedToWindow();
            if ("robolectric".equalsIgnoreCase(Build.FINGERPRINT) || reduceAnimOf(getContext())) return;
            anim = ValueAnimator.ofFloat(-0.4f, 1.4f);
            anim.setDuration(1400);
            anim.setRepeatCount(ValueAnimator.INFINITE);
            anim.setInterpolator(new LinearInterpolator());
            anim.addUpdateListener(a -> { sweep = (float) a.getAnimatedValue(); invalidate(); });
            anim.start();
        }

        @Override
        protected void onDetachedFromWindow() {
            if (anim != null) { anim.cancel(); anim = null; }
            super.onDetachedFromWindow();
        }

        @Override
        protected void onDraw(Canvas canvas) {
            int w = getWidth(), h = getHeight();
            if (w <= 0 || h <= 0) return;
            rect.set(0f, 0f, w, h);
            float cx = sweep * w;
            float band = Math.max(32f, w * 0.35f);
            paint.setShader(new LinearGradient(
                    cx - band, 0f, cx + band, h,
                    new int[]{baseFill, sweepCol, baseFill},
                    new float[]{0f, 0.5f, 1f},
                    Shader.TileMode.CLAMP));
            canvas.drawRoundRect(rect, radiusPx, radiusPx, paint);
        }
    }

    /** Unified glass button group with hairline separators (`Share` verb). */
    static LinearLayout glassButtonGroup(PortalViews app, LinearLayout parent, float radiusDp) {
        LinearLayout grp = app.rowLayout();
        grp.setPadding(app.dp(4), app.dp(4), app.dp(4), app.dp(4));
        grp.setBackground(surfaceDrawable(app, app.mode, app.WHITE, app.LINE, radiusDp, app.isDark() ? 0.68f : 0.80f, false));
        grp.setElevation(app.dp(2));
        if (parent != null) parent.addView(grp);
        return grp;
    }

    static void addGroupSeparator(PortalViews app, LinearLayout group) {
        View sep = new View(app);
        sep.setBackgroundColor(ColorUtils.setAlphaComponent(app.LINE, 0xCC));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(Math.max(1, app.dp(1)), app.dp(20));
        lp.setMargins(app.dp(2), 0, app.dp(2), 0);
        group.addView(sep, lp);
    }

    /** Floating frosted GlassToaster notification banner. */
    static void showToast(PortalViews app, String message, boolean error) {
        if (app.page == null || message == null || message.trim().isEmpty()) return;
        ViewGroup decor = app.getWindow() == null ? null : (ViewGroup) app.getWindow().getDecorView();
        if (!(decor instanceof FrameLayout)) return;
        FrameLayout overlay = (FrameLayout) decor;

        LinearLayout pill = app.rowLayout();
        pill.setPadding(app.dp(16), app.dp(12), app.dp(16), app.dp(12));
        int fill = error ? app.NEG_SOFT : app.WHITE;
        int rim = error ? app.NEG : app.LINE;
        pill.setBackground(surfaceDrawable(app, app.mode, fill, rim, 24, 0.90f, true));
        pill.setElevation(app.dp(14));
        pill.addView(app.glyph(error ? R.drawable.ic_alert : R.drawable.ic_check, error ? app.NEG : app.POS), app.dp(16), app.dp(16));
        app.spaceRow(pill, 8);
        pill.addView(app.text(message, 13, app.INK, true));

        FrameLayout.LayoutParams lp = new FrameLayout.LayoutParams(-2, -2, Gravity.TOP | Gravity.CENTER_HORIZONTAL);
        lp.topMargin = app.dp(52);
        overlay.addView(pill, lp);

        pill.setAlpha(0f);
        pill.setTranslationY(-app.dp(20));
        pill.animate().alpha(1f).translationY(0f).setDuration(240).setInterpolator(new OvershootInterpolator(1.2f)).start();

        Runnable dismiss = () -> {
            if (!pill.isAttachedToWindow()) return;
            pill.animate().alpha(0f).translationY(-app.dp(16)).setDuration(180)
                    .setListener(new AnimatorListenerAdapter() {
                        @Override public void onAnimationEnd(Animator a) { overlay.removeView(pill); }
                    }).start();
        };
        pill.setOnClickListener(v -> dismiss.run());
        pill.postDelayed(dismiss, 2600L);
    }

    /**
     * Animated AIR brand mark (4 ascending bars + concentric radar rings + sweeping upward arrow)
     * inspired by Opentune's MarkRefresh.kt / LogoMark: fills left-to-right on pull, then pulses
     * in a harmonic wave with a diagonal specular sweep while loading.
     */
    static final class AirLogoMarkView extends View {
        private static final float[][] BARS = {
                {13f, 42f, 20f, 53f},
                {23f, 35f, 30f, 53f},
                {33f, 28f, 40f, 53f},
                {43f, 20f, 50f, 53f}
        };
        private final Paint faintPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint ringPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint accentPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint sheenPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint arrowPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint headPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF barRect = new RectF();
        private final Path arrowPath = new Path();
        private final Path arrowSubPath = new Path();
        private final Path headPath = new Path();
        private final PathMeasure arrowMeasure = new PathMeasure();
        private final int accentStart;
        private final int accentEnd;
        private final int faintColor;
        private float pullFraction = 1f;
        private float wavePhase = 0f;
        private boolean animating;
        private ValueAnimator anim;

        AirLogoMarkView(Context ctx, int mode, int accentCol, int inkCol, boolean autoAnimate) {
            super(ctx);
            this.accentStart = accentCol;
            this.accentEnd = ColorUtils.blendARGB(accentCol, 0xFFFF801F, 0.35f);
            this.faintColor = ColorUtils.setAlphaComponent(inkCol, PortalViews.isDarkMode(mode) ? 0x42 : 0x38);
            this.animating = autoAnimate;
            this.pullFraction = autoAnimate ? 1f : 0f;

            faintPaint.setStyle(Paint.Style.FILL);
            faintPaint.setColor(faintColor);

            ringPaint.setStyle(Paint.Style.STROKE);
            ringPaint.setStrokeWidth(0.9f);
            ringPaint.setColor(ColorUtils.setAlphaComponent(inkCol, PortalViews.isDarkMode(mode) ? 0x26 : 0x1E));

            accentPaint.setStyle(Paint.Style.FILL);
            sheenPaint.setStyle(Paint.Style.FILL);

            arrowPaint.setStyle(Paint.Style.STROKE);
            arrowPaint.setStrokeCap(Paint.Cap.ROUND);
            arrowPaint.setStrokeJoin(Paint.Join.ROUND);
            arrowPaint.setStrokeWidth(2.6f);

            headPaint.setStyle(Paint.Style.FILL);

            arrowPath.moveTo(13f, 38f);
            arrowPath.quadTo(32f, 31f, 48.5f, 13.5f);
            arrowMeasure.setPath(arrowPath, false);

            headPath.moveTo(51.2f, 11f);
            headPath.lineTo(43.2f, 13.6f);
            headPath.lineTo(46.8f, 16.6f);
            headPath.lineTo(49.6f, 19.6f);
            headPath.close();
        }

        void setPullFraction(float fraction) {
            this.pullFraction = Math.max(0f, Math.min(1f, fraction));
            invalidate();
        }

        void setAnimating(boolean active) {
            if (this.animating == active) return;
            this.animating = active;
            if (active) {
                this.pullFraction = 1f;
                startLoop();
            } else {
                stopLoop();
                invalidate();
            }
        }

        private void startLoop() {
            if ("robolectric".equalsIgnoreCase(Build.FINGERPRINT) || reduceAnimOf(getContext())) return;
            if (anim != null && anim.isRunning()) return;
            anim = ValueAnimator.ofFloat(0f, 1f);
            anim.setDuration(1100);
            anim.setRepeatCount(ValueAnimator.INFINITE);
            anim.setInterpolator(new LinearInterpolator());
            anim.addUpdateListener(a -> {
                wavePhase = (float) a.getAnimatedValue();
                invalidate();
            });
            anim.start();
        }

        private void stopLoop() {
            if (anim != null) {
                anim.cancel();
                anim = null;
            }
        }

        @Override
        protected void onAttachedToWindow() {
            super.onAttachedToWindow();
            if (animating) startLoop();
        }

        @Override
        protected void onDetachedFromWindow() {
            stopLoop();
            super.onDetachedFromWindow();
        }

        @Override
        protected void onSizeChanged(int w, int h, int oldw, int oldh) {
            super.onSizeChanged(w, h, oldw, oldh);
            if (w <= 0 || h <= 0) return;
            Shader grad = new LinearGradient(12f, 52f, 52f, 12f, accentStart, accentEnd, Shader.TileMode.CLAMP);
            accentPaint.setShader(grad);
            arrowPaint.setShader(grad);
            headPaint.setShader(grad);
        }

        @Override
        protected void onDraw(Canvas canvas) {
            int w = getWidth(), h = getHeight();
            if (w <= 0 || h <= 0) return;
            float s = Math.min(w, h) / 64f;
            canvas.save();
            canvas.translate((w - 64f * s) * 0.5f, (h - 64f * s) * 0.5f);
            canvas.scale(s, s);

            // Subtle target rings (active wave pulse when animating)
            float ringBoost = animating ? (0.08f * (float) Math.sin(wavePhase * 2f * Math.PI)) : 0f;
            canvas.drawCircle(32f, 34f, 16f + ringBoost * 4f, ringPaint);
            canvas.drawCircle(32f, 34f, 25f + ringBoost * 5f, ringPaint);

            // 1. Faint silhouette behind accent fill
            for (int i = 0; i < BARS.length; i++) {
                float[] b = BARS[i];
                barRect.set(b[0], b[1], b[2], b[3]);
                canvas.drawRoundRect(barRect, 2f, 2f, faintPaint);
            }
            arrowPaint.setShader(null);
            arrowPaint.setColor(faintColor);
            canvas.drawPath(arrowPath, arrowPaint);

            // 2. Left-to-right pull fill + Opentune wave motion while loading
            float clipX = 12f + 41f * pullFraction;
            canvas.save();
            canvas.clipRect(0f, 0f, clipX, 64f);
            for (int i = 0; i < BARS.length; i++) {
                float[] b = BARS[i];
                float baseH = b[3] - b[1];
                float waveScale = animating
                        ? 1f + 0.14f * (float) Math.sin(wavePhase * 2f * Math.PI - i * 0.9f)
                        : (0.85f + 0.15f * pullFraction);
                float topY = b[3] - baseH * waveScale;
                barRect.set(b[0], Math.max(8f, topY), b[2], b[3]);
                canvas.drawRoundRect(barRect, 2f, 2f, accentPaint);
            }
            Shader arrowShader = accentPaint.getShader();
            arrowPaint.setShader(arrowShader);
            if (pullFraction > 0.05f) {
                float len = arrowMeasure.getLength();
                arrowSubPath.reset();
                arrowMeasure.getSegment(0f, len * Math.min(1f, pullFraction * 1.15f), arrowSubPath, true);
                canvas.drawPath(arrowSubPath, arrowPaint);
            }
            if (pullFraction > 0.85f) {
                float headScale = animating
                        ? 1f + 0.08f * (float) Math.sin(wavePhase * 2f * Math.PI - 3.2f)
                        : 1f;
                canvas.save();
                canvas.scale(headScale, headScale, 49f, 14f);
                canvas.drawPath(headPath, headPaint);
                canvas.restore();
            }

            // 3. Running diagonal light gleam while loading
            if (animating && !"robolectric".equalsIgnoreCase(Build.FINGERPRINT)) {
                float sx = 8f + 56f * wavePhase;
                sheenPaint.setShader(new LinearGradient(
                        sx - 10f, 0f, sx + 10f, 44f,
                        new int[]{0x00FFFFFF, 0xA8FFFFFF, 0x00FFFFFF},
                        new float[]{0f, 0.5f, 1f},
                        Shader.TileMode.CLAMP));
                for (int i = 0; i < BARS.length; i++) {
                    float[] b = BARS[i];
                    float baseH = b[3] - b[1];
                    float waveScale = 1f + 0.14f * (float) Math.sin(wavePhase * 2f * Math.PI - i * 0.9f);
                    barRect.set(b[0], Math.max(8f, b[3] - baseH * waveScale), b[2], b[3]);
                    canvas.drawRoundRect(barRect, 2f, 2f, sheenPaint);
                }
            }
            canvas.restore();
            canvas.restore();
        }
    }

    /**
     * Opentune MarkRefreshBox equivalent: pull-to-refresh container around ScrollView with a
     * frosted glass pill holding the animated AIR logo mark.
     */
    static final class MarkRefreshLayout extends FrameLayout {
        private final ScrollView scrollChild;
        private final FrameLayout indicatorPill;
        private final AirLogoMarkView logoView;
        private final java.util.function.Consumer<Runnable> onRefresh;
        private final float pullRoomPx;
        private final float triggerPx;
        private final int touchSlop;
        private float startY;
        private float pullOffset;
        private boolean dragging;
        private boolean refreshing;
        private boolean passedThreshold;
        private boolean tucked;

        MarkRefreshLayout(PortalViews app, ScrollView scrollChild, java.util.function.Consumer<Runnable> onRefresh) {
            super(app);
            this.scrollChild = scrollChild;
            this.onRefresh = onRefresh;
            this.pullRoomPx = app.dp(72);
            this.triggerPx = app.dp(92);
            this.touchSlop = ViewConfiguration.get(app).getScaledTouchSlop();

            addView(scrollChild, new LayoutParams(-1, -1));

            this.indicatorPill = new FrameLayout(app);
            indicatorPill.setPadding(app.dp(12), app.dp(8), app.dp(12), app.dp(8));
            indicatorPill.setBackground(surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 26, app.isDark() ? 0.78f : 0.88f, true));
            indicatorPill.setVisibility(GONE);
            indicatorPill.setAlpha(0f);

            this.logoView = new AirLogoMarkView(app, app.mode, app.BLUE, app.INK, false);
            indicatorPill.addView(logoView, new LayoutParams(app.dp(34), app.dp(34), Gravity.CENTER));

            LayoutParams ilp = new LayoutParams(-2, -2, Gravity.TOP | Gravity.CENTER_HORIZONTAL);
            ilp.topMargin = app.dp(14);
            addView(indicatorPill, ilp);
        }

        boolean isRefreshing() { return refreshing; }

        void startRefresh() {
            if (refreshing || onRefresh == null) return;
            refreshing = true;
            tucked = false;
            passedThreshold = true;
            indicatorPill.setVisibility(VISIBLE);
            indicatorPill.animate().alpha(1f).scaleX(1f).scaleY(1f).translationY(0f).setDuration(220)
                    .setInterpolator(new OvershootInterpolator(1.2f)).start();
            scrollChild.animate().translationY(pullRoomPx).setDuration(220)
                    .setInterpolator(new DecelerateInterpolator()).start();
            logoView.setPullFraction(1f);
            logoView.setAnimating(true);
            onRefresh.accept(this::finishRefresh);
        }

        void finishRefresh() {
            post(() -> {
                refreshing = false;
                tucked = false;
                passedThreshold = false;
                pullOffset = 0f;
                logoView.setAnimating(false);
                scrollChild.animate().translationY(0f).setDuration(240)
                        .setInterpolator(new DecelerateInterpolator()).start();
                indicatorPill.animate().alpha(0f).scaleX(0.6f).scaleY(0.6f).translationY(-pullRoomPx * 0.28f)
                        .setDuration(200)
                        .withEndAction(() -> { if (!refreshing) indicatorPill.setVisibility(GONE); })
                        .start();
            });
        }

        private void applyPull(float deltaPx) {
            pullOffset = Math.max(0f, deltaPx);
            float f = pullOffset / triggerPx;
            float resistance = f <= 1f ? f : 1f + (1f - 1f / f) * 0.6f;
            scrollChild.setTranslationY(pullRoomPx * resistance);

            float capped = Math.min(1.5f, f);
            indicatorPill.setVisibility(VISIBLE);
            indicatorPill.setAlpha(Math.min(1f, capped * 1.5f));
            float grow = 0.58f + 0.42f * Math.min(1f, capped) + 0.08f * Math.max(0f, capped - 1f);
            indicatorPill.setScaleX(grow);
            indicatorPill.setScaleY(grow);
            indicatorPill.setTranslationY(-dpPx(18) * (1f - Math.min(1f, capped)));
            logoView.setPullFraction(Math.min(1f, capped));

            boolean nowPast = f >= 1f;
            if (nowPast && !passedThreshold) {
                passedThreshold = true;
                if (hapticsOf(getContext())) performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK);
                indicatorPill.animate().scaleX(1.14f).scaleY(1.14f).setDuration(110)
                        .withEndAction(() -> indicatorPill.animate().scaleX(1f).scaleY(1f).setDuration(140).start())
                        .start();
            } else if (!nowPast) {
                passedThreshold = false;
            }
        }

        private int dpPx(float dp) {
            return Math.round(dp * getResources().getDisplayMetrics().density);
        }

        @Override
        public boolean onInterceptTouchEvent(MotionEvent ev) {
            if (onRefresh == null) return false;
            switch (ev.getActionMasked()) {
                case MotionEvent.ACTION_DOWN:
                    startY = ev.getY();
                    dragging = false;
                    break;
                case MotionEvent.ACTION_MOVE:
                    float dy = ev.getY() - startY;
                    if (refreshing && dy < -touchSlop && !tucked) {
                        tucked = true;
                        scrollChild.animate().translationY(0f).setDuration(180).start();
                        indicatorPill.animate().alpha(0f).translationY(-dpPx(20)).setDuration(180).start();
                    }
                    if (!refreshing && scrollChild.getScrollY() <= 0 && dy > touchSlop) {
                        dragging = true;
                        startY = ev.getY();
                        return true;
                    }
                    break;
                case MotionEvent.ACTION_CANCEL:
                case MotionEvent.ACTION_UP:
                    dragging = false;
                    break;
            }
            return false;
        }

        @Override
        @SuppressLint("ClickableViewAccessibility")
        public boolean onTouchEvent(MotionEvent ev) {
            if (!dragging) return super.onTouchEvent(ev);
            switch (ev.getActionMasked()) {
                case MotionEvent.ACTION_MOVE:
                    float dy = Math.max(0f, (ev.getY() - startY) * 0.65f);
                    applyPull(dy);
                    return true;
                case MotionEvent.ACTION_UP:
                case MotionEvent.ACTION_CANCEL:
                    dragging = false;
                    if (pullOffset >= triggerPx) {
                        startRefresh();
                    } else {
                        pullOffset = 0f;
                        scrollChild.animate().translationY(0f).setDuration(220)
                                .setInterpolator(new DecelerateInterpolator()).start();
                        indicatorPill.animate().alpha(0f).scaleX(0.6f).scaleY(0.6f).setDuration(180)
                                .withEndAction(() -> indicatorPill.setVisibility(GONE)).start();
                    }
                    return true;
            }
            return super.onTouchEvent(ev);
        }
    }
}
