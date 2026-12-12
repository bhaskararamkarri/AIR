package dev.air.study;

import android.animation.ValueAnimator;
import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.Typeface;
import android.os.Build;
import android.view.View;
import android.view.animation.DecelerateInterpolator;
import androidx.core.graphics.ColorUtils;

final class DashboardCharts {
    private DashboardCharts() {}

    private static boolean isStaticRender(Context ctx) {
        return "robolectric".equalsIgnoreCase(Build.FINGERPRINT) || LiquidGlass.reduceAnimOf(ctx);
    }

    static final class DonutChartView extends View {
        private final int[] values;
        private final int[] colors;
        private final int trackColor;
        private final int inkColor;
        private final int mutedColor;
        private final float strokePx;
        private final float d;
        private final String centerPrimary;
        private final String centerSecondary;
        private final Paint trackPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint arcPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint sheenPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint primaryPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint secondaryPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF oval = new RectF();
        private float animProgress = 1f;
        private ValueAnimator animator;

        DonutChartView(
                Context ctx,
                int[] values,
                int[] colors,
                int trackColor,
                int inkColor,
                int mutedColor,
                Typeface font,
                float strokeDp,
                String centerPrimary,
                String centerSecondary) {
            super(ctx);
            this.d = ctx.getResources().getDisplayMetrics().density;
            this.values = values == null ? new int[0] : values;
            this.colors = colors == null ? new int[0] : colors;
            this.trackColor = trackColor;
            this.inkColor = inkColor;
            this.mutedColor = mutedColor;
            this.strokePx = Math.max(2f, strokeDp * d);
            this.centerPrimary = centerPrimary;
            this.centerSecondary = centerSecondary;
            this.animProgress = isStaticRender(ctx) ? 1f : 0f;

            trackPaint.setStyle(Paint.Style.STROKE);
            trackPaint.setStrokeWidth(strokePx);
            trackPaint.setColor(trackColor);

            arcPaint.setStyle(Paint.Style.STROKE);
            arcPaint.setStrokeWidth(strokePx);
            arcPaint.setStrokeCap(Paint.Cap.BUTT);

            sheenPaint.setStyle(Paint.Style.STROKE);
            sheenPaint.setStrokeWidth(Math.max(1f, 1.4f * d));
            sheenPaint.setColor(0x38FFFFFF);

            primaryPaint.setColor(inkColor);
            primaryPaint.setTextAlign(Paint.Align.CENTER);
            primaryPaint.setTypeface(Typeface.create(font, Typeface.BOLD));
            primaryPaint.setTextSize(20f * d);

            secondaryPaint.setColor(mutedColor);
            secondaryPaint.setTextAlign(Paint.Align.CENTER);
            secondaryPaint.setTypeface(font);
            secondaryPaint.setTextSize(10.5f * d);
        }

        @Override protected void onAttachedToWindow() {
            super.onAttachedToWindow();
            if (isStaticRender(getContext())) {
                animProgress = 1f;
                return;
            }
            if (animator != null) animator.cancel();
            animProgress = 0f;
            animator = ValueAnimator.ofFloat(0f, 1f);
            animator.setDuration(620);
            animator.setInterpolator(new DecelerateInterpolator(2f));
            animator.addUpdateListener(a -> {
                animProgress = (float) a.getAnimatedValue();
                invalidate();
            });
            animator.start();
        }

        @Override protected void onDetachedFromWindow() {
            if (animator != null) {
                animator.cancel();
                animator = null;
            }
            super.onDetachedFromWindow();
        }

        @Override protected void onDraw(Canvas canvas) {
            super.onDraw(canvas);
            float w = getWidth(), h = getHeight();
            float size = Math.min(w, h);
            if (size <= strokePx + 2f) return;

            float pad = strokePx * 0.55f + 2f * d;
            float cx = w * 0.5f;
            float cy = h * 0.5f;
            float half = size * 0.5f - pad;
            oval.set(cx - half, cy - half, cx + half, cy + half);

            canvas.drawArc(oval, 0f, 360f, false, trackPaint);

            int total = 0;
            int nonZero = 0;
            for (int i = 0; i < values.length; i++) {
                if (values[i] > 0) {
                    total += values[i];
                    nonZero++;
                }
            }

            if (total > 0) {
                float gap = nonZero > 1 ? 3f : 0f;
                float start = -90f;
                for (int i = 0; i < values.length && i < colors.length; i++) {
                    if (values[i] <= 0) continue;
                    float fullSweep = 360f * ((float) values[i] / total);
                    float sweep = Math.max(0f, (fullSweep - gap) * animProgress);
                    if (sweep > 0.5f) {
                        arcPaint.setColor(colors[i]);
                        canvas.drawArc(oval, start + gap * 0.5f, sweep, false, arcPaint);
                    }
                    start += fullSweep;
                }
            }

            oval.inset(strokePx * 0.34f, strokePx * 0.34f);
            canvas.drawArc(oval, -155f, 110f, false, sheenPaint);

            if (centerPrimary != null && !centerPrimary.isEmpty()) {
                boolean hasSub = centerSecondary != null && !centerSecondary.isEmpty();
                float yOffset = hasSub ? -3f * d : 6f * d;
                canvas.drawText(centerPrimary, cx, cy + yOffset, primaryPaint);
                if (hasSub) {
                    canvas.drawText(centerSecondary, cx, cy + 13f * d, secondaryPaint);
                }
            }
        }
    }

    static final class AccuracyTrendView extends View {
        private final int[] scoresPct;
        private final String[] labels;
        private final int accentColor;
        private final int trackColor;
        private final int lineColor;
        private final int inkColor;
        private final int mutedColor;
        private final float d;
        private final Paint gridPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint barPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint rimPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint valPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint lblPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint emptyPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF barRect = new RectF();
        private float animProgress = 1f;
        private ValueAnimator animator;
        private LinearGradient latestShader;
        private float cachedTopPad = -1f, cachedBaseLine = -1f;
        private final int topGradCol;

        AccuracyTrendView(
                Context ctx,
                int[] scoresPct,
                String[] labels,
                int accentColor,
                int trackColor,
                int lineColor,
                int inkColor,
                int mutedColor,
                Typeface font) {
            super(ctx);
            this.d = ctx.getResources().getDisplayMetrics().density;
            this.scoresPct = scoresPct == null ? new int[0] : scoresPct;
            this.labels = labels == null ? new String[0] : labels;
            this.accentColor = accentColor;
            this.trackColor = trackColor;
            this.lineColor = lineColor;
            this.inkColor = inkColor;
            this.mutedColor = mutedColor;
            this.animProgress = isStaticRender(ctx) ? 1f : 0f;
            this.topGradCol = ColorUtils.blendARGB(accentColor, Color.WHITE, 0.16f);

            gridPaint.setStyle(Paint.Style.STROKE);
            gridPaint.setStrokeWidth(Math.max(1f, d * 0.9f));
            gridPaint.setColor(ColorUtils.setAlphaComponent(lineColor, 95));

            barPaint.setStyle(Paint.Style.FILL);
            rimPaint.setStyle(Paint.Style.STROKE);
            rimPaint.setStrokeWidth(Math.max(1f, d));
            rimPaint.setColor(0x40FFFFFF);

            valPaint.setTextAlign(Paint.Align.CENTER);
            valPaint.setTypeface(Typeface.create(font, Typeface.BOLD));
            valPaint.setTextSize(10.5f * d);

            lblPaint.setTextAlign(Paint.Align.CENTER);
            lblPaint.setTypeface(font);
            lblPaint.setTextSize(10f * d);
            lblPaint.setColor(mutedColor);

            emptyPaint.setTextAlign(Paint.Align.CENTER);
            emptyPaint.setTypeface(font);
            emptyPaint.setTextSize(12f * d);
            emptyPaint.setColor(mutedColor);
        }

        @Override protected void onMeasure(int widthMeasureSpec, int heightMeasureSpec) {
            int h = Math.round((scoresPct.length == 0 ? 104f : 138f) * d);
            super.onMeasure(widthMeasureSpec, MeasureSpec.makeMeasureSpec(h, MeasureSpec.EXACTLY));
        }

        @Override protected void onAttachedToWindow() {
            super.onAttachedToWindow();
            if (isStaticRender(getContext())) {
                animProgress = 1f;
                return;
            }
            if (animator != null) animator.cancel();
            animProgress = 0f;
            animator = ValueAnimator.ofFloat(0f, 1f);
            animator.setDuration(580);
            animator.setInterpolator(new DecelerateInterpolator(2f));
            animator.addUpdateListener(a -> {
                animProgress = (float) a.getAnimatedValue();
                invalidate();
            });
            animator.start();
        }

        @Override protected void onDetachedFromWindow() {
            if (animator != null) {
                animator.cancel();
                animator = null;
            }
            super.onDetachedFromWindow();
        }

        @Override protected void onDraw(Canvas canvas) {
            super.onDraw(canvas);
            float w = getWidth(), h = getHeight();
            if (w <= 0 || h <= 0) return;

            float topPad = 20f * d;
            float botPad = 24f * d;
            float chartH = Math.max(20f * d, h - topPad - botPad);
            float baseLine = topPad + chartH;

            canvas.drawLine(4f * d, topPad, w - 4f * d, topPad, gridPaint);
            canvas.drawLine(4f * d, topPad + chartH * 0.5f, w - 4f * d, topPad + chartH * 0.5f, gridPaint);
            canvas.drawLine(4f * d, baseLine, w - 4f * d, baseLine, gridPaint);

            if (scoresPct.length == 0) {
                barPaint.setShader(null);
                barPaint.setColor(trackColor);
                float slotW = Math.min(34f * d, Math.max(18f * d, (w - 40f * d) / 5f - 10f * d));
                float gap = (w - slotW * 5f) / 6f;
                float[] placeholders = {0.22f, 0.34f, 0.28f, 0.44f, 0.38f};
                for (int i = 0; i < 5; i++) {
                    float left = gap + i * (slotW + gap);
                    float top = baseLine - chartH * placeholders[i];
                    barRect.set(left, top, left + slotW, baseLine);
                    canvas.drawRoundRect(barRect, 7f * d, 7f * d, barPaint);
                }
                canvas.drawText("Save a test attempt to plot accuracy trend", w * 0.5f, topPad + chartH * 0.52f, emptyPaint);
                return;
            }

            int n = scoresPct.length;
            float barW = Math.min(36f * d, Math.max(16f * d, (w - 24f * d) / n * 0.54f));
            float step = w / (n + 0.35f);
            float offset = (w - step * (n - 1) - barW) * 0.5f;
            float radius = 8f * d;

            for (int i = 0; i < n; i++) {
                int pct = Math.max(0, Math.min(100, scoresPct[i]));
                boolean latest = i == n - 1;
                float cx = offset + i * step + barW * 0.5f;
                float left = cx - barW * 0.5f;
                float right = cx + barW * 0.5f;

                barPaint.setShader(null);
                barPaint.setColor(trackColor);
                barRect.set(left, topPad, right, baseLine);
                canvas.drawRoundRect(barRect, radius, radius, barPaint);

                float barH = Math.max(8f * d, chartH * (pct / 100f) * animProgress);
                float top = baseLine - barH;
                barRect.set(left, top, right, baseLine);

                if (latest) {
                    if (latestShader == null || cachedTopPad != topPad || cachedBaseLine != baseLine) {
                        cachedTopPad = topPad;
                        cachedBaseLine = baseLine;
                        latestShader = new LinearGradient(0f, topPad, 0f, baseLine,
                                topGradCol, accentColor, Shader.TileMode.CLAMP);
                    }
                    barPaint.setShader(latestShader);
                } else {
                    barPaint.setShader(null);
                    barPaint.setColor(ColorUtils.setAlphaComponent(accentColor, 118));
                }
                canvas.drawRoundRect(barRect, radius, radius, barPaint);
                if (latest) canvas.drawRoundRect(barRect, radius, radius, rimPaint);

                valPaint.setColor(latest ? accentColor : inkColor);
                canvas.drawText(pct + "%", cx, Math.max(11f * d, top - 6f * d), valPaint);

                String lbl = i < labels.length ? labels[i] : ("T" + (i + 1));
                canvas.drawText(lbl, cx, h - 6f * d, lblPaint);
            }
        }
    }
}
