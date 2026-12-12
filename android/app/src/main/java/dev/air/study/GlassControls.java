package dev.air.study;

import android.animation.ValueAnimator;
import android.annotation.SuppressLint;
import android.app.Dialog;
import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.Typeface;
import android.graphics.drawable.ColorDrawable;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.text.Editable;
import android.text.TextWatcher;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.PixelCopy;
import android.view.VelocityTracker;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.view.animation.OvershootInterpolator;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import androidx.core.graphics.ColorUtils;
import java.util.function.Consumer;
import java.util.function.IntConsumer;

/**
 * Interactive Liquid Glass controls matching the bilalgursen/liquid-glass kit:
 * GlassSwitch, GlassRangeSlider, GlassCheckbox, GlassSlideToConfirm,
 * GlassSelect, GlassAccordion, GlassDialog/Popover/Menu, GlassSearch/Input,
 * and GlassDateReel (YearReel).
 */
final class GlassControls {

    private GlassControls() {}

    private static int dp(Context ctx, int v) {
        return Math.round(v * ctx.getResources().getDisplayMetrics().density);
    }

    private static float dpF(Context ctx, float v) {
        return v * ctx.getResources().getDisplayMetrics().density;
    }

    // -------------------------------------------------------------------------
    // 1. GlassSwitch (frosted capsule track + stretching specular lens thumb)
    // -------------------------------------------------------------------------

    static final class GlassSwitch extends View {
        private boolean checked;
        private float progress;
        private float swell = 0f;
        private final int activeCol;
        private final int mode;
        private final Paint trackPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint borderPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint thumbPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint highlightPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF rect = new RectF();
        private ValueAnimator anim;
        private Consumer<Boolean> listener;

        GlassSwitch(Context ctx, int mode, int activeCol, boolean initial) {
            super(ctx);
            this.mode = mode;
            this.activeCol = activeCol;
            this.checked = initial;
            this.progress = initial ? 1f : 0f;
            setClickable(true);
            setFocusable(true);
            setContentDescription("Toggle switch");
            setOnClickListener(v -> toggle());
        }

        void setOnChangeListener(Consumer<Boolean> listener) {
            this.listener = listener;
        }

        boolean isChecked() {
            return checked;
        }

        void setChecked(boolean value, boolean notify) {
            if (checked == value) return;
            checked = value;
            if (anim != null) anim.cancel();
            float start = progress;
            float target = checked ? 1f : 0f;
            anim = ValueAnimator.ofFloat(0f, 1f);
            anim.setDuration(240);
            anim.setInterpolator(new OvershootInterpolator(1.35f));
            anim.addUpdateListener(a -> {
                float t = (float) a.getAnimatedValue();
                progress = start + (target - start) * t;
                swell = (float) Math.sin(Math.min(1f, t) * Math.PI);
                invalidate();
            });
            anim.start();
            if (notify && listener != null) listener.accept(checked);
        }

        void toggle() {
            setChecked(!checked, true);
        }

        @Override
        protected void onMeasure(int widthMeasureSpec, int heightMeasureSpec) {
            setMeasuredDimension(dp(getContext(), 54), dp(getContext(), 32));
        }

        @Override
        protected void onDraw(Canvas canvas) {
            float w = getWidth();
            float h = getHeight();
            float r = h / 2f;

            boolean dark = PortalViews.isDarkMode(mode);
            int offTrack = dark ? 0x38A1A1A6 : 0x33787880;
            int blendedTrack = ColorUtils.blendARGB(offTrack, activeCol, Math.max(0f, Math.min(1f, progress)));
            trackPaint.setColor(blendedTrack);
            rect.set(0f, 0f, w, h);
            canvas.drawRoundRect(rect, r, r, trackPaint);

            borderPaint.setStyle(Paint.Style.STROKE);
            borderPaint.setStrokeWidth(dpF(getContext(), 1f));
            borderPaint.setColor(dark ? 0x38FFFFFF : 0x55FFFFFF);
            rect.inset(dpF(getContext(), 0.5f), dpF(getContext(), 0.5f));
            canvas.drawRoundRect(rect, r, r, borderPaint);

            float pad = dpF(getContext(), 3f);
            float baseThumbW = h - pad * 2f + dpF(getContext(), 4f);
            float thumbW = baseThumbW + dpF(getContext(), 4.5f) * swell;
            float thumbH = (h - pad * 2f) + dpF(getContext(), 2f) * swell;
            float travel = w - pad * 2f - thumbW;
            float left = pad + travel * Math.max(0f, Math.min(1f, progress));
            float top = (h - thumbH) / 2f;
            float tr = thumbH / 2f;

            thumbPaint.setColor(0xF6FFFFFF);
            thumbPaint.setShadowLayer(dpF(getContext(), 3f), 0f, dpF(getContext(), 1.5f), 0x30000000);
            rect.set(left, top, left + thumbW, top + thumbH);
            canvas.drawRoundRect(rect, tr, tr, thumbPaint);
            thumbPaint.clearShadowLayer();

            highlightPaint.setStyle(Paint.Style.STROKE);
            highlightPaint.setStrokeWidth(dpF(getContext(), 1f));
            highlightPaint.setColor(0xFFFFFFFF);
            canvas.drawRoundRect(rect, tr, tr, highlightPaint);
        }
    }

    static LinearLayout switchRow(
            PortalViews app,
            LinearLayout parent,
            String title,
            String subtitle,
            boolean initial,
            Consumer<Boolean> onChange) {
        LinearLayout row = app.rowLayout();
        row.setGravity(Gravity.CENTER_VERTICAL);
        row.setPadding(app.dp(14), app.dp(12), app.dp(14), app.dp(12));
        row.setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 16, 0.72f, false));
        LinearLayout.LayoutParams rlp = new LinearLayout.LayoutParams(-1, -2);
        rlp.bottomMargin = app.dp(8);
        parent.addView(row, rlp);

        LinearLayout copy = app.column();
        LinearLayout.LayoutParams clp = new LinearLayout.LayoutParams(0, -2, 1f);
        clp.rightMargin = app.dp(12);
        row.addView(copy, clp);

        TextView tv = app.text(title, 14, app.INK, true);
        copy.addView(tv);
        if (subtitle != null && !subtitle.isEmpty()) {
            TextView sub = app.text(subtitle, 12, app.MUTED, false);
            sub.setPadding(0, app.dp(2), 0, 0);
            copy.addView(sub);
        }

        GlassSwitch sw = new GlassSwitch(app, app.mode, app.BLUE, initial);
        sw.setOnChangeListener(onChange);
        row.addView(sw);

        row.setClickable(true);
        row.setFocusable(true);
        row.setOnClickListener(v -> sw.toggle());
        return row;
    }

    // -------------------------------------------------------------------------
    // 2. GlassRangeSlider (magnifying lens capsule thumb over frosted track)
    // -------------------------------------------------------------------------

    static final class GlassRangeSlider extends View {
        interface OnChangeListener {
            void onChange(int progress, boolean fromUser);
        }

        private int max = 10;
        private int progress = 0;
        private boolean dragging = false;
        private float scaleSwell = 0f;
        private final int mode;
        private final int accent;
        private final Paint trackPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint fillPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint thumbPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint rimPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF rect = new RectF();
        private final RectF fillRect = new RectF();
        private LinearGradient cachedFillShader;
        private float cachedShaderWidth = -1f;
        private OnChangeListener listener;

        GlassRangeSlider(Context ctx, int mode, int accent) {
            super(ctx);
            this.mode = mode;
            this.accent = accent;
            setClickable(true);
            setFocusable(true);
        }

        void setMax(int max) {
            this.max = Math.max(0, max);
            if (this.progress > this.max) this.progress = this.max;
            invalidate();
        }

        int getMax() {
            return max;
        }

        void setProgress(int p) {
            int clamped = Math.max(0, Math.min(max, p));
            if (clamped != progress) {
                progress = clamped;
                invalidate();
                if (listener != null) listener.onChange(progress, false);
            }
        }

        int getProgress() {
            return progress;
        }

        void setOnChangeListener(OnChangeListener l) {
            this.listener = l;
        }

        @Override
        protected void onMeasure(int widthMeasureSpec, int heightMeasureSpec) {
            int w = MeasureSpec.getSize(widthMeasureSpec);
            setMeasuredDimension(Math.max(w, dp(getContext(), 120)), dp(getContext(), 38));
        }

        @Override
        public boolean performClick() {
            return super.performClick();
        }

        @Override
        public boolean onTouchEvent(MotionEvent event) {
            if (!isEnabled() || max <= 0) return false;
            float thumbW = dpF(getContext(), 32f);
            float pad = thumbW / 2f + dpF(getContext(), 4f);
            float usable = Math.max(1f, getWidth() - pad * 2f);
            switch (event.getActionMasked()) {
                case MotionEvent.ACTION_DOWN:
                    dragging = true;
                    scaleSwell = 1f;
                    if (getParent() != null) getParent().requestDisallowInterceptTouchEvent(true);
                    updateFromX(event.getX(), pad, usable);
                    return true;
                case MotionEvent.ACTION_MOVE:
                    if (dragging) updateFromX(event.getX(), pad, usable);
                    return true;
                case MotionEvent.ACTION_UP:
                case MotionEvent.ACTION_CANCEL:
                    dragging = false;
                    scaleSwell = 0f;
                    invalidate();
                    performClick();
                    return true;
                default:
                    return super.onTouchEvent(event);
            }
        }

        private void updateFromX(float x, float pad, float usable) {
            float ratio = Math.max(0f, Math.min(1f, (x - pad) / usable));
            int next = Math.round(ratio * max);
            if (next != progress) {
                progress = next;
                invalidate();
                if (listener != null) listener.onChange(progress, true);
            } else {
                invalidate();
            }
        }

        @Override
        protected void onDraw(Canvas canvas) {
            float w = getWidth();
            float h = getHeight();
            float thumbW = dpF(getContext(), 32f) + dpF(getContext(), 4f) * scaleSwell;
            float thumbH = dpF(getContext(), 22f) + dpF(getContext(), 2f) * scaleSwell;
            float pad = thumbW / 2f + dpF(getContext(), 4f);
            float trackH = dpF(getContext(), 7f);
            float cy = h / 2f;

            boolean dark = PortalViews.isDarkMode(mode);
            trackPaint.setColor(dark ? 0x38FFFFFF : 0x266E6E73);
            rect.set(pad - dpF(getContext(), 4f), cy - trackH / 2f, w - pad + dpF(getContext(), 4f), cy + trackH / 2f);
            canvas.drawRoundRect(rect, trackH / 2f, trackH / 2f, trackPaint);

            float ratio = max <= 0 ? 0f : (float) progress / max;
            float thumbCx = pad + Math.max(0f, w - pad * 2f) * ratio;

            if (cachedFillShader == null || cachedShaderWidth != w) {
                cachedShaderWidth = w;
                cachedFillShader = new LinearGradient(
                        0f, 0f, w, 0f,
                        accent, ColorUtils.blendARGB(accent, 0xFFFF801F, 0.35f),
                        Shader.TileMode.CLAMP);
            }
            fillPaint.setShader(cachedFillShader);
            fillRect.set(rect.left, rect.top, Math.max(rect.left + trackH, thumbCx), rect.bottom);
            canvas.drawRoundRect(fillRect, trackH / 2f, trackH / 2f, fillPaint);

            float left = thumbCx - thumbW / 2f;
            float top = cy - thumbH / 2f;
            rect.set(left, top, left + thumbW, top + thumbH);
            thumbPaint.setColor(dragging ? 0xCCFFFFFF : 0xEAFFFFFF);
            thumbPaint.setShadowLayer(dpF(getContext(), 5f), 0f, dpF(getContext(), 2f), 0x36000000);
            canvas.drawRoundRect(rect, thumbH / 2f, thumbH / 2f, thumbPaint);
            thumbPaint.clearShadowLayer();

            rimPaint.setStyle(Paint.Style.STROKE);
            rimPaint.setStrokeWidth(dpF(getContext(), 1.2f));
            rimPaint.setColor(0xFFFFFFFF);
            canvas.drawRoundRect(rect, thumbH / 2f, thumbH / 2f, rimPaint);
        }
    }

    // -------------------------------------------------------------------------
    // 3. GlassCheckbox (frosted square with animated check mark)
    // -------------------------------------------------------------------------

    static final class GlassCheckbox extends LinearLayout {
        private boolean checked;
        private final int accent;
        private final int mode;
        private final View boxView;
        private Consumer<Boolean> listener;

        GlassCheckbox(PortalViews app, String label, boolean initial, Consumer<Boolean> onChange) {
            super(app);
            this.mode = app.mode;
            this.accent = app.BLUE;
            this.checked = initial;
            this.listener = onChange;
            setOrientation(HORIZONTAL);
            setGravity(Gravity.CENTER_VERTICAL);
            setPadding(app.dp(12), app.dp(10), app.dp(12), app.dp(10));
            setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 14, 0.72f, false));
            setClickable(true);
            setFocusable(true);

            boxView = new View(app) {
                private final Paint fill = new Paint(Paint.ANTI_ALIAS_FLAG);
                private final Paint stroke = new Paint(Paint.ANTI_ALIAS_FLAG);
                private final Paint check = new Paint(Paint.ANTI_ALIAS_FLAG);
                private final RectF r = new RectF();
                private final Path path = new Path();

                @Override
                protected void onDraw(Canvas canvas) {
                    float s = Math.min(getWidth(), getHeight());
                    float rad = dpF(getContext(), 7f);
                    r.set(dpF(getContext(), 1f), dpF(getContext(), 1f), s - dpF(getContext(), 1f), s - dpF(getContext(), 1f));
                    boolean dark = PortalViews.isDarkMode(mode);
                    fill.setColor(checked ? accent : (dark ? 0x24FFFFFF : 0x70FFFFFF));
                    canvas.drawRoundRect(r, rad, rad, fill);
                    stroke.setStyle(Paint.Style.STROKE);
                    stroke.setStrokeWidth(dpF(getContext(), 1.2f));
                    stroke.setColor(checked ? accent : (dark ? 0x55FFFFFF : 0x556E6E73));
                    canvas.drawRoundRect(r, rad, rad, stroke);
                    if (checked) {
                        check.setStyle(Paint.Style.STROKE);
                        check.setStrokeCap(Paint.Cap.ROUND);
                        check.setStrokeJoin(Paint.Join.ROUND);
                        check.setStrokeWidth(dpF(getContext(), 2.2f));
                        check.setColor(Color.WHITE);
                        path.reset();
                        path.moveTo(s * 0.27f, s * 0.52f);
                        path.lineTo(s * 0.44f, s * 0.69f);
                        path.lineTo(s * 0.75f, s * 0.34f);
                        canvas.drawPath(path, check);
                    }
                }
            };
            addView(boxView, new LinearLayout.LayoutParams(app.dp(22), app.dp(22)));

            TextView tv = app.text(label, 14, app.INK, false);
            tv.setPadding(app.dp(10), 0, 0, 0);
            addView(tv, new LinearLayout.LayoutParams(0, -2, 1f));

            LiquidGlass.attachPressSwell(this, true, this::toggle);
        }

        boolean isChecked() {
            return checked;
        }

        void setChecked(boolean v) {
            if (checked != v) {
                checked = v;
                boxView.invalidate();
                if (listener != null) listener.accept(checked);
            }
        }

        void toggle() {
            setChecked(!checked);
        }
    }

    // -------------------------------------------------------------------------
    // 4. SlideToConfirm (frosted track, shimmer label, velocity lens slider)
    // -------------------------------------------------------------------------

    static final class SlideToConfirm extends View {
        private static final int IDLE = 0;
        private static final int PENDING = 1;
        private static final int CONFIRMED = 2;

        private final int mode;
        private final int accent;
        private final int posColor;
        private final String idleLabel;
        private final String pendingLabel;
        private final String doneLabel;
        private final Runnable onSlideConfirm;

        private int state = IDLE;
        private float ratio = 0f;
        private float startX = 0f;
        private float startRatio = 0f;
        private float spinAngle = 0f;
        private VelocityTracker tracker;
        private ValueAnimator springAnim;
        private ValueAnimator spinAnim;

        private final Paint trackPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint fillPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint rimPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint textPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint thumbPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint iconPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF rect = new RectF();
        private final RectF fillRect = new RectF();
        private final RectF thumbRect = new RectF();
        private final RectF arcRect = new RectF();
        private final Path arrowPath = new Path();

        SlideToConfirm(
                PortalViews app,
                String idleLabel,
                String pendingLabel,
                String doneLabel,
                Runnable onSlideConfirm) {
            super(app);
            this.mode = app.mode;
            this.accent = app.BLUE;
            this.posColor = app.POS;
            this.idleLabel = idleLabel;
            this.pendingLabel = pendingLabel;
            this.doneLabel = doneLabel;
            this.onSlideConfirm = onSlideConfirm;
            setClickable(true);
            setFocusable(true);
            textPaint.setTextSize(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_SP, 14f, getResources().getDisplayMetrics()));
            textPaint.setTypeface(Typeface.create(Typeface.DEFAULT, Typeface.BOLD));
            textPaint.setTextAlign(Paint.Align.CENTER);
        }

        void setConfirmed() {
            state = CONFIRMED;
            ratio = 1f;
            if (spinAnim != null) spinAnim.cancel();
            invalidate();
        }

        void reset() {
            state = IDLE;
            if (spinAnim != null) spinAnim.cancel();
            animateTo(0f, null);
        }

        @Override
        protected void onMeasure(int widthMeasureSpec, int heightMeasureSpec) {
            int measuredW = MeasureSpec.getSize(widthMeasureSpec);
            int w = Math.max(measuredW, dp(getContext(), 220));
            int desiredH = dp(getContext(), 48);
            int resolvedH = View.resolveSize(desiredH, heightMeasureSpec);
            setMeasuredDimension(w, resolvedH);
        }

        @Override
        public boolean performClick() {
            return super.performClick();
        }

        @Override
        protected void onDetachedFromWindow() {
            super.onDetachedFromWindow();
            if (springAnim != null) springAnim.cancel();
            if (spinAnim != null) spinAnim.cancel();
            if (tracker != null) {
                tracker.recycle();
                tracker = null;
            }
        }

        @Override
        public boolean onTouchEvent(MotionEvent ev) {
            if (state != IDLE) return true;
            float thumbW = dpF(getContext(), 58f);
            float pad = dpF(getContext(), 5f);
            float travel = Math.max(1f, getWidth() - pad * 2f - thumbW);

            switch (ev.getActionMasked()) {
                case MotionEvent.ACTION_DOWN:
                    if (ev.getX() > pad + thumbW + travel * ratio + dpF(getContext(), 16f)) {
                        return false;
                    }
                    if (springAnim != null) springAnim.cancel();
                    if (getParent() != null) getParent().requestDisallowInterceptTouchEvent(true);
                    startX = ev.getX();
                    startRatio = ratio;
                    tracker = VelocityTracker.obtain();
                    tracker.addMovement(ev);
                    return true;
                case MotionEvent.ACTION_MOVE:
                    if (tracker != null) tracker.addMovement(ev);
                    ratio = Math.max(0f, Math.min(1f, startRatio + (ev.getX() - startX) / travel));
                    invalidate();
                    return true;
                case MotionEvent.ACTION_UP:
                case MotionEvent.ACTION_CANCEL:
                    float vx = 0f;
                    if (tracker != null) {
                        tracker.addMovement(ev);
                        tracker.computeCurrentVelocity(1000);
                        vx = tracker.getXVelocity();
                        tracker.recycle();
                        tracker = null;
                    }
                    if (ratio >= 0.72f || (ratio >= 0.45f && vx > 650f)) {
                        confirmSlide();
                    } else {
                        animateTo(0f, null);
                    }
                    performClick();
                    return true;
                default:
                    return super.onTouchEvent(ev);
            }
        }

        private void confirmSlide() {
            state = PENDING;
            animateTo(1f, () -> {
                startSpinner();
                if (onSlideConfirm != null) onSlideConfirm.run();
            });
        }

        private void animateTo(float target, Runnable end) {
            if (springAnim != null) springAnim.cancel();
            float s = ratio;
            springAnim = ValueAnimator.ofFloat(0f, 1f);
            springAnim.setDuration(260);
            springAnim.setInterpolator(new OvershootInterpolator(1.1f));
            springAnim.addUpdateListener(a -> {
                float t = (float) a.getAnimatedValue();
                ratio = Math.max(0f, Math.min(1f, s + (target - s) * t));
                invalidate();
                if (t >= 0.999f && end != null && state == PENDING) {
                    post(end);
                }
            });
            springAnim.start();
        }

        private void startSpinner() {
            if (spinAnim != null) spinAnim.cancel();
            spinAnim = ValueAnimator.ofFloat(0f, 360f);
            spinAnim.setDuration(800);
            spinAnim.setRepeatCount(ValueAnimator.INFINITE);
            spinAnim.addUpdateListener(a -> {
                spinAngle = (float) a.getAnimatedValue();
                invalidate();
            });
            spinAnim.start();
        }

        @Override
        protected void onDraw(Canvas canvas) {
            float w = getWidth();
            float h = getHeight();
            float r = h / 2f;

            boolean dark = PortalViews.isDarkMode(mode);
            int slideTrack = mode == 2 ? 0x661B1B1D : (dark ? 0x68252325 : 0x48FFFFFF);
            trackPaint.setColor(slideTrack);
            rect.set(0f, 0f, w, h);
            canvas.drawRoundRect(rect, r, r, trackPaint);

            float pad = dpF(getContext(), 5f);
            float thumbW = dpF(getContext(), 58f);
            float thumbH = h - pad * 2f;
            float travel = Math.max(1f, w - pad * 2f - thumbW);
            float thumbLeft = pad + travel * ratio;

            if (ratio > 0.02f) {
                int fillCol = state == CONFIRMED ? posColor : accent;
                fillPaint.setColor(ColorUtils.setAlphaComponent(fillCol, Math.round(48 + 140 * ratio)));
                fillRect.set(pad, pad, Math.min(w - pad, thumbLeft + thumbW), h - pad);
                canvas.drawRoundRect(fillRect, thumbH / 2f, thumbH / 2f, fillPaint);
            }

            rimPaint.setStyle(Paint.Style.STROKE);
            rimPaint.setStrokeWidth(dpF(getContext(), 1.1f));
            rimPaint.setColor(dark ? 0x3CFFFFFF : 0x78FFFFFF);
            rect.inset(dpF(getContext(), 0.5f), dpF(getContext(), 0.5f));
            canvas.drawRoundRect(rect, r, r, rimPaint);

            String label = state == CONFIRMED ? doneLabel : (state == PENDING ? pendingLabel : idleLabel);
            int txtColor = dark ? 0xFFF5F5F7 : 0xFF1D1D1F;
            int labelAlpha = state == IDLE ? Math.round(255 * Math.max(0.25f, 1f - ratio * 0.9f)) : 255;
            textPaint.setColor(ColorUtils.setAlphaComponent(txtColor, labelAlpha));
            Paint.FontMetrics fm = textPaint.getFontMetrics();
            float ty = h / 2f - (fm.ascent + fm.descent) / 2f;
            canvas.drawText(label, state == IDLE ? (w + thumbW * 0.45f) / 2f : (w - thumbW * 0.35f) / 2f, ty, textPaint);

            thumbRect.set(thumbLeft, pad, thumbLeft + thumbW, pad + thumbH);
            thumbPaint.setColor(state == CONFIRMED ? posColor : 0xF5FFFFFF);
            thumbPaint.setShadowLayer(dpF(getContext(), 6f), 0f, dpF(getContext(), 2f), 0x34000000);
            canvas.drawRoundRect(thumbRect, thumbH / 2f, thumbH / 2f, thumbPaint);
            thumbPaint.clearShadowLayer();

            rimPaint.setColor(0xFFFFFFFF);
            canvas.drawRoundRect(thumbRect, thumbH / 2f, thumbH / 2f, rimPaint);

            float cx = thumbRect.centerX();
            float cy = thumbRect.centerY();
            iconPaint.setStyle(Paint.Style.STROKE);
            iconPaint.setStrokeCap(Paint.Cap.ROUND);
            iconPaint.setStrokeJoin(Paint.Join.ROUND);
            iconPaint.setStrokeWidth(dpF(getContext(), 2.2f));
            iconPaint.setColor(state == CONFIRMED ? Color.WHITE : accent);

            if (state == CONFIRMED) {
                arrowPath.reset();
                arrowPath.moveTo(cx - dpF(getContext(), 7f), cy);
                arrowPath.lineTo(cx - dpF(getContext(), 2f), cy + dpF(getContext(), 5f));
                arrowPath.lineTo(cx + dpF(getContext(), 8f), cy - dpF(getContext(), 6f));
                canvas.drawPath(arrowPath, iconPaint);
            } else if (state == PENDING) {
                float rad = dpF(getContext(), 8f);
                arcRect.set(cx - rad, cy - rad, cx + rad, cy + rad);
                canvas.drawArc(arcRect, spinAngle, 250f, false, iconPaint);
            } else {
                arrowPath.reset();
                arrowPath.moveTo(cx - dpF(getContext(), 6f), cy);
                arrowPath.lineTo(cx + dpF(getContext(), 6f), cy);
                arrowPath.moveTo(cx + dpF(getContext(), 1f), cy - dpF(getContext(), 5f));
                arrowPath.lineTo(cx + dpF(getContext(), 6f), cy);
                arrowPath.lineTo(cx + dpF(getContext(), 1f), cy + dpF(getContext(), 5f));
                canvas.drawPath(arrowPath, iconPaint);
            }
        }
    }

    // -------------------------------------------------------------------------
    // 5. GlassSelect + GlassMenu + GlassPopover + GlassDialog
    // -------------------------------------------------------------------------

    static final class GlassSelect extends LinearLayout {
        private final PortalViews app;
        private final String dialogTitle;
        private final String[] options;
        private int selectedIndex;
        private final TextView valueView;
        private final IntConsumer onSelect;

        GlassSelect(PortalViews app, String dialogTitle, String[] options, int initialIndex, IntConsumer onSelect) {
            super(app);
            this.app = app;
            this.dialogTitle = dialogTitle;
            this.options = options;
            this.selectedIndex = Math.max(0, Math.min(options.length - 1, initialIndex));
            this.onSelect = onSelect;
            setOrientation(HORIZONTAL);
            setGravity(Gravity.CENTER_VERTICAL);
            setPadding(app.dp(14), app.dp(11), app.dp(12), app.dp(11));
            setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 14, 0.84f, false));
            LiquidGlass.applyLensOptics(this, 14f);

            valueView = app.text(options.length == 0 ? "" : options[this.selectedIndex], 14, app.INK, true);
            addView(valueView, new LinearLayout.LayoutParams(0, -2, 1f));

            ImageView chev = app.glyph(R.drawable.ic_chevron, app.MUTED);
            chev.setRotation(90f);
            LinearLayout.LayoutParams chLp = new LinearLayout.LayoutParams(app.dp(16), app.dp(16));
            chLp.leftMargin = app.dp(8);
            addView(chev, chLp);

            LiquidGlass.attachPressSwell(this, true, this::openMenu);
        }

        int getSelectedIndex() {
            return selectedIndex;
        }

        void setSelectedIndex(int idx) {
            if (options.length == 0) return;
            selectedIndex = Math.max(0, Math.min(options.length - 1, idx));
            valueView.setText(options[selectedIndex]);
        }

        private void openMenu() {
            if (options.length == 0) return;
            showMenu(app, dialogTitle, options, selectedIndex, idx -> {
                setSelectedIndex(idx);
                if (onSelect != null) onSelect.accept(idx);
            });
        }
    }

    static Dialog showDialog(PortalViews app, String title, String subtitle, Consumer<LinearLayout> bodyBuilder) {
        return showDialog(app, title, subtitle, bodyBuilder, null);
    }

    static Dialog showDialog(
            PortalViews app,
            String title,
            String subtitle,
            Consumer<LinearLayout> bodyBuilder,
            Consumer<LinearLayout> footerBuilder) {
        return showDialog(app, title, subtitle, true, bodyBuilder, footerBuilder);
    }

    static Dialog showDialog(
            PortalViews app,
            String title,
            String subtitle,
            boolean dismissible,
            Consumer<LinearLayout> bodyBuilder,
            Consumer<LinearLayout> footerBuilder) {
        Dialog dlg = new Dialog(app);
        dlg.requestWindowFeature(Window.FEATURE_NO_TITLE);
        dlg.setCancelable(dismissible);
        dlg.setCanceledOnTouchOutside(dismissible);

        int screenH = app.getResources().getDisplayMetrics().heightPixels;
        int chromeDp = (title != null && !title.isEmpty() ? 32 : 0)
                + (subtitle != null && !subtitle.isEmpty() ? 32 : 8)
                + (footerBuilder != null ? 68 : 0)
                + 112;
        int maxScrollH = Math.max(app.dp(72), Math.min(Math.round(screenH * 0.56f), screenH - app.dp(chromeDp)));

        FrameLayout backdrop = new FrameLayout(app);
        backdrop.setPadding(app.dp(16), app.dp(16), app.dp(16), app.dp(16));
        ImageView frostLayer = new ImageView(app);
        frostLayer.setScaleType(ImageView.ScaleType.CENTER_CROP);
        frostLayer.setAlpha(0f);
        frostLayer.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO);
        backdrop.addView(frostLayer, new FrameLayout.LayoutParams(-1, -1));

        LinearLayout card = app.column();
        card.setClickable(true);
        card.setPadding(app.dp(18), app.dp(16), app.dp(18), app.dp(16));
        card.setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 24, 0.94f, true));
        card.setClipToOutline(true);
        LiquidGlass.applyLensOptics(card, 24f);

        if (title != null && !title.isEmpty()) {
            card.addView(app.text(title, 17, app.INK, true));
        }
        if (subtitle != null && !subtitle.isEmpty()) {
            TextView sub = app.text(subtitle, 12, app.MUTED, false);
            sub.setPadding(0, app.dp(3), 0, app.dp(10));
            card.addView(sub);
        } else {
            app.space(card, 6);
        }

        ScrollView scroll = new ScrollView(app) {
            @Override
            protected void onMeasure(int widthMeasureSpec, int heightMeasureSpec) {
                int clampedH = MeasureSpec.makeMeasureSpec(maxScrollH, MeasureSpec.AT_MOST);
                super.onMeasure(widthMeasureSpec, clampedH);
            }
        };
        scroll.setVerticalScrollBarEnabled(false);
        LinearLayout body = app.column();
        scroll.addView(body, new FrameLayout.LayoutParams(-1, -2));
        card.addView(scroll, new LinearLayout.LayoutParams(-1, -2));

        bodyBuilder.accept(body);

        if (footerBuilder != null) {
            LinearLayout footer = app.column();
            footer.setPadding(0, app.dp(10), 0, 0);
            footerBuilder.accept(footer);
            card.addView(footer, new LinearLayout.LayoutParams(-1, -2));
        }

        if (dismissible) backdrop.setOnClickListener(v -> dlg.dismiss());
        FrameLayout.LayoutParams clp = new FrameLayout.LayoutParams(-1, -2, Gravity.CENTER);
        backdrop.addView(card, clp);

        dlg.setContentView(backdrop);
        Window w = dlg.getWindow();
        if (w != null) {
            w.setBackgroundDrawable(new ColorDrawable(Color.TRANSPARENT));
            w.setLayout(-1, -1);
            w.addFlags(WindowManager.LayoutParams.FLAG_DIM_BEHIND);
            w.setDimAmount(app.isDark() ? 0.52f : 0.28f);
            if (Build.VERSION.SDK_INT >= 31 && LiquidGlass.isHardwareShaderSafe()) {
                try {
                    w.addFlags(WindowManager.LayoutParams.FLAG_BLUR_BEHIND);
                    w.getAttributes().setBlurBehindRadius(32);
                } catch (Throwable ignored) {
                }
            }
        }
        attachScreenFrost(app, w, frostLayer);
        dlg.show();
        return dlg;
    }

    /** Opentune ScreenFrost: downscaled PixelCopy + off-thread fast box blur behind modal cards. */
    private static void attachScreenFrost(PortalViews app, Window dialogWin, ImageView frostTarget) {
        if ("robolectric".equalsIgnoreCase(Build.FINGERPRINT)) return;
        Window appWin = app.getWindow();
        if (appWin == null) return;
        View decor = appWin.getDecorView();
        int dw = decor.getWidth(), dh = decor.getHeight();
        if (dw <= 0 || dh <= 0) return;
        int w = Math.max(1, dw / 6);
        int h = Math.max(1, dh / 6);
        try {
            Bitmap small = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
            PixelCopy.request(appWin, small, result -> {
                if (result != PixelCopy.SUCCESS) {
                    small.recycle();
                    return;
                }
                new Thread(() -> {
                    fastBoxBlur(small, 5, 2);
                    int veil = app.isDark() ? 0x6A000000 : 0x52FFFFFF;
                    new Canvas(small).drawColor(veil);
                    frostTarget.post(() -> {
                        if (!frostTarget.isAttachedToWindow()) {
                            small.recycle();
                            return;
                        }
                        if (dialogWin != null) dialogWin.setDimAmount(0f);
                        frostTarget.setImageBitmap(small);
                        frostTarget.animate().alpha(1f).setDuration(180).start();
                    });
                }, "AIR ScreenFrost").start();
            }, new Handler(Looper.getMainLooper()));
        } catch (Throwable ignored) {
        }
    }

    private static void fastBoxBlur(Bitmap bmp, int radius, int passes) {
        int w = bmp.getWidth(), h = bmp.getHeight();
        if (w <= 2 || h <= 2 || radius <= 0) return;
        int[] px = new int[w * h];
        int[] tmp = new int[w * h];
        bmp.getPixels(px, 0, w, 0, 0, w, h);
        int span = radius * 2 + 1;
        for (int pass = 0; pass < passes; pass++) {
            for (int y = 0; y < h; y++) {
                int rSum = 0, gSum = 0, bSum = 0, row = y * w;
                for (int i = -radius; i <= radius; i++) {
                    int c = px[row + Math.max(0, Math.min(w - 1, i))];
                    rSum += (c >> 16) & 0xFF;
                    gSum += (c >> 8) & 0xFF;
                    bSum += c & 0xFF;
                }
                for (int x = 0; x < w; x++) {
                    tmp[row + x] = 0xFF000000 | ((rSum / span) << 16) | ((gSum / span) << 8) | (bSum / span);
                    int add = px[row + Math.min(w - 1, x + radius + 1)];
                    int rem = px[row + Math.max(0, x - radius)];
                    rSum += ((add >> 16) & 0xFF) - ((rem >> 16) & 0xFF);
                    gSum += ((add >> 8) & 0xFF) - ((rem >> 8) & 0xFF);
                    bSum += (add & 0xFF) - (rem & 0xFF);
                }
            }
            for (int x = 0; x < w; x++) {
                int rSum = 0, gSum = 0, bSum = 0;
                for (int i = -radius; i <= radius; i++) {
                    int c = tmp[Math.max(0, Math.min(h - 1, i)) * w + x];
                    rSum += (c >> 16) & 0xFF;
                    gSum += (c >> 8) & 0xFF;
                    bSum += c & 0xFF;
                }
                for (int y = 0; y < h; y++) {
                    px[y * w + x] = 0xFF000000 | ((rSum / span) << 16) | ((gSum / span) << 8) | (bSum / span);
                    int add = tmp[Math.min(h - 1, y + radius + 1) * w + x];
                    int rem = tmp[Math.max(0, y - radius) * w + x];
                    rSum += ((add >> 16) & 0xFF) - ((rem >> 16) & 0xFF);
                    gSum += ((add >> 8) & 0xFF) - ((rem >> 8) & 0xFF);
                    bSum += (add & 0xFF) - (rem & 0xFF);
                }
            }
        }
        bmp.setPixels(px, 0, w, 0, 0, w, h);
    }

    static Dialog showMenu(PortalViews app, String title, String[] options, int selectedIndex, IntConsumer onSelect) {
        final Dialog[] ref = new Dialog[1];
        ref[0] = showDialog(app, title, null, body -> {
            for (int i = 0; i < options.length; i++) {
                int idx = i;
                boolean active = i == selectedIndex;
                LinearLayout row = app.rowLayout();
                row.setGravity(Gravity.CENTER_VERTICAL);
                row.setPadding(app.dp(14), app.dp(12), app.dp(14), app.dp(12));
                row.setBackground(active
                        ? LiquidGlass.tintedGlassDrawable(app, ColorUtils.setAlphaComponent(app.BLUE, 34), app.BLUE, 14)
                        : LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 14, 0.72f, false));
                LinearLayout.LayoutParams rlp = new LinearLayout.LayoutParams(-1, -2);
                rlp.bottomMargin = app.dp(6);
                body.addView(row, rlp);

                row.addView(app.text(options[i], 14, active ? app.BLUE : app.INK, active),
                        new LinearLayout.LayoutParams(0, -2, 1f));
                if (active) {
                    row.addView(app.text("✓", 14, app.BLUE, true));
                }
                LiquidGlass.attachPressSwell(row, true, () -> {
                    if (ref[0] != null) ref[0].dismiss();
                    onSelect.accept(idx);
                });
            }
        });
        return ref[0];
    }

    static Dialog showPopover(PortalViews app, String title, String message) {
        final Dialog[] ref = new Dialog[1];
        ref[0] = showDialog(app, title, null, body -> {
            TextView tv = app.text(message, 14, app.INK, false);
            tv.setLineSpacing(app.dp(3), 1.05f);
            tv.setPadding(0, 0, 0, app.dp(14));
            body.addView(tv);
            LiquidGlass.glassButton(app, body, "Got it", 0, true, true, () -> {
                if (ref[0] != null) ref[0].dismiss();
            });
        });
        return ref[0];
    }

    // -------------------------------------------------------------------------
    // 6. GlassAccordion (frosted expandable disclosure card)
    // -------------------------------------------------------------------------

    static LinearLayout glassAccordion(
            PortalViews app,
            LinearLayout parent,
            String title,
            String meta,
            boolean expandedInitially,
            Consumer<LinearLayout> contentBuilder) {
        LinearLayout card = LiquidGlass.glassCard(app, parent, app.mode, 14, 18, false);

        LinearLayout head = app.rowLayout();
        head.setGravity(Gravity.CENTER_VERTICAL);
        card.addView(head, -1, -2);

        LinearLayout copy = app.column();
        head.addView(copy, new LinearLayout.LayoutParams(0, -2, 1f));
        copy.addView(app.text(title, 15, app.INK, true));
        if (meta != null && !meta.isEmpty()) {
            TextView mv = app.text(meta, 12, app.MUTED, false);
            mv.setPadding(0, app.dp(2), 0, 0);
            copy.addView(mv);
        }

        ImageView chevron = app.glyph(R.drawable.ic_chevron, app.MUTED);
        chevron.setRotation(expandedInitially ? 90f : 0f);
        LinearLayout.LayoutParams chLp = new LinearLayout.LayoutParams(app.dp(16), app.dp(16));
        chLp.leftMargin = app.dp(8);
        head.addView(chevron, chLp);

        LinearLayout body = app.column();
        body.setPadding(0, app.dp(10), 0, 0);
        body.setVisibility(expandedInitially ? View.VISIBLE : View.GONE);
        contentBuilder.accept(body);
        card.addView(body, -1, -2);

        final boolean[] open = new boolean[]{expandedInitially};
        LiquidGlass.attachPressSwell(head, false, () -> {
            open[0] = !open[0];
            body.setVisibility(open[0] ? View.VISIBLE : View.GONE);
            chevron.animate().rotation(open[0] ? 90f : 0f).setDuration(200).start();
        });
        return card;
    }

    // -------------------------------------------------------------------------
    // 7. GlassSearch & GlassInput
    // -------------------------------------------------------------------------

    static EditText glassInput(PortalViews app, LinearLayout parent, String hint, int inputType) {
        EditText ed = new EditText(app);
        ed.setHint(hint);
        ed.setInputType(inputType);
        ed.setTextColor(app.INK);
        ed.setHintTextColor(app.MUTED);
        ed.setTextSize(14f);
        ed.setPadding(app.dp(14), app.dp(12), app.dp(14), app.dp(12));
        ed.setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 14, 0.82f, false));
        ed.setOnFocusChangeListener((v, hasFocus) -> {
            if (hasFocus) {
                ed.setBackground(LiquidGlass.tintedGlassDrawable(
                        app,
                        ColorUtils.setAlphaComponent(app.WHITE, app.isDark() ? 140 : 108),
                        app.BLUE,
                        14));
            } else {
                ed.setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 14, 0.82f, false));
            }
        });
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
        lp.bottomMargin = app.dp(10);
        parent.addView(ed, lp);
        return ed;
    }

    static EditText glassSearch(PortalViews app, LinearLayout parent, String hint) {
        LinearLayout shell = app.rowLayout();
        shell.setGravity(Gravity.CENTER_VERTICAL);
        shell.setPadding(app.dp(14), app.dp(4), app.dp(10), app.dp(4));
        shell.setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 22, 0.84f, false));
        shell.setClipToOutline(true);
        LiquidGlass.applyLensOptics(shell, 22f);
        LinearLayout.LayoutParams slp = new LinearLayout.LayoutParams(-1, -2);
        slp.bottomMargin = app.dp(10);
        parent.addView(shell, slp);

        ImageView icon = new ImageView(app);
        icon.setImageResource(R.drawable.ic_search);
        icon.setColorFilter(app.MUTED);
        LinearLayout.LayoutParams ilp = new LinearLayout.LayoutParams(app.dp(18), app.dp(18));
        ilp.rightMargin = app.dp(8);
        shell.addView(icon, ilp);

        EditText ed = new EditText(app);
        ed.setHint(hint);
        ed.setTextColor(app.INK);
        ed.setHintTextColor(app.MUTED);
        ed.setTextSize(14f);
        ed.setBackground(null);
        ed.setSingleLine(true);
        ed.setPadding(0, app.dp(8), 0, app.dp(8));
        shell.addView(ed, new LinearLayout.LayoutParams(0, -2, 1f));

        TextView clear = app.text("✕", 13, app.MUTED, true);
        clear.setPadding(app.dp(8), app.dp(4), app.dp(6), app.dp(4));
        clear.setVisibility(View.GONE);
        clear.setOnClickListener(v -> ed.setText(""));
        shell.addView(clear);

        ed.addTextChangedListener(new TextWatcher() {
            @Override public void beforeTextChanged(CharSequence s, int start, int count, int after) {}
            @Override public void onTextChanged(CharSequence s, int start, int before, int count) {}
            @Override
            public void afterTextChanged(Editable s) {
                clear.setVisibility(s != null && s.length() > 0 ? View.VISIBLE : View.GONE);
            }
        });
        ed.setOnFocusChangeListener((v, hasFocus) -> shell.setBackground(hasFocus
                ? LiquidGlass.tintedGlassDrawable(
                        app,
                        ColorUtils.setAlphaComponent(app.WHITE, app.isDark() ? 140 : 108),
                        app.BLUE,
                        22)
                : LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 22, 0.78f, false)));
        return ed;
    }

    // -------------------------------------------------------------------------
    // 8. GlassDateReel / YearReel (snapped vertical glass wheel picker)
    // -------------------------------------------------------------------------

    static final class YearReel extends FrameLayout {
        private final PortalViews app;
        private final String[] years;
        private final ScrollView scroll;
        private final LinearLayout track;
        private final int rowH;
        private final IntConsumer onSelect;
        private int selectedIndex;
        private final TextView[] labels;

        @SuppressLint("ClickableViewAccessibility")
        YearReel(PortalViews app, String[] years, int initialIndex, IntConsumer onSelect) {
            super(app);
            this.app = app;
            this.years = years;
            this.selectedIndex = Math.max(0, Math.min(years.length - 1, initialIndex));
            this.onSelect = onSelect;
            this.rowH = app.dp(42);
            this.labels = new TextView[years.length];

            setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 18, 0.45f, false));
            setClipToOutline(true);
            LiquidGlass.applyLensOptics(this, 18f);

            View lensBand = new View(app);
            lensBand.setBackground(LiquidGlass.tintedGlassDrawable(
                    app,
                    ColorUtils.setAlphaComponent(app.BLUE, 34),
                    app.BLUE,
                    12));
            FrameLayout.LayoutParams blp = new FrameLayout.LayoutParams(-1, rowH, Gravity.CENTER_VERTICAL);
            blp.leftMargin = app.dp(8);
            blp.rightMargin = app.dp(8);
            addView(lensBand, blp);

            scroll = new ScrollView(app);
            scroll.setVerticalScrollBarEnabled(false);
            scroll.setOverScrollMode(OVER_SCROLL_NEVER);
            addView(scroll, new FrameLayout.LayoutParams(-1, rowH * 3));

            track = app.column();
            track.setPadding(0, rowH, 0, rowH);
            scroll.addView(track, -1, -2);

            for (int i = 0; i < years.length; i++) {
                int idx = i;
                TextView tv = app.text(years[i], 16, app.INK, i == selectedIndex);
                tv.setGravity(Gravity.CENTER);
                tv.setClickable(true);
                tv.setFocusable(true);
                tv.setOnClickListener(v -> select(idx, true));
                labels[i] = tv;
                track.addView(tv, new LinearLayout.LayoutParams(-1, rowH));
            }

            scroll.getViewTreeObserver().addOnScrollChangedListener(this::updateRowStyles);
            scroll.setOnTouchListener((v, ev) -> {
                if (v.getParent() != null) v.getParent().requestDisallowInterceptTouchEvent(true);
                if (ev.getActionMasked() == MotionEvent.ACTION_UP || ev.getActionMasked() == MotionEvent.ACTION_CANCEL) {
                    post(this::snapToNearest);
                }
                return false;
            });

            post(() -> {
                scroll.scrollTo(0, selectedIndex * rowH);
                updateRowStyles();
            });
        }

        private void updateRowStyles() {
            int sy = scroll.getScrollY();
            int nearest = Math.max(0, Math.min(years.length - 1, Math.round((float) sy / rowH)));
            for (int i = 0; i < labels.length; i++) {
                float dist = Math.abs(i * rowH - sy) / (float) rowH;
                float alpha = Math.max(0.32f, 1f - dist * 0.42f);
                float scale = Math.max(0.86f, 1f - dist * 0.1f);
                labels[i].setAlpha(alpha);
                labels[i].setScaleX(scale);
                labels[i].setScaleY(scale);
                labels[i].setTextColor(i == nearest ? app.BLUE : app.INK);
            }
        }

        private void snapToNearest() {
            int idx = Math.max(0, Math.min(years.length - 1, Math.round((float) scroll.getScrollY() / rowH)));
            select(idx, true);
        }

        void select(int idx, boolean notify) {
            selectedIndex = Math.max(0, Math.min(years.length - 1, idx));
            scroll.smoothScrollTo(0, selectedIndex * rowH);
            updateRowStyles();
            if (notify && onSelect != null) onSelect.accept(selectedIndex);
        }

        @Override
        protected void onMeasure(int widthMeasureSpec, int heightMeasureSpec) {
            super.onMeasure(widthMeasureSpec, MeasureSpec.makeMeasureSpec(rowH * 3, MeasureSpec.EXACTLY));
        }
    }
}
