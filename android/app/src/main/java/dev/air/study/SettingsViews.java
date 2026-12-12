package dev.air.study;

import android.content.Context;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.drawable.GradientDrawable;
import android.text.InputType;
import android.view.Gravity;
import android.view.View;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.HorizontalScrollView;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import androidx.core.graphics.ColorUtils;
import java.util.function.Consumer;
import java.util.function.IntConsumer;
import org.json.JSONObject;

final class SettingsViews {
    static final int[] TARGET_YEARS = {2026, 2027, 2028, 2029};
    private static final String[] THEME_LABELS = {"Light", "Graphite", "OLED"};
    private static final String[] GLASS_LABELS = {"Crystal", "Frosted", "Solid"};
    private static final String[] SIZE_LABELS = {"Small", "Default", "Large", "XL"};
    private static final String[] FONT_LABELS = {"Quicksand", "System", "Serif"};

    private SettingsViews() {}

    static void renderSettings(
            MainActivity app,
            JSONObject profile,
            Runnable onOpenProfile,
            IntConsumer onSaveYear,
            Consumer<Boolean> onDefaultRecallChanged) {

        LinearLayout appearCard = app.card(app.body, 16, 20);
        LinearLayout appearHead = app.rowLayout();
        appearHead.setGravity(Gravity.CENTER_VERTICAL);
        appearHead.addView(app.text("Appearance", 16, app.INK, true),
                new LinearLayout.LayoutParams(0, -2, 1));
        appearHead.addView(new LiquidGlass.BadgeView(
                app,
                PortalViews.ACCENT_NAMES[app.accentIdx],
                app.BLUE,
                app.ACCENT_SOFT,
                app.BLUE));
        appearCard.addView(appearHead);
        app.space(appearCard, 12);

        appearCard.addView(app.text("Theme mode", 13, app.MUTED, true));
        app.space(appearCard, 6);
        app.segmentedTabs(appearCard, THEME_LABELS, app.mode, idx ->
                updateAppearance(app, ed -> ed.putInt("mode", idx), true));
        app.space(appearCard, 14);

        appearCard.addView(app.text("Accent color", 13, app.MUTED, true));
        app.space(appearCard, 2);
        appearCard.addView(app.text("Tint buttons, tabs, highlights and active glass rings.", 12, app.MUTED, false));
        app.space(appearCard, 8);

        HorizontalScrollView swatchScroll = new HorizontalScrollView(app);
        swatchScroll.setHorizontalScrollBarEnabled(false);
        LinearLayout swatchRow = app.rowLayout();
        swatchRow.setGravity(Gravity.CENTER_VERTICAL);
        for (int i = 0; i < PortalViews.ACCENT_SEEDS.length; i++) {
            final int idx = i;
            boolean selected = i == app.accentIdx;
            int swatchCol = PortalViews.readableKey(PortalViews.ACCENT_SEEDS[i], app.isDark());

            LinearLayout tile = app.column();
            tile.setGravity(Gravity.CENTER_HORIZONTAL);
            tile.setMinimumWidth(app.dp(58));
            tile.setPadding(app.dp(8), app.dp(8), app.dp(8), app.dp(8));
            tile.setContentDescription("Accent " + PortalViews.ACCENT_NAMES[i]);
            if (selected) {
                tile.setBackground(app.strokeBg(app.ACCENT_SOFT, app.BLUE, 14));
            } else {
                tile.setBackground(LiquidGlass.surfaceDrawable(
                        app, app.mode, app.WHITE, app.LINE, 14, app.isDark() ? 0.38f : 0.45f, false));
            }

            FrameLayout orb = new FrameLayout(app);
            GradientDrawable orbBg = new GradientDrawable();
            orbBg.setShape(GradientDrawable.OVAL);
            orbBg.setColor(swatchCol);
            orbBg.setStroke(app.dp(selected ? 2 : 1),
                    selected ? app.INK : ColorUtils.setAlphaComponent(app.INK, 48));
            orb.setBackground(orbBg);
            if (selected) {
                int checkInk = ColorUtils.calculateLuminance(swatchCol) > 0.62 ? 0xFF101318 : 0xFFFFFFFF;
                ImageView ck = app.glyph(R.drawable.ic_check, checkInk);
                orb.addView(ck, new FrameLayout.LayoutParams(app.dp(18), app.dp(18), Gravity.CENTER));
            }
            tile.addView(orb, new LinearLayout.LayoutParams(app.dp(36), app.dp(36)));
            app.space(tile, 5);
            TextView lbl = app.text(PortalViews.ACCENT_NAMES[i], 11, selected ? app.BLUE : app.INK, selected);
            lbl.setSingleLine(true);
            tile.addView(lbl);

            LiquidGlass.attachPressSwell(tile, true, () -> {
                if (app.accentIdx != idx) {
                    updateAppearance(app, ed -> ed.putInt("accent_idx", idx), true);
                }
            });
            swatchRow.addView(tile);
            if (i + 1 < PortalViews.ACCENT_SEEDS.length) app.spaceRow(swatchRow, 8);
        }
        swatchScroll.addView(swatchRow, -2, -2);
        appearCard.addView(swatchScroll, new LinearLayout.LayoutParams(-1, -2));
        app.space(appearCard, 14);

        appearCard.addView(app.text("Glass look", 13, app.MUTED, true));
        app.space(appearCard, 6);
        app.segmentedTabs(appearCard, GLASS_LABELS, app.glassStyle, idx ->
                updateAppearance(app, ed -> ed.putInt("glass_style", idx), true));
        app.space(appearCard, 14);

        appearCard.addView(app.text("Reading text size", 13, app.MUTED, true));
        app.space(appearCard, 4);
        TextView preview = app.text("Preview: Biological Classification & NCERT notes", 13, app.INK, false);
        appearCard.addView(preview);
        app.space(appearCard, 6);
        app.segmentedTabs(appearCard, SIZE_LABELS, app.textScaleIdx, idx ->
                updateAppearance(app, ed -> ed.putInt("text_scale_idx", idx), true));
        app.space(appearCard, 14);

        appearCard.addView(app.text("Font family", 13, app.MUTED, true));
        app.space(appearCard, 6);
        app.segmentedTabs(appearCard, FONT_LABELS, app.fontChoice, idx ->
                updateAppearance(app, ed -> ed.putInt("font_family", idx), true));
        app.space(appearCard, 14);

        GlassControls.switchRow(
                app,
                appearCard,
                "Reduce animations",
                "Minimize spring motion, shimmer sweeps and transitions",
                app.reduceAnim,
                checked -> {
                    app.reduceAnim = checked;
                    updateAppearance(app, ed -> ed.putBoolean("reduce_anim", checked), false);
                });

        GlassControls.switchRow(
                app,
                appearCard,
                "Haptic feedback",
                "Subtle tactile response on glass controls and refresh",
                app.hapticsOn,
                checked -> {
                    app.hapticsOn = checked;
                    updateAppearance(app, ed -> ed.putBoolean("haptics", checked), false);
                });

        LinearLayout studyCard = app.card(app.body, 16, 20);
        int currentYear = clampTargetYear(profile == null ? 2026 : profile.optInt("target_year", 2026));
        LinearLayout studyHead = app.rowLayout();
        studyHead.setGravity(Gravity.CENTER_VERTICAL);
        studyHead.addView(app.text("Study & exam defaults", 16, app.INK, true),
                new LinearLayout.LayoutParams(0, -2, 1));
        studyHead.addView(new LiquidGlass.BadgeView(
                app, "NEET " + currentYear, app.BLUE, app.ACCENT_SOFT, app.BLUE));
        studyCard.addView(studyHead);
        app.space(studyCard, 10);

        studyCard.addView(app.text("Target exam year", 13, app.MUTED, true));
        app.space(studyCard, 4);
        studyCard.addView(app.text(
                profile != null
                        ? "Synced to your AIR profile across study and exam views."
                        : "Sign in to save your target NEET year across devices.",
                12, app.MUTED, false));
        app.space(studyCard, 8);
        renderTargetYearPills(app, studyCard, currentYear, yr -> {
            if (yr != currentYear) onSaveYear.accept(yr);
        });
        app.space(studyCard, 14);

        SharedPreferences studyPrefs = app.getSharedPreferences("study_prefs", Context.MODE_PRIVATE);
        boolean defaultRecall = studyPrefs.getBoolean("default_recall", false);
        boolean defaultInstant = studyPrefs.getBoolean("default_instant", true);

        GlassControls.switchRow(
                app,
                studyCard,
                "Default active recall",
                "Hide key terms by default when opening chapter notes",
                defaultRecall,
                checked -> {
                    studyPrefs.edit().putBoolean("default_recall", checked).apply();
                    onDefaultRecallChanged.accept(checked);
                });

        GlassControls.switchRow(
                app,
                studyCard,
                "Default instant explanations",
                "Show answer rationale right after picking a practice option",
                defaultInstant,
                checked -> studyPrefs.edit().putBoolean("default_instant", checked).apply());

        LinearLayout updateCard = app.card(app.body, 16, 20);
        AppUpdates.ReleaseInfo cachedUpdate = AppUpdates.readCachedUpdate(app);
        LinearLayout updateHead = app.rowLayout();
        updateHead.setGravity(Gravity.CENTER_VERTICAL);
        updateHead.addView(app.text("App version & updates", 16, app.INK, true),
                new LinearLayout.LayoutParams(0, -2, 1));
        updateHead.addView(new LiquidGlass.BadgeView(
                app,
                cachedUpdate != null ? ("v" + cachedUpdate.versionName + " ready") : "Up to date",
                cachedUpdate != null ? app.BLUE : app.POS,
                cachedUpdate != null ? app.ACCENT_SOFT : ColorUtils.setAlphaComponent(app.POS, 32),
                cachedUpdate != null ? app.BLUE : app.POS));
        updateCard.addView(updateHead);
        app.space(updateCard, 6);
        updateCard.addView(app.mono(
                "Installed: v" + BuildConfig.VERSION_NAME + " · Build " + BuildConfig.VERSION_CODE,
                12, app.INK, true));
        app.space(updateCard, 4);
        updateCard.addView(app.text(
                cachedUpdate != null
                        ? "Update v" + cachedUpdate.versionName + " is ready — tap to review what's new."
                        : "Checks automatically every 12 hours when online and alerts you when a new build is hosted.",
                12, app.MUTED, false));
        app.space(updateCard, 10);
        if (cachedUpdate != null) {
            LinearLayout uRow = app.rowLayout();
            uRow.addView(
                    LiquidGlass.glassButton(app, null, "Update to v" + cachedUpdate.versionName, R.drawable.ic_download, true, true,
                            () -> AppUpdates.showUpdateDialog(app, cachedUpdate, true)),
                    new LinearLayout.LayoutParams(0, -2, 1));
            app.spaceRow(uRow, 8);
            uRow.addView(
                    LiquidGlass.glassButton(app, null, "Re-check", R.drawable.ic_rotate_ccw, false, true,
                            () -> AppUpdates.checkManually(app)),
                    new LinearLayout.LayoutParams(0, -2, 1));
            updateCard.addView(uRow, new LinearLayout.LayoutParams(-1, -2));
        } else {
            LiquidGlass.glassButton(app, updateCard, "Check for updates", R.drawable.ic_rotate_ccw, false, true,
                    () -> AppUpdates.checkManually(app));
        }

        LinearLayout profileCard = app.card(app.body, 16, 20);
        profileCard.addView(app.text("Account & progress", 16, app.INK, true));
        app.space(profileCard, 6);
        if (profile != null) {
            renderAccountIdentityHeader(app, profileCard, profile, app::signOut);
            app.space(profileCard, 8);
        } else {
            profileCard.addView(app.text("Review your streak calendar, subject completion and saved attempt history.", 12, app.MUTED, false));
            app.space(profileCard, 6);
        }
        LiquidGlass.glassButton(app, profileCard, "Full profile & stats", R.drawable.ic_profile, false, true, onOpenProfile);
    }

    static int clampTargetYear(int rawYear) {
        for (int yr : TARGET_YEARS) if (yr == rawYear) return rawYear;
        return TARGET_YEARS[0];
    }

    static void renderTargetYearPills(MainActivity app, LinearLayout parent, int currentYear, IntConsumer onSelectYear) {
        LinearLayout row = app.rowLayout();
        boolean saving = app.profileSaving;
        for (int i = 0; i < TARGET_YEARS.length; i++) {
            final int yr = TARGET_YEARS[i];
            boolean selected = yr == currentYear;
            TextView pill = app.mono(String.valueOf(yr), 13, selected ? app.CTA_FG : app.INK, true);
            pill.setGravity(Gravity.CENTER);
            pill.setMinHeight(app.dp(42));
            pill.setPadding(app.dp(8), app.dp(8), app.dp(8), app.dp(8));
            pill.setBackground(selected
                    ? LiquidGlass.tintedGlassDrawable(app, app.CTA_BG, Color.WHITE, 14)
                    : LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 14, 0.72f, false));
            if (saving) pill.setAlpha(0.55f);
            pill.setEnabled(!saving);
            LiquidGlass.attachPressSwell(pill, true, () -> {
                if (!app.profileSaving && yr != currentYear) onSelectYear.accept(yr);
            });
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, -2, 1);
            if (i > 0) lp.leftMargin = app.dp(8);
            row.addView(pill, lp);
        }
        parent.addView(row, new LinearLayout.LayoutParams(-1, -2));
    }

    private static final String[] TRACK_KEYS = {"class_11", "class_12", "dropper"};
    private static final String[] TRACK_LABELS = {"Class 11", "Class 12", "Dropper"};
    private static final int[] DAILY_GOALS = {20, 45, 90, 180};

    static void renderAccountIdentityHeader(
            MainActivity app,
            LinearLayout box,
            JSONObject profile,
            Runnable onSignOut) {
        String rawName = profile.isNull("full_name") ? "" : profile.optString("full_name", "").trim();
        String fullName = rawName.isEmpty() ? "AIR Aspirant" : rawName;
        String bio = profile.isNull("bio") ? "" : profile.optString("bio", "").trim();
        String customAvatar = profile.isNull("avatar_url") ? "" : profile.optString("avatar_url", "").trim();
        String googleAvatar = app.api == null ? "" : app.api.googleAvatarUrl();
        String activeAvatar = app.resolvedAvatarUrl();
        String role = MainActivity.name(profile.optString("role", "student"));
        String email = app.api.currentUserEmail();
        String phone = app.api.currentUserPhone();
        String contact = !email.isEmpty() ? email : !phone.isEmpty() ? phone : "AIR";
        String tierSuffix = !"free".equalsIgnoreCase(app.userTier) ? " · " + app.userTier.toUpperCase(java.util.Locale.ROOT) : "";
        String subLine = role + " · " + contact + tierSuffix;

        LinearLayout idRow = app.rowLayout();
        idRow.setGravity(Gravity.CENTER_VERTICAL);
        FrameLayout avatarView = AvatarHelper.makeAvatarView(
                app, activeAvatar, app.profileInitial(), 54, "Upload profile picture", app::pickProfileAvatar);
        idRow.addView(avatarView, new LinearLayout.LayoutParams(app.dp(54), app.dp(54)));
        app.spaceRow(idRow, 12);

        LinearLayout nameCol = app.column();
        nameCol.addView(app.text(fullName, 16, app.INK, true));
        nameCol.addView(app.text(subLine, 12, app.MUTED, false));
        String avatarStatus = !customAvatar.isEmpty()
                ? "Using uploaded photo"
                : !googleAvatar.isEmpty() ? "Defaulting to Google photo" : "Initial badge active";
        nameCol.addView(app.text(avatarStatus, 11, app.BLUE, true));
        idRow.addView(nameCol, new LinearLayout.LayoutParams(0, -2, 1));

        TextView editBtn = app.text("Edit", 12, app.BLUE, true);
        editBtn.setPadding(app.dp(12), app.dp(7), app.dp(12), app.dp(7));
        editBtn.setBackground(app.strokeBg(app.ACCENT_SOFT, app.BLUE, 16));
        editBtn.setContentDescription("Edit profile details");
        LiquidGlass.attachPressSwell(editBtn, true, () -> openEditProfileDialog(app, rawName, bio));
        idRow.addView(editBtn);
        box.addView(idRow);

        if (!bio.isEmpty()) {
            app.space(box, 6);
            box.addView(app.text("“" + bio + "”", 12, app.MUTED, false));
        }

        app.space(box, 10);
        LinearLayout photoRow = app.rowLayout();
        TextView uploadBtn = app.text(!customAvatar.isEmpty() ? "Change photo" : "Upload photo", 12, app.CTA_FG, true);
        uploadBtn.setGravity(Gravity.CENTER);
        uploadBtn.setPadding(app.dp(10), app.dp(8), app.dp(10), app.dp(8));
        uploadBtn.setBackground(LiquidGlass.tintedGlassDrawable(app, app.CTA_BG, Color.WHITE, 16));
        LiquidGlass.attachPressSwell(uploadBtn, true, app::pickProfileAvatar);
        photoRow.addView(uploadBtn, new LinearLayout.LayoutParams(0, -2, 1));

        app.spaceRow(photoRow, 8);
        TextView camBtn = app.text("Camera", 12, app.INK, true);
        camBtn.setGravity(Gravity.CENTER);
        camBtn.setPadding(app.dp(10), app.dp(8), app.dp(10), app.dp(8));
        camBtn.setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 16, 0.65f, false));
        LiquidGlass.attachPressSwell(camBtn, true, app::captureProfileAvatar);
        photoRow.addView(camBtn, new LinearLayout.LayoutParams(0, -2, 1));

        if (!customAvatar.isEmpty()) {
            app.spaceRow(photoRow, 8);
            TextView rmBtn = app.text(!googleAvatar.isEmpty() ? "Use Google" : "Remove", 12, app.NEG, true);
            rmBtn.setGravity(Gravity.CENTER);
            rmBtn.setPadding(app.dp(10), app.dp(8), app.dp(10), app.dp(8));
            rmBtn.setBackground(LiquidGlass.tintedGlassDrawable(app, app.NEG_SOFT, app.NEG, 16));
            LiquidGlass.attachPressSwell(rmBtn, true, app::removeProfileAvatar);
            photoRow.addView(rmBtn, new LinearLayout.LayoutParams(0, -2, 1));
        }
        box.addView(photoRow, new LinearLayout.LayoutParams(-1, -2));

        app.space(box, 10);
        LinearLayout acctActions = app.rowLayout();

        TextView switchBtn = app.text("Switch account", 12, app.INK, true);
        switchBtn.setGravity(Gravity.CENTER);
        switchBtn.setPadding(app.dp(12), app.dp(9), app.dp(12), app.dp(9));
        switchBtn.setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 16, 0.60f, false));
        LiquidGlass.attachPressSwell(switchBtn, true, app::openSwitchConfirmDialog);
        acctActions.addView(switchBtn, new LinearLayout.LayoutParams(0, -2, 1));

        app.spaceRow(acctActions, 8);

        TextView signOutBtn = app.text("Sign out", 12, app.INK, true);
        signOutBtn.setGravity(Gravity.CENTER);
        signOutBtn.setPadding(app.dp(12), app.dp(9), app.dp(12), app.dp(9));
        signOutBtn.setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 16, 0.60f, false));
        LiquidGlass.attachPressSwell(signOutBtn, true, () -> {
            final android.app.Dialog[] ref = new android.app.Dialog[1];
            ref[0] = GlassControls.showDialog(app, "Sign out of AIR?", "Your progress stays synced with your study desk.", dBody -> {
                GlassControls.SlideToConfirm slide = new GlassControls.SlideToConfirm(
                        app, "Slide to sign out", "Signing out…", "Signed out", () -> {
                    if (ref[0] != null) ref[0].dismiss();
                    onSignOut.run();
                });
                dBody.addView(slide, new LinearLayout.LayoutParams(-1, -2));
                app.space(dBody, 8);
                LiquidGlass.glassButton(app, dBody, "Cancel", 0, false, true, () -> {
                    if (ref[0] != null) ref[0].dismiss();
                });
            });
        });
        acctActions.addView(signOutBtn, new LinearLayout.LayoutParams(0, -2, 1));
        box.addView(acctActions, new LinearLayout.LayoutParams(-1, -2));

        app.space(box, 8);
        app.listRow(box, "Set / change password", "Update sign-in password directly", R.drawable.ic_manage_accounts, app.BLUE, "", false, false,
                app::openSetPasswordDialog);
        if (!email.isEmpty()) {
            app.listRow(box, "Send password reset email", email, R.drawable.ic_manage_accounts, app.BLUE, "", false, false,
                    app::sendAccountPasswordReset);
        }
        app.listRow(box, "Sign out all devices", "Revoke active AIR sessions everywhere", R.drawable.ic_alert, app.NEG, "", false, false,
                app::signOutAllDevices);
    }

    static void renderProfileAccountSection(
            MainActivity app,
            LinearLayout box,
            JSONObject profile,
            IntConsumer onSaveYear,
            Runnable onOpenSettings,
            Runnable onSignOut) {
        renderAccountIdentityHeader(app, box, profile, onSignOut);
        app.space(box, 12);
        app.divider(box);
        app.space(box, 12);

        int currentYear = clampTargetYear(profile.optInt("target_year", 2026));
        LinearLayout yrHeader = app.rowLayout();
        yrHeader.setGravity(Gravity.CENTER_VERTICAL);
        yrHeader.addView(app.text("Target exam year", 13, app.MUTED, true), new LinearLayout.LayoutParams(0, -2, 1));
        yrHeader.addView(new LiquidGlass.BadgeView(app, "NEET " + currentYear, app.BLUE, app.ACCENT_SOFT, app.BLUE));
        box.addView(yrHeader);
        app.space(box, 8);
        renderTargetYearPills(app, box, currentYear, onSaveYear);

        app.space(box, 12);
        box.addView(app.text("Preparation track", 13, app.MUTED, true));
        app.space(box, 6);
        String curTrack = profile.optString("prep_track", "");
        LinearLayout trackRow = app.rowLayout();
        for (int i = 0; i < TRACK_KEYS.length; i++) {
            final String key = TRACK_KEYS[i];
            boolean sel = key.equals(curTrack);
            TextView pill = app.text(TRACK_LABELS[i], 12, sel ? app.CTA_FG : app.INK, true);
            pill.setGravity(Gravity.CENTER);
            pill.setMinHeight(app.dp(38));
            pill.setPadding(app.dp(6), app.dp(6), app.dp(6), app.dp(6));
            pill.setBackground(sel
                    ? LiquidGlass.tintedGlassDrawable(app, app.CTA_BG, Color.WHITE, 14)
                    : LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 14, 0.72f, false));
            LiquidGlass.attachPressSwell(pill, true, () -> app.savePrepTrack(key));
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, -2, 1);
            if (i > 0) lp.leftMargin = app.dp(8);
            trackRow.addView(pill, lp);
        }
        box.addView(trackRow, new LinearLayout.LayoutParams(-1, -2));

        app.space(box, 12);
        box.addView(app.text("Daily question goal", 13, app.MUTED, true));
        app.space(box, 6);
        int curGoal = Math.max(5, profile.optInt("daily_goal", 45));
        LinearLayout goalRow = app.rowLayout();
        for (int i = 0; i < DAILY_GOALS.length; i++) {
            final int g = DAILY_GOALS[i];
            boolean sel = g == curGoal;
            TextView pill = app.mono(g + " Q", 12, sel ? app.CTA_FG : app.INK, true);
            pill.setGravity(Gravity.CENTER);
            pill.setMinHeight(app.dp(38));
            pill.setPadding(app.dp(6), app.dp(6), app.dp(6), app.dp(6));
            pill.setBackground(sel
                    ? LiquidGlass.tintedGlassDrawable(app, app.CTA_BG, Color.WHITE, 14)
                    : LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 14, 0.72f, false));
            LiquidGlass.attachPressSwell(pill, true, () -> app.saveDailyGoal(g));
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, -2, 1);
            if (i > 0) lp.leftMargin = app.dp(8);
            goalRow.addView(pill, lp);
        }
        box.addView(goalRow, new LinearLayout.LayoutParams(-1, -2));

        app.space(box, 12);
        if (app.isAdmin()) {
            app.listRow(box, "Admin Console", "Manage users, plans, syllabus & access controls",
                    R.drawable.ic_shield, app.BLUE, "", false, true, app::admin);
            app.space(box, 6);
        }
        app.listRow(box, "All Settings", "Theme, accent, glass, typography & defaults",
                R.drawable.ic_settings, app.BLUE, "", false, true, onOpenSettings);
    }

    static void openEditNameDialog(MainActivity app, String currentName) {
        String curBio = app.profile == null ? "" : app.profile.optString("bio", "");
        openEditProfileDialog(app, currentName, curBio);
    }

    static void openEditProfileDialog(MainActivity app, String currentName, String currentBio) {
        final android.app.Dialog[] ref = new android.app.Dialog[1];
        final EditText[] nameIn = new EditText[1];
        final EditText[] bioIn = new EditText[1];
        final TextView[] errTv = new TextView[1];
        final LinearLayout[] saveBtn = new LinearLayout[1];

        ref[0] = GlassControls.showDialog(app, "Edit profile details", "Updates your display name & study mantra across AIR.", box -> {
            box.addView(app.text("Display name", 12, app.MUTED, true));
            nameIn[0] = GlassControls.glassInput(app, box, "Enter your name",
                    InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_PERSON_NAME);
            nameIn[0].setText(currentName);
            nameIn[0].setSelection(currentName.length());

            app.space(box, 10);
            box.addView(app.text("Study bio / mantra (optional)", 12, app.MUTED, true));
            bioIn[0] = GlassControls.glassInput(app, box, "e.g. AIIMS Delhi 2027 · Stay consistent",
                    InputType.TYPE_CLASS_TEXT);
            bioIn[0].setText(currentBio);

            errTv[0] = app.text("", 12, app.NEG, true);
            errTv[0].setVisibility(View.GONE);
            box.addView(errTv[0]);
        }, footer -> {
            saveBtn[0] = LiquidGlass.glassButton(app, footer, "Save details", 0, true, true, () -> {
                if (app.profileSaving) return;
                String trimmed = nameIn[0].getText().toString().trim();
                String bioVal = bioIn[0].getText().toString().trim();
                if (trimmed.isEmpty()) {
                    errTv[0].setText("Enter your display name.");
                    errTv[0].setVisibility(View.VISIBLE);
                    return;
                }
                errTv[0].setVisibility(View.GONE);
                if (saveBtn[0] != null) saveBtn[0].setAlpha(0.55f);
                app.saveProfileNameAndBio(trimmed, bioVal, () -> {
                    if (ref[0] != null && ref[0].isShowing()) ref[0].dismiss();
                }, msg -> {
                    if (saveBtn[0] != null) saveBtn[0].setAlpha(1f);
                    errTv[0].setText(msg);
                    errTv[0].setVisibility(View.VISIBLE);
                });
            });
            LiquidGlass.glassButton(app, footer, "Cancel", 0, false, true, () -> {
                if (ref[0] != null) ref[0].dismiss();
            });
        });
    }

    private static void updateAppearance(MainActivity app, Consumer<SharedPreferences.Editor> mutate, boolean redraw) {
        SharedPreferences.Editor ed = app.getSharedPreferences("appearance", Context.MODE_PRIVATE).edit();
        mutate.accept(ed);
        ed.apply();
        if (redraw) {
            int sy = app.scroll != null ? app.scroll.getScrollY() : 0;
            app.redrawScreen();
            if (app.scroll != null && sy > 0) {
                app.scroll.post(() -> {
                    if (app.scroll != null) app.scroll.scrollTo(0, sy);
                });
            }
        }
    }
}
