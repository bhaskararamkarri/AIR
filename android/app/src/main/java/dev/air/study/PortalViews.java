package dev.air.study;

import android.content.res.ColorStateList;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.LayerDrawable;
import android.graphics.drawable.RippleDrawable;
import android.text.Editable;
import android.text.InputType;
import android.text.TextWatcher;
import android.view.*;
import android.widget.*;
import androidx.core.graphics.ColorUtils;

abstract class PortalViews extends AirViews {
    private static final String[] DESTINATIONS = {"Home", "Study", "Exams", "Profile"};
    private static final int[] NAV_ICONS = {R.drawable.ic_home, R.drawable.ic_study, R.drawable.ic_exams, R.drawable.ic_profile};
    private static final String[] ADMIN_DESTINATIONS = {"Home", "Study", "Exams", "Profile", "Admin"};
    private static final int[] ADMIN_NAV_ICONS = {R.drawable.ic_home, R.drawable.ic_study, R.drawable.ic_exams, R.drawable.ic_profile, R.drawable.ic_shield};
    static final int[] SUBJECT_ICONS = {R.drawable.ic_physics, R.drawable.ic_chemistry, R.drawable.ic_botany, R.drawable.ic_zoology};

    // Exact Opentune color tokens: [PAPER, WHITE, elevated, INK, MUTED, SUBTLE_TXT, BLUE, LINE, CTA_BG, CTA_FG, ACCENT_SOFT]
    // Mode 0: Opentune Light · Mode 1: Opentune Graphite Dark · Mode 2: Opentune Pure Black OLED (seed 0xFFE53935)
    private static final int[][] PALETTES = {
        {0xfff4f2f4, 0xffffffff, 0xffe8e6e9, 0xff1d1d1f, 0xff6e6e73, 0xff48484a, 0xffd33431, 0xffe5e5ea, 0xffd33431, 0xffffffff, 0x1fe53935},
        {0xff1e1c1e, 0xff252325, 0xff2f2c2e, 0xfff5f5f7, 0xffa1a1a6, 0xffc7c7cc, 0xffe8514d, 0xff38383a, 0xffe8514d, 0xffffffff, 0x2ee8514d},
        {0xff000000, 0xff1b1b1d, 0xff232325, 0xfff2f2f3, 0xff9a9aa0, 0xffc7c7cc, 0xffe8514d, 0xff2e2e32, 0xffe8514d, 0xffffffff, 0x2ee8514d}
    };
    private static final int[][] SEMANTICS = {
        {0xff347c37, 0x1743a047, 0xffd70015, 0x14d70015, 0xffb74f00, 0x17ff6f00, 0xff83219c, 0x148e24aa},
        {0xff5aab5d, 0x245aab5d, 0xffff453a, 0x24ff453a, 0xffff801f, 0x24ff801f, 0xffb268c5, 0x24b268c5},
        {0xff5aab5d, 0x245aab5d, 0xffff453a, 0x24ff453a, 0xffff801f, 0x24ff801f, 0xffb268c5, 0x24b268c5}
    };
    private static final int[][] INKS = {
        {0xff0379b2, 0xffb74f00, 0xff347c37, 0xff007e71},
        {0xff21a7e8, 0xffff801f, 0xff5aab5d, 0xff1f978b},
        {0xff21a7e8, 0xffff801f, 0xff5aab5d, 0xff1f978b}
    };
    private static final int[][] TINTS = {
        {0xffe1f5fe, 0xfffff3e0, 0xffe8f5e9, 0xffe0f2f1},
        {0xff102a38, 0xff332011, 0xff132d16, 0xff0f2d2a},
        {0xff0d202a, 0xff26180d, 0xff0e2110, 0xff0b211f}
    };

    static final int[] ACCENT_SEEDS = {
        0xFFE53935, // Opentune Crimson (default)
        0xFF8E24AA, // Opentune Purple
        0xFF3949AB, // Opentune Indigo
        0xFF039BE5, // Opentune Sky
        0xFF00897B, // Opentune Teal
        0xFF43A047, // Opentune Green
        0xFFFF6F00  // Opentune Amber
    };
    static final String[] ACCENT_NAMES = {"Crimson", "Purple", "Indigo", "Sky", "Teal", "Green", "Amber"};
    static final float[] TEXT_SCALES = {0.90f, 1.0f, 1.12f, 1.24f};

    static boolean isDarkMode(int m) { return m == 1 || m == 2; }
    boolean isDark() { return isDarkMode(mode); }

    static int readableKey(int seed, boolean dark) {
        if (seed == 0xFFE53935) return dark ? 0xFFE8514D : 0xFFD33431;
        int c = ColorUtils.blendARGB(seed, dark ? Color.WHITE : Color.BLACK, dark ? 0.12f : 0.08f);
        for (int i = 0; i < 12; i++) {
            double lum = ColorUtils.calculateLuminance(c);
            if (dark && lum < 0.20) {
                c = ColorUtils.blendARGB(c, Color.WHITE, 0.08f);
            } else if (!dark && lum > 0.17) {
                c = ColorUtils.blendARGB(c, Color.BLACK, 0.08f);
            } else {
                break;
            }
        }
        return c;
    }

    int mode, elevated, accentIdx, glassStyle, textScaleIdx;
    boolean reduceAnim, hapticsOn = true;
    LinearLayout titleRow, cbtHeader, cbtFooter, topHeroLeft;
    LiquidGlass.MarkRefreshLayout refreshWrap;
    private FrameLayout content;
    private View dockView;

    abstract void navigate(String destination);
    abstract void redrawScreen();

    String profileInitial() { return "A"; }
    void openAccountMenu() {}
    boolean isAdmin() { return false; }
    void quickSearch() {}
    void refreshCurrentScreen(Runnable onDone) { if (onDone != null) onDone.run(); }

    void applyPalette() {
        android.content.SharedPreferences prefs = getSharedPreferences("appearance", MODE_PRIVATE);
        mode = Math.max(0, Math.min(2, prefs.getInt("mode", 0)));
        accentIdx = Math.max(0, Math.min(ACCENT_SEEDS.length - 1, prefs.getInt("accent_idx", 0)));
        glassStyle = Math.max(0, Math.min(2, prefs.getInt("glass_style", 0)));
        textScaleIdx = Math.max(0, Math.min(TEXT_SCALES.length - 1, prefs.getInt("text_scale_idx", 1)));
        textScale = TEXT_SCALES[textScaleIdx];
        fontChoice = Math.max(0, Math.min(2, prefs.getInt("font_family", 0)));
        reduceAnim = prefs.getBoolean("reduce_anim", false);
        hapticsOn = prefs.getBoolean("haptics", true);

        int[] p = PALETTES[mode];
        PAPER = p[0]; WHITE = p[1]; elevated = p[2]; INK = p[3]; MUTED = p[4]; SUBTLE_TXT = p[5];
        LINE = p[7]; CTA_FG = p[9];
        BLUE = readableKey(ACCENT_SEEDS[accentIdx], isDark());
        CTA_BG = BLUE;
        ACCENT_SOFT = ColorUtils.setAlphaComponent(BLUE, isDark() ? 0x2E : 0x1E);
        int[] s = SEMANTICS[mode];
        POS = s[0]; POS_SOFT = s[1]; NEG = s[2]; NEG_SOFT = s[3]; WARN = s[4]; WARN_SOFT = s[5]; REV = s[6]; REV_SOFT = s[7];
    }

    static int subjectIndex(String key) {
        if ("physics".equals(key)) return 0;
        if ("chemistry".equals(key)) return 1;
        if ("botany".equals(key)) return 2;
        if ("zoology".equals(key)) return 3;
        return -1;
    }

    int subjectInk(int index) { return index >= 0 && index < 4 ? INKS[mode][index] : BLUE; }
    int subjectTint(int index) { return index >= 0 && index < 4 ? TINTS[mode][index] : ACCENT_SOFT; }

    GradientDrawable outline(int fill, int radius) {
        return strokeBg(fill, LINE, radius);
    }

    ImageView glyph(int id, int tint) {
        ImageView icon = new ImageView(this);
        icon.setImageResource(id);
        icon.setColorFilter(tint);
        icon.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO);
        return icon;
    }

    void interactive(View v, Runnable action) {
        LiquidGlass.attachPressSwell(v, false, action);
    }

    void iconAction(LinearLayout bar, int resource, String description, Runnable action) {
        ImageView b = glyph(resource, MUTED);
        b.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_YES);
        b.setContentDescription(description);
        b.setPadding(dp(12), dp(12), dp(12), dp(12));
        b.setBackground(LiquidGlass.surfaceDrawable(this, mode, WHITE, LINE, 14, isDark() ? 0.70f : 0.80f, false));
        LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(dp(44), dp(44));
        p.leftMargin = dp(7);
        bar.addView(b, p);
        LiquidGlass.attachPressSwell(b, true, action);
    }

    private void addThemeButton(LinearLayout bar) {
        int[] icons = {R.drawable.ic_moon, R.drawable.ic_study, R.drawable.ic_sun};
        String[] names = {"Opentune Graphite", "Opentune OLED", "Opentune Light"};
        iconAction(bar, icons[mode], "Switch to " + names[mode], () -> {
            getSharedPreferences("appearance", MODE_PRIVATE).edit().putInt("mode", (mode + 1) % 3).apply();
            redrawScreen();
        });
    }

    private void addUnifiedHeaderCapsule(LinearLayout parent) {
        int[] icons = {R.drawable.ic_moon, R.drawable.ic_study, R.drawable.ic_sun};
        String[] names = {"Opentune Graphite", "Opentune OLED", "Opentune Light"};

        LinearLayout capsule = rowLayout();
        capsule.setGravity(Gravity.CENTER_VERTICAL);
        capsule.setPadding(dp(6), dp(5), dp(6), dp(5));
        capsule.setBackground(LiquidGlass.surfaceDrawable(this, mode, WHITE, LINE, 26, isDark() ? 0.78f : 0.88f, true));
        capsule.setClipToOutline(true);
        capsule.setElevation(dp(4));

        ImageView themeBtn = glyph(icons[mode], INK);
        themeBtn.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_YES);
        themeBtn.setContentDescription("Switch to " + names[mode]);
        themeBtn.setPadding(dp(8), dp(8), dp(8), dp(8));
        LiquidGlass.attachPressSwell(themeBtn, true, () -> {
            getSharedPreferences("appearance", MODE_PRIVATE).edit().putInt("mode", (mode + 1) % 3).apply();
            redrawScreen();
        });
        capsule.addView(themeBtn, dp(36), dp(36));

        spaceRow(capsule, 6);

        TextView avatar = text(profileInitial(), 15, Color.WHITE, true);
        avatar.setGravity(Gravity.CENTER);
        avatar.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_YES);
        avatar.setContentDescription("Account menu");
        android.graphics.drawable.GradientDrawable badgeBg = new android.graphics.drawable.GradientDrawable();
        badgeBg.setShape(android.graphics.drawable.GradientDrawable.OVAL);
        badgeBg.setColor(0xFF8E24AA);
        avatar.setBackground(badgeBg);
        LiquidGlass.attachPressSwell(avatar, true, this::openAccountMenu);
        capsule.addView(avatar, new LinearLayout.LayoutParams(dp(34), dp(34)));

        LinearLayout.LayoutParams clp = new LinearLayout.LayoutParams(-2, -2);
        clp.leftMargin = dp(8);
        parent.addView(capsule, clp);
    }

    void cbtLayout() {
        dockView = null;
        refreshWrap = null;
        applyPalette();
        page = column();
        page.setFocusableInTouchMode(true);
        page.setBackgroundColor(PAPER);
        page.setOnApplyWindowInsetsListener((v, i) -> {
            v.setPadding(i.getSystemWindowInsetLeft(), i.getSystemWindowInsetTop(), i.getSystemWindowInsetRight(), i.getSystemWindowInsetBottom());
            return i;
        });
        getWindow().getDecorView().setSystemUiVisibility(isDark() ? 0 : View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
        setContentView(page);

        cbtHeader = column();
        cbtHeader.setBackground(LiquidGlass.surfaceDrawable(this, mode, WHITE, LINE, 0, isDark() ? 0.82f : 0.90f, true));
        page.addView(cbtHeader, -1, -2);

        content = new FrameLayout(this);
        content.setBackground(LiquidGlass.ambientBackground(mode, PAPER, BLUE, TINTS[mode]));
        page.addView(content, new LinearLayout.LayoutParams(-1, 0, 1));

        scroll = new ScrollView(this);
        scroll.setFillViewport(true);
        scroll.setClipToPadding(false);
        content.addView(scroll, new FrameLayout.LayoutParams(-1, -1));

        LinearLayout outer = column();
        outer.setPadding(dp(16), dp(14), dp(16), dp(24));
        scroll.addView(outer);

        body = column();
        outer.addView(body, -1, -2);

        cbtFooter = column();
        cbtFooter.setBackground(LiquidGlass.surfaceDrawable(this, mode, WHITE, LINE, 0, isDark() ? 0.84f : 0.92f, true));
        page.addView(cbtFooter, -1, -2);
    }

    private boolean isImeVisible(WindowInsets insets) {
        if (android.os.Build.VERSION.SDK_INT >= 30) {
            return insets.isVisible(WindowInsets.Type.ime());
        }
        return insets.getSystemWindowInsetBottom() > dp(120);
    }

    void portalLayout(String title, String subtitle, String section, Runnable up, boolean dock, boolean auth) {
        cbtHeader = null;
        cbtFooter = null;
        dockView = null;
        refreshWrap = null;
        topHeroLeft = null;
        applyPalette();
        page = column();
        page.setFocusableInTouchMode(true);
        page.setBackgroundColor(PAPER);
        getWindow().getDecorView().setSystemUiVisibility(isDark() ? 0 : View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
        setContentView(page);

        content = new FrameLayout(this);
        content.setBackground(LiquidGlass.ambientBackground(mode, PAPER, BLUE, TINTS[mode]));
        page.addView(content, new LinearLayout.LayoutParams(-1, 0, 1));

        scroll = new ScrollView(this);
        scroll.setFillViewport(true);
        scroll.setClipToPadding(false);
        if (auth) {
            content.addView(scroll, new FrameLayout.LayoutParams(-1, -1));
        } else {
            refreshWrap = new LiquidGlass.MarkRefreshLayout(this, scroll, this::refreshCurrentScreen);
            content.addView(refreshWrap, new FrameLayout.LayoutParams(-1, -1));
        }

        LinearLayout outer = column();
        outer.setPadding(dp(16), dp(auth ? 20 : 12), dp(16), dp(dock ? 108 : 28));
        if (auth) outer.setGravity(Gravity.CENTER);
        scroll.addView(outer);

        final android.graphics.Rect visibleFrame = new android.graphics.Rect();
        Runnable syncDockForKeyboard = () -> {
            if (dockView == null) return;
            View root = page.getRootView();
            int rootH = root == null ? 0 : root.getHeight();
            if (rootH <= 0) return;
            page.getWindowVisibleDisplayFrame(visibleFrame);
            boolean imeOpen = (rootH - visibleFrame.bottom) > dp(120);
            int targetVis = imeOpen ? View.GONE : View.VISIBLE;
            if (dockView.getVisibility() != targetVis) {
                dockView.setVisibility(targetVis);
                outer.setPadding(dp(16), dp(auth ? 20 : 20), dp(16), dp(imeOpen || !dock ? 28 : 108));
            }
        };
        page.setOnApplyWindowInsetsListener((v, i) -> {
            v.setPadding(i.getSystemWindowInsetLeft(), i.getSystemWindowInsetTop(), i.getSystemWindowInsetRight(), i.getSystemWindowInsetBottom());
            boolean ime = isImeVisible(i);
            if (dockView != null) {
                dockView.setVisibility(ime ? View.GONE : View.VISIBLE);
                outer.setPadding(dp(16), dp(auth ? 20 : 20), dp(16), dp(ime || !dock ? 28 : 108));
            }
            return i;
        });
        page.getViewTreeObserver().addOnGlobalLayoutListener(syncDockForKeyboard::run);

        if (auth) {
            LinearLayout topTools = rowLayout();
            topTools.setGravity(Gravity.END);
            addThemeButton(topTools);
            outer.addView(topTools, new LinearLayout.LayoutParams(-1, -2));
            space(outer, 12);
        } else {
            LinearLayout topBar = rowLayout();
            topBar.setGravity(Gravity.TOP);
            if (up != null) {
                LinearLayout backPill = rowLayout();
                backPill.setGravity(Gravity.CENTER);
                backPill.setBackground(LiquidGlass.surfaceDrawable(this, mode, WHITE, LINE, 22, isDark() ? 0.72f : 0.84f, false));
                backPill.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_YES);
                backPill.setContentDescription("Go back");
                backPill.addView(glyph(R.drawable.ic_back, INK), dp(18), dp(18));
                LiquidGlass.attachPressSwell(backPill, true, up);
                topBar.addView(backPill, new LinearLayout.LayoutParams(dp(44), dp(44)));
                spaceRow(topBar, 10);
            }
            topHeroLeft = column();
            topHeroLeft.setVisibility(View.GONE);
            topBar.addView(topHeroLeft, new LinearLayout.LayoutParams(0, -2, 1));
            View topSpacer = new View(this);
            topBar.addView(topSpacer, new LinearLayout.LayoutParams(0, 1, 1));
            if (dock) {
                addUnifiedHeaderCapsule(topBar);
            }
            LinearLayout.LayoutParams tblp = new LinearLayout.LayoutParams(-1, -2);
            tblp.bottomMargin = dp(8);
            outer.addView(topBar, tblp);
        }

        body = column();
        outer.addView(body, -1, -2);

        if (auth) {
            body.setPadding(dp(20), dp(24), dp(20), dp(24));
            body.setBackground(LiquidGlass.surfaceDrawable(this, mode, WHITE, LINE, 24, isDark() ? 0.76f : 0.86f, true));
            body.setClipToOutline(true);
            LiquidGlass.applyLensOptics(body, 24f);
            body.setElevation(dp(8));
            LinearLayout brand = rowLayout();
            ImageView mark = new ImageView(this);
            mark.setImageResource(R.drawable.air_mark);
            brand.addView(mark, dp(30), dp(30));
            TextView brandText = text("  AIR", 15, INK, true);
            brand.addView(brandText);
            TextView tag = mono("  NEET-UG", 11, SUBTLE_TXT, false);
            brand.addView(tag);
            body.addView(brand);
            space(body, 14);
        }

        titleRow = new LinearLayout(this);
        titleRow.setGravity(Gravity.CENTER_VERTICAL);
        if (!title.isEmpty()) {
            TextView h = text(title, auth ? 22 : 28, INK, true);
            h.setLetterSpacing(-.03f);
            if (android.os.Build.VERSION.SDK_INT >= 28) h.setAccessibilityHeading(true);
            titleRow.addView(h, new LinearLayout.LayoutParams(0, -2, 1));
            body.addView(titleRow);
        }
        if (!subtitle.isEmpty()) label(body, subtitle);
        if (!auth) {
            LiquidGlass.TopEdgeFrostView topFrost = new LiquidGlass.TopEdgeFrostView(this, PAPER);
            content.addView(topFrost, new FrameLayout.LayoutParams(-1, dp(24), Gravity.TOP));
        }
        if (dock) addDock(section);
    }

    private void addDock(String active) {
        String[] dests = isAdmin() ? ADMIN_DESTINATIONS : DESTINATIONS;
        int[] icons = isAdmin() ? ADMIN_NAV_ICONS : NAV_ICONS;
        dockView = LiquidGlass.addFloatingDockWithSearchOrb(this, content, dests, icons, active, this::navigate, this::quickSearch);
    }

    @Override
    TextView pill(String label, int fg, int fill, int border) {
        TextView t = text(label, 12, fg, true);
        t.setPadding(dp(10), dp(4), dp(10), dp(4));
        t.setBackground(LiquidGlass.tintedGlassDrawable(
                this,
                ColorUtils.setAlphaComponent(fill, Math.max(Color.alpha(fill), isDark() ? 82 : 120)),
                border == 0 ? fg : border,
                20));
        return t;
    }

    @Override
    LinearLayout card(LinearLayout parent, int padDp, int radiusDp) {
        return LiquidGlass.glassCard(this, parent, mode, padDp, radiusDp, false);
    }

    @Override
    Button button(LinearLayout parent, String name, boolean primary, Runnable click) {
        Button b = new Button(this);
        b.setText(name); b.setTextSize(14); b.setTypeface(font, Typeface.BOLD); b.setAllCaps(false);
        b.setTextColor(primary ? CTA_FG : INK); b.setMinHeight(dp(46)); b.setPadding(dp(16), dp(10), dp(16), dp(10));
        b.setStateListAnimator(null);
        b.setClipToOutline(true);
        b.setBackground(primary
                ? LiquidGlass.tintedGlassDrawable(this, CTA_BG, Color.WHITE, 22)
                : LiquidGlass.surfaceDrawable(this, mode, WHITE, LINE, 22, isDark() ? 0.68f : 0.80f, false));
        b.setElevation(dp(primary ? 3 : 1));
        LiquidGlass.attachPressSwell(b, true, click);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
        lp.topMargin = dp(9);
        parent.addView(b, lp);
        return b;
    }

    @Override
    EditText field(LinearLayout parent, String hint, int type) {
        EditText e = GlassControls.glassInput(this, parent, hint, type);
        e.setSingleLine(true);
        e.setTypeface(font);
        e.setMinimumHeight(dp(48));
        return e;
    }

    @Override
    void disclosure(LinearLayout parent, String title, boolean openByDefault, java.util.function.Consumer<LinearLayout> fillContent) {
        GlassControls.glassAccordion(this, parent, title, null, openByDefault, fillContent);
    }

    void backChip(LinearLayout parent, String textLabel, int iconRes, int iconTint, Runnable action) {
        LinearLayout chip = rowLayout();
        chip.setPadding(dp(12), dp(8), dp(14), dp(8));
        chip.setMinimumHeight(dp(44));
        chip.setBackground(LiquidGlass.surfaceDrawable(this, mode, WHITE, LINE, 22, isDark() ? 0.72f : 0.82f, false));
        LiquidGlass.applyLensOptics(chip, 22f);
        TextView chev = text("‹", 16, MUTED, true);
        chip.addView(chev);
        spaceRow(chip, 6);
        if (iconRes != 0) {
            chip.addView(glyph(iconRes, iconTint), dp(18), dp(18));
            spaceRow(chip, 6);
        }
        chip.addView(text(textLabel, 14, INK, true));
        LiquidGlass.attachPressSwell(chip, true, action);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-2, -2);
        lp.bottomMargin = dp(10);
        parent.addView(chip, lp);
    }

    void spaceRow(LinearLayout row, int widthDp) {
        row.addView(new Space(this), dp(widthDp), 1);
    }

    EditText searchField(LinearLayout parent, String hint, String initial, java.util.function.Consumer<String> onChanged) {
        LinearLayout box = rowLayout();
        box.setBackground(LiquidGlass.surfaceDrawable(this, mode, WHITE, LINE, 22, isDark() ? 0.72f : 0.84f, false));
        box.setClipToOutline(true);
        LiquidGlass.applyLensOptics(box, 22f);
        box.setElevation(dp(3));
        box.setMinimumHeight(dp(48));
        box.setPadding(dp(14), 0, dp(6), 0);
        box.addView(glyph(R.drawable.ic_search, MUTED), dp(18), dp(18));

        EditText input = new EditText(this);
        input.setSingleLine(true);
        input.setInputType(InputType.TYPE_CLASS_TEXT);
        input.setHint(hint);
        input.setText(initial);
        input.setSelection(initial.length());
        input.setTextSize(15);
        input.setTypeface(font);
        input.setTextColor(INK);
        input.setHintTextColor(MUTED);
        input.setBackground(null);
        input.setMinimumHeight(dp(48));
        input.setPadding(dp(10), 0, dp(6), 0);
        box.addView(input, new LinearLayout.LayoutParams(0, -2, 1));
        input.setOnFocusChangeListener((v, hasFocus) -> box.setBackground(hasFocus
                ? LiquidGlass.tintedGlassDrawable(this, ColorUtils.setAlphaComponent(WHITE, isDark() ? 140 : 108), BLUE, 22)
                : LiquidGlass.surfaceDrawable(this, mode, WHITE, LINE, 22, isDark() ? 0.72f : 0.78f, false)));

        ImageView clear = glyph(R.drawable.ic_close, MUTED);
        clear.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_YES);
        clear.setContentDescription("Clear search");
        clear.setPadding(dp(12), dp(12), dp(12), dp(12));
        clear.setVisibility(initial.isEmpty() ? View.GONE : View.VISIBLE);
        interactive(clear, () -> input.setText(""));
        box.addView(clear, dp(42), dp(42));

        input.addTextChangedListener(new TextWatcher() {
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {}
            public void afterTextChanged(Editable s) {}
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                clear.setVisibility(s.length() == 0 ? View.GONE : View.VISIBLE);
                onChanged.accept(s.toString());
            }
        });

        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
        lp.topMargin = dp(10);
        parent.addView(box, lp);
        return input;
    }

    void segmentedTabs(LinearLayout parent, String[] labels, int activeIndex, java.util.function.IntConsumer onSelect) {
        LiquidGlass.glassTabs(this, parent, labels, activeIndex, onSelect);
    }

    void tile(LinearLayout row, int i, String title, String count, Runnable action) {
        LinearLayout card = column();
        card.setPadding(dp(16), dp(14), dp(14), dp(13));
        int ink = subjectInk(i), tint = subjectTint(i);
        card.setBackground(new TileSurface(getResources().getDisplayMetrics().density, WHITE, tint, ink));
        LinearLayout top = new LinearLayout(this);
        ImageView art = glyph(SUBJECT_ICONS[i], ink);
        art.setPadding(dp(7), dp(7), dp(7), dp(7));
        art.setBackground(LiquidGlass.tintedGlassDrawable(this, ColorUtils.setAlphaComponent(ink, isDark() ? 0x36 : 0x22), ink, 10));
        top.addView(art, dp(44), dp(44));
        top.addView(new Space(this), new LinearLayout.LayoutParams(0, 1, 1));
        top.addView(glyph(R.drawable.ic_external, MUTED), dp(16), dp(16));
        card.addView(top);
        card.addView(new Space(this), new LinearLayout.LayoutParams(1, dp(12), 1));
        card.addView(text(title, 18, INK, true));
        if (!count.isEmpty()) card.addView(text(count, 12, MUTED, false));
        card.setMinimumHeight(dp(count.isEmpty() ? 116 : 132));
        interactive(card, action);
        row.addView(card, new LinearLayout.LayoutParams(0, -1, 1));
    }

    void listRow(LinearLayout parent, String title, String detail, int icon, String number, Runnable action) {
        listRow(parent, title, detail, icon, INK, number, false, false, action);
    }

    void listRow(LinearLayout parent, String title, String detail, int icon, int iconTint, String number, boolean hasSlides, boolean isCell, Runnable action) {
        divider(parent);
        LinearLayout row = new LinearLayout(this);
        row.setGravity(Gravity.CENTER_VERTICAL);
        row.setMinimumHeight(dp(60));
        row.setPadding(dp(8), dp(10), dp(8), dp(10));
        if (icon != 0) row.addView(glyph(icon, iconTint), dp(22), dp(22));
        if (!number.isEmpty()) {
            TextView num = mono(number, 14, MUTED, true);
            row.addView(num);
        }
        LinearLayout words = column();
        words.setPadding(dp(icon == 0 && number.isEmpty() ? 0 : 12), 0, dp(8), 0);
        words.addView(text(title, 16, INK, true));
        if (!detail.isEmpty()) {
            TextView sub = text(detail, 13, MUTED, false);
            words.addView(sub);
        }
        row.addView(words, new LinearLayout.LayoutParams(0, -2, 1));
        if (hasSlides) {
            ImageView sl = glyph(R.drawable.ic_slides, MUTED);
            sl.setContentDescription("Slides available");
            row.addView(sl, dp(17), dp(17));
            spaceRow(row, 8);
        }
        if (isCell) {
            ImageView cell = glyph(R.drawable.ic_cell, INKS[mode][2]);
            row.addView(cell, dp(18), dp(18));
            spaceRow(row, 8);
        }
        row.addView(glyph(number.isEmpty() ? R.drawable.ic_go : R.drawable.ic_chevron, MUTED), dp(17), dp(17));
        interactive(row, action);
        parent.addView(row);
    }

    void inlineDetailRow(LinearLayout parent, String title, String detail, Runnable action) {
        divider(parent);
        LinearLayout row = new LinearLayout(this);
        row.setGravity(Gravity.CENTER_VERTICAL);
        row.setMinimumHeight(dp(56));
        row.setPadding(dp(4), dp(12), dp(4), dp(12));
        row.addView(text(title, 16, INK, true));
        spaceRow(row, 14);
        row.addView(text(detail, 14, MUTED, false), new LinearLayout.LayoutParams(0, -2, 1));
        row.addView(glyph(R.drawable.ic_go, MUTED), dp(17), dp(17));
        interactive(row, action);
        parent.addView(row);
    }
}
