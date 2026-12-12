package dev.air.study;

import android.app.Activity;
import android.content.res.ColorStateList;
import android.graphics.Typeface;
import android.graphics.drawable.*;
import android.view.*;
import android.widget.*;
import java.util.function.Consumer;

class AirViews extends Activity {
    int INK=0xff1d1d1f, MUTED=0xff6e6e73, SUBTLE_TXT=0xff48484a, BLUE=0xffd33431, PAPER=0xfff4f2f4, WHITE=0xffffffff, LINE=0xffe5e5ea;
    int CTA_BG=0xffd33431, CTA_FG=0xffffffff, ACCENT_SOFT=0x1fe53935;
    int POS=0xff347c37, POS_SOFT=0x1743a047, NEG=0xffd70015, NEG_SOFT=0x14d70015, WARN=0xffb74f00, WARN_SOFT=0x17ff6f00, REV=0xff83219c, REV_SOFT=0x148e24aa;
    LinearLayout page, body;
    ScrollView scroll;
    Typeface font;
    float textScale = 1f;
    int fontChoice = 0;

    int dp(float value) { return (int)(getResources().getDisplayMetrics().density * value + .5f); }

    LinearLayout column() {
        LinearLayout l = new LinearLayout(this);
        l.setOrientation(LinearLayout.VERTICAL);
        return l;
    }

    LinearLayout rowLayout() {
        LinearLayout l = new LinearLayout(this);
        l.setOrientation(LinearLayout.HORIZONTAL);
        l.setGravity(Gravity.CENTER_VERTICAL);
        return l;
    }

    GradientDrawable bg(int fill, int radius) {
        GradientDrawable g = new GradientDrawable();
        g.setColor(fill);
        g.setCornerRadius(dp(radius));
        return g;
    }

    GradientDrawable strokeBg(int fill, int border, int radius) {
        GradientDrawable g = bg(fill, radius);
        g.setStroke(dp(1), border);
        return g;
    }

    TextView text(String s, int size, int color, boolean bold) {
        TextView t = new TextView(this);
        t.setText(s); t.setTextSize(size * textScale); t.setTextColor(color);
        if (fontChoice == 1) {
            t.setTypeface(Typeface.SANS_SERIF, bold ? Typeface.BOLD : Typeface.NORMAL);
        } else if (fontChoice == 2) {
            t.setTypeface(Typeface.SERIF, bold ? Typeface.BOLD : Typeface.NORMAL);
        } else {
            t.setTypeface(font);
            t.setFontVariationSettings(bold ? "'wght' 700" : "'wght' 500");
        }
        t.setIncludeFontPadding(true);
        return t;
    }

    TextView mono(String s, int size, int color, boolean bold) {
        TextView t = new TextView(this);
        t.setText(s); t.setTextSize(size * textScale); t.setTextColor(color);
        t.setTypeface(Typeface.MONOSPACE, bold ? Typeface.BOLD : Typeface.NORMAL);
        t.setFontFeatureSettings("tnum");
        return t;
    }

    void space(LinearLayout parent, int size) { parent.addView(new Space(this), 1, dp(size)); }

    void label(LinearLayout parent, String s) {
        TextView t = text(s, 15, MUTED, false);
        t.setLineSpacing(dp(3), 1f);
        parent.addView(t);
    }

    void heading(LinearLayout parent, String s) {
        space(parent, 18);
        TextView h = text(s, 18, INK, true);
        h.setLetterSpacing(-.02f);
        parent.addView(h);
        space(parent, 8);
    }

    TextView pill(String label, int fg, int fill, int border) {
        TextView t = text(label, 12, fg, true);
        t.setPadding(dp(10), dp(4), dp(10), dp(4));
        t.setBackground(strokeBg(fill, border, 20));
        return t;
    }

    LinearLayout card(LinearLayout parent, int padDp, int radiusDp) {
        LinearLayout c = column();
        c.setPadding(dp(padDp), dp(padDp), dp(padDp), dp(padDp));
        c.setBackground(strokeBg((WHITE & 0x00FFFFFF) | 0x44000000, LINE, radiusDp));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
        lp.topMargin = dp(8);
        parent.addView(c, lp);
        return c;
    }

    void divider(LinearLayout parent) {
        View line = new View(this);
        line.setBackgroundColor(LINE);
        parent.addView(line, -1, dp(1));
    }

    Button button(LinearLayout parent, String name, boolean primary, Runnable click) {
        Button b = new Button(this);
        b.setText(name); b.setTextSize(14); b.setTypeface(font, Typeface.BOLD); b.setAllCaps(false);
        b.setTextColor(primary ? CTA_FG : INK); b.setMinHeight(dp(46)); b.setPadding(dp(14), dp(10), dp(14), dp(10));
        b.setStateListAnimator(null);
        b.setClipToOutline(true);
        b.setBackground(new RippleDrawable(ColorStateList.valueOf(0x22a1a1a6),
            primary ? bg(CTA_BG, 12) : strokeBg((WHITE & 0x00FFFFFF) | 0x44000000, LINE, 12), null));
        b.setOnClickListener(v -> click.run());
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
        lp.topMargin = dp(9);
        parent.addView(b, lp);
        return b;
    }

    EditText field(LinearLayout parent, String hint, int type) {
        EditText e = new EditText(this);
        e.setSingleLine(true); e.setInputType(type); e.setHint(hint); e.setTextSize(15); e.setTypeface(font);
        e.setTextColor(INK); e.setHintTextColor(MUTED); e.setMinimumHeight(dp(48));
        e.setPadding(dp(12), 0, dp(12), 0);
        e.setBackground(strokeBg((WHITE & 0x00FFFFFF) | 0x44000000, LINE, 12));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
        lp.topMargin = dp(9);
        parent.addView(e, lp);
        return e;
    }

    void disclosure(LinearLayout parent, String title, boolean openByDefault, Consumer<LinearLayout> fillContent) {
        LinearLayout box = card(parent, 0, 14);
        LinearLayout head = rowLayout();
        head.setPadding(dp(14), dp(12), dp(14), dp(12));
        head.setMinimumHeight(dp(48));
        TextView label = text(title, 15, INK, true);
        head.addView(label, new LinearLayout.LayoutParams(0, -2, 1));
        TextView arrow = text(openByDefault ? "▾" : "▸", 15, MUTED, true);
        head.addView(arrow);
        box.addView(head);

        LinearLayout inner = column();
        inner.setPadding(dp(14), 0, dp(14), dp(14));
        inner.setVisibility(openByDefault ? View.VISIBLE : View.GONE);
        box.addView(inner);
        fillContent.accept(inner);

        head.setFocusable(true);
        head.setBackground(new RippleDrawable(ColorStateList.valueOf(0x1fa1a1a6), null, bg(0xffffffff, 14)));
        head.setOnClickListener(v -> {
            boolean show = inner.getVisibility() != View.VISIBLE;
            inner.setVisibility(show ? View.VISIBLE : View.GONE);
            arrow.setText(show ? "▾" : "▸");
        });
    }
}
