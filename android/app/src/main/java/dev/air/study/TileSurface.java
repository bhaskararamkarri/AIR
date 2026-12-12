package dev.air.study;

import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.ColorFilter;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.PixelFormat;
import android.graphics.Rect;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.drawable.Drawable;

public final class TileSurface extends Drawable {

    private static final float CORNER_RADIUS_DP = 16f;
    private static final float OUTLINE_WIDTH_DP = 1f;
    private static final float STRIPE_WIDTH_DP = 3f;
    private static final float GRID_STEP_DP = 14f;
    private static final float GRID_STROKE_DP = 0.75f;

    private final float cornerRadius;
    private final float outlineWidth;
    private final float outlineInset;
    private final float stripeWidth;
    private final float gridStep;

    private final int bgStartColor;
    private final int bgEndColor;
    private final int gridRgb;
    private final int gridMaxAlpha;
    private final int outlineBaseAlpha;

    private final Paint bgPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint sheenPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint stripePaint = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint gridPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint outlinePaint = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final boolean darkTile;

    private final RectF cardRect = new RectF();
    private final RectF outlineRect = new RectF();
    private final Path cardPath = new Path();

    private int alpha = 255;

    public TileSurface(float density, int surface, int tint, int ink) {
        float d = density > 0f ? density : 1f;
        this.cornerRadius = CORNER_RADIUS_DP * d;
        this.outlineWidth = Math.max(1f, OUTLINE_WIDTH_DP * d);
        this.outlineInset = this.outlineWidth * 0.5f;
        this.stripeWidth = STRIPE_WIDTH_DP * d;
        this.gridStep = GRID_STEP_DP * d;

        boolean dark = isDarkSurface(surface);
        this.darkTile = dark;
        int opaqueSurface = withAlpha(surface, 255);
        int opaqueTint = withAlpha(tint, 255);

        this.bgStartColor = withAlpha(blend(dark ? opaqueSurface : Color.WHITE, opaqueTint, dark ? 0.42f : 0.36f), dark ? 0x7A : 0x42);
        this.bgEndColor = withAlpha(blend(dark ? opaqueSurface : Color.WHITE, opaqueTint, dark ? 0.16f : 0.14f), dark ? 0x44 : 0x1E);

        this.gridRgb = ink & 0x00FFFFFF;
        this.gridMaxAlpha = dark ? 0x22 : 0x16;
        this.outlineBaseAlpha = dark ? 0x52 : 0x88;

        bgPaint.setStyle(Paint.Style.FILL);
        sheenPaint.setStyle(Paint.Style.FILL);

        stripePaint.setStyle(Paint.Style.FILL);
        stripePaint.setColor(withAlpha(blend(opaqueSurface, ink, .76f), dark ? 0xC8 : 0xB8));

        gridPaint.setStyle(Paint.Style.STROKE);
        gridPaint.setStrokeWidth(Math.max(1f, GRID_STROKE_DP * d));

        outlinePaint.setStyle(Paint.Style.STROKE);
        outlinePaint.setStrokeWidth(this.outlineWidth);
        outlinePaint.setColor(dark ? blend(ink, Color.WHITE, 0.45f) : Color.WHITE);

        updatePaintAlphas();
    }

    @Override
    protected void onBoundsChange(Rect bounds) {
        super.onBoundsChange(bounds);
        if (bounds.isEmpty()) {
            cardPath.reset();
            bgPaint.setShader(null);
            gridPaint.setShader(null);
            return;
        }

        cardRect.set(bounds);
        cardPath.reset();
        cardPath.addRoundRect(cardRect, cornerRadius, cornerRadius, Path.Direction.CW);

        outlineRect.set(bounds);
        outlineRect.inset(outlineInset, outlineInset);

        bgPaint.setShader(new LinearGradient(
                bounds.left,
                bounds.top,
                bounds.right,
                bounds.bottom,
                bgStartColor,
                bgEndColor,
                Shader.TileMode.CLAMP
        ));

        sheenPaint.setShader(new LinearGradient(
                bounds.left,
                bounds.top,
                bounds.left,
                bounds.top + bounds.height() * 0.48f,
                darkTile ? 0x22FFFFFF : 0x3CFFFFFF,
                0x00FFFFFF,
                Shader.TileMode.CLAMP
        ));

        float fadeStart = bounds.left + bounds.width() * 0.5f;
        int gridZero = gridRgb;
        int gridMid = withAlpha(gridRgb, (int) (gridMaxAlpha * 0.45f));
        int gridEnd = withAlpha(gridRgb, gridMaxAlpha);
        gridPaint.setShader(new LinearGradient(
                fadeStart,
                bounds.top,
                bounds.right,
                bounds.top,
                new int[]{gridZero, gridMid, gridEnd},
                new float[]{0f, 0.5f, 1f},
                Shader.TileMode.CLAMP
        ));
    }

    @Override
    public void draw(Canvas canvas) {
        Rect bounds = getBounds();
        if (bounds.isEmpty() || alpha == 0) {
            return;
        }

        canvas.drawRoundRect(cardRect, cornerRadius, cornerRadius, bgPaint);

        int saveCount = canvas.save();
        canvas.clipPath(cardPath);

        canvas.drawRect(
                bounds.left,
                bounds.top,
                Math.min(bounds.right, bounds.left + stripeWidth),
                bounds.bottom,
                stripePaint
        );
        canvas.drawRect(
                bounds.left,
                bounds.top,
                bounds.right,
                Math.min(bounds.bottom, bounds.top + stripeWidth),
                stripePaint
        );

        drawRightHalfGrid(canvas, bounds);
        canvas.drawRoundRect(cardRect, cornerRadius, cornerRadius, sheenPaint);

        canvas.restoreToCount(saveCount);

        float outlineRadius = Math.max(0f, cornerRadius - outlineInset);
        canvas.drawRoundRect(outlineRect, outlineRadius, outlineRadius, outlinePaint);
    }

    private void drawRightHalfGrid(Canvas canvas, Rect bounds) {
        if (gridStep <= 0f) {
            return;
        }
        float fadeStart = bounds.left + bounds.width() * 0.5f;
        float firstX = bounds.left + ((float) Math.ceil((fadeStart - bounds.left) / gridStep)) * gridStep;
        if (firstX <= fadeStart) {
            firstX += gridStep;
        }
        for (float x = firstX; x < bounds.right; x += gridStep) {
            canvas.drawLine(x, bounds.top, x, bounds.bottom, gridPaint);
        }
        for (float y = bounds.top + gridStep; y < bounds.bottom; y += gridStep) {
            canvas.drawLine(fadeStart, y, bounds.right, y, gridPaint);
        }
    }

    @Override
    public void setAlpha(int alpha) {
        int clamped = Math.max(0, Math.min(255, alpha));
        if (this.alpha != clamped) {
            this.alpha = clamped;
            updatePaintAlphas();
            invalidateSelf();
        }
    }

    @Override
    public void setColorFilter(ColorFilter colorFilter) {
        bgPaint.setColorFilter(colorFilter);
        sheenPaint.setColorFilter(colorFilter);
        stripePaint.setColorFilter(colorFilter);
        gridPaint.setColorFilter(colorFilter);
        outlinePaint.setColorFilter(colorFilter);
        invalidateSelf();
    }

    @Override
    public void getOutline(android.graphics.Outline outline) {
        outline.setRoundRect(getBounds(), cornerRadius);
        // Disable elevation shadow fill bleed through translucent crystal glass tiles
        outline.setAlpha(0f);
    }

    @Override
    public int getOpacity() {
        return PixelFormat.TRANSLUCENT;
    }

    private void updatePaintAlphas() {
        bgPaint.setAlpha(alpha);
        sheenPaint.setAlpha(alpha);
        stripePaint.setAlpha(alpha);
        gridPaint.setAlpha(alpha);
        outlinePaint.setAlpha((outlineBaseAlpha * alpha + 127) / 255);
    }

    private static boolean isDarkSurface(int surface) {
        double luminance = (0.2126 * Color.red(surface)
                + 0.7152 * Color.green(surface)
                + 0.0722 * Color.blue(surface)) / 255.0;
        return luminance < 0.45;
    }

    private static int blend(int base, int overlay, float ratio) {
        float inv = 1f - ratio;
        int r = Math.round(Color.red(base) * inv + Color.red(overlay) * ratio);
        int g = Math.round(Color.green(base) * inv + Color.green(overlay) * ratio);
        int b = Math.round(Color.blue(base) * inv + Color.blue(overlay) * ratio);
        return Color.rgb(clampByte(r), clampByte(g), clampByte(b));
    }

    private static int withAlpha(int color, int alpha) {
        return (color & 0x00FFFFFF) | ((clampByte(alpha)) << 24);
    }

    private static int clampByte(int value) {
        return Math.max(0, Math.min(255, value));
    }
}
