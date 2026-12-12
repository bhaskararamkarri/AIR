package dev.air.study;

import android.app.Dialog;
import android.graphics.Color;
import android.text.Editable;
import android.text.InputType;
import android.text.TextWatcher;
import android.view.Gravity;
import android.view.View;
import android.widget.EditText;
import android.widget.HorizontalScrollView;
import android.widget.LinearLayout;
import android.widget.TextView;
import androidx.core.graphics.ColorUtils;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import org.json.JSONArray;
import org.json.JSONObject;

final class AdminViews {
    private static final String[] TABS = {"Overview", "Users", "Plans", "Syllabus", "Q-Bank", "Access"};
    private static final String[] TIERS = {"free", "plus", "pro"};
    private static final String[] DIFFS = {"easy", "medium", "hard"};
    private static final String[][] GATES = {
        {"slides", "Chapter PDF Slides"},
        {"mindmaps", "Interactive Mindmaps"},
        {"full_pyq_mocks", "Full-Length PYQ Mocks"},
        {"unlimited_practice", "Unlimited Chapter Practice"}
    };

    private AdminViews() {}

    static void renderAdminConsole(MainActivity app) {
        if (!app.isAdmin()) {
            LinearLayout lock = app.card(app.body, 18, 20);
            lock.addView(app.text("Admin access required", 17, app.INK, true));
            app.space(lock, 4);
            lock.addView(app.text("Only accounts with profiles.role = 'admin' can open this console.", 13, app.MUTED, false));
            app.space(lock, 10);
            LiquidGlass.glassButton(app, lock, "Back to Home", 0, true, true, app::home);
            return;
        }

        if (app.titleRow != null) {
            app.titleRow.addView(new LiquidGlass.BadgeView(app, "ADMIN", app.CTA_FG, app.CTA_BG, app.CTA_BG));
        }

        // 6-tab horizontal scrollable Glass pill strip
        HorizontalScrollView tabScroll = new HorizontalScrollView(app);
        tabScroll.setHorizontalScrollBarEnabled(false);
        LinearLayout tabRow = app.rowLayout();
        tabRow.setGravity(Gravity.CENTER_VERTICAL);
        for (int i = 0; i < TABS.length; i++) {
            final int idx = i;
            boolean active = app.adminTab == i;
            TextView pill = app.text(TABS[i], 13, active ? app.CTA_FG : app.INK, true);
            pill.setPadding(app.dp(14), app.dp(8), app.dp(14), app.dp(8));
            pill.setBackground(active
                    ? LiquidGlass.tintedGlassDrawable(app, app.CTA_BG, Color.WHITE, 18)
                    : LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 18, 0.72f, false));
            pill.setContentDescription("Admin tab " + TABS[i]);
            LiquidGlass.attachPressSwell(pill, true, () -> {
                if (app.adminTab != idx) {
                    app.adminTab = idx;
                    app.admin();
                }
            });
            tabRow.addView(pill);
            if (i + 1 < TABS.length) app.spaceRow(tabRow, 8);
        }
        tabScroll.addView(tabRow, -2, -2);
        app.body.addView(tabScroll, new LinearLayout.LayoutParams(-1, -2));
        app.space(app.body, 10);

        if (!app.adminLoaded) {
            app.loadAdminWorkspace();
            return;
        }

        switch (app.adminTab) {
            case 1: renderUsersTab(app); break;
            case 2: renderPlansTab(app); break;
            case 3: renderSyllabusTab(app); break;
            case 4: renderQBankTab(app); break;
            case 5: renderAccessTab(app); break;
            default: renderOverviewTab(app); break;
        }
    }

    private static void renderOverviewTab(MainActivity app) {
        int totalUsers = app.adminUsers.length();
        int adminCount = 0, proCount = 0, plusCount = 0, suspendedCount = 0;
        JSONObject featuredUser = null;
        for (int i = 0; i < totalUsers; i++) {
            JSONObject u = app.adminUsers.optJSONObject(i);
            if (u == null) continue;
            if ("admin".equals(u.optString("role"))) adminCount++;
            if (u.optBoolean("is_suspended", false)) suspendedCount++;
            String tier = u.optString("tier", "free");
            if ("pro".equals(tier)) proCount++;
            else if ("plus".equals(tier)) plusCount++;
            if (featuredUser == null && !"admin".equals(u.optString("role"))) featuredUser = u;
        }
        if (featuredUser == null && totalUsers > 0) featuredUser = app.adminUsers.optJSONObject(0);

        int totalCh = app.adminChapters.length();
        int liveCh = 0;
        for (int i = 0; i < totalCh; i++) {
            JSONObject ch = app.adminChapters.optJSONObject(i);
            if (ch != null && ch.optBoolean("is_published", false)) liveCh++;
        }
        int draftCh = totalCh - liveCh;

        int openReports = 0;
        for (int i = 0; i < app.adminReports.length(); i++) {
            JSONObject r = app.adminReports.optJSONObject(i);
            if (r != null && "open".equals(r.optString("status"))) openReports++;
        }

        // 2x2 KPI Grid matching demo
        LinearLayout row1 = app.rowLayout();
        addKpiTile(app, row1, "Users", String.valueOf(totalUsers),
                (totalUsers - adminCount) + " students · " + adminCount + " admins", app.INK,
                () -> { app.adminTab = 1; app.admin(); });
        app.spaceRow(row1, 10);
        addKpiTile(app, row1, "Subscriptions", String.valueOf(proCount + plusCount),
                proCount + " Pro · " + plusCount + " Plus", app.BLUE,
                () -> { app.adminTab = 2; app.admin(); });
        app.body.addView(row1);
        app.space(app.body, 10);

        LinearLayout row2 = app.rowLayout();
        addKpiTile(app, row2, "Syllabus", totalCh + " ch",
                liveCh + " Live · " + draftCh + " Drafts", app.POS,
                () -> { app.adminTab = 3; app.admin(); });
        app.spaceRow(row2, 10);
        addKpiTile(app, row2, "Reports", String.valueOf(openReports),
                suspendedCount > 0 ? (suspendedCount + " paused · " + openReports + " open") : "Open question flags",
                openReports > 0 ? app.NEG : app.INK,
                () -> { app.adminTab = 5; app.admin(); });
        app.body.addView(row2);

        if (featuredUser != null) {
            final JSONObject fUser = featuredUser;
            LinearLayout qCard = app.card(app.body, 16, 20);
            qCard.addView(app.text("Quick Manage — Users & Plans", 15, app.INK, true));
            app.space(qCard, 10);
            renderUserSummaryHeader(app, qCard, fUser);
            app.space(qCard, 10);
            LinearLayout actRow = app.rowLayout();
            addActionChip(app, actRow, "Edit Plan", false, () -> openPlanDialog(app, fUser));
            app.spaceRow(actRow, 8);
            addActionChip(app, actRow, "Access Role", false, () -> openUserAccessDialog(app, fUser));
            app.spaceRow(actRow, 8);
            addActionChip(app, actRow, fUser.optBoolean("is_suspended", false) ? "Activate" : "Suspend",
                    false, () -> openUserAccessDialog(app, fUser));
            qCard.addView(actRow, new LinearLayout.LayoutParams(-1, -2));
        }

        LinearLayout sylCard = app.card(app.body, 16, 20);
        LinearLayout sHead = app.rowLayout();
        sHead.setGravity(Gravity.CENTER_VERTICAL);
        sHead.addView(app.text("Syllabus & Feature Gates", 15, app.INK, true), new LinearLayout.LayoutParams(0, -2, 1));
        addMiniPill(app, sHead, "Refresh", () -> { app.adminLoaded = false; app.admin(); });
        sylCard.addView(sHead);
        app.space(sylCard, 10);

        LinearLayout btnRow = app.rowLayout();
        btnRow.addView(
                LiquidGlass.glassButton(app, null, "+ Add Chapter", 0, true, true, () -> openChapterEditor(app, null)),
                new LinearLayout.LayoutParams(0, -2, 1));
        app.spaceRow(btnRow, 8);
        btnRow.addView(
                LiquidGlass.glassButton(app, null, "Manage Syllabus (" + draftCh + " draft)", 0, false, true, () -> {
                    app.adminTab = 3;
                    app.admin();
                }),
                new LinearLayout.LayoutParams(0, -2, 1));
        sylCard.addView(btnRow, new LinearLayout.LayoutParams(-1, -2));
        app.space(sylCard, 12);

        String slidesTier = app.requiredTierFor("slides");
        boolean gated = !"free".equals(slidesTier);
        GlassControls.switchRow(
                app,
                sylCard,
                "Slides require Plus/Pro",
                gated ? "Currently requires " + slidesTier.toUpperCase(Locale.ROOT) : "Currently Free for all students",
                gated,
                checked -> toggleGate(app, "slides", checked ? "plus" : "free"));
    }

    private static void renderUsersTab(MainActivity app) {
        LinearLayout filterCard = app.card(app.body, 14, 18);
        EditText search = GlassControls.glassSearch(app, filterCard, "Search users by name, email or phone");
        search.setText(app.adminUserQuery);

        final String[] roleFilter = {""};
        LinearLayout chips = app.rowLayout();
        String[] chipLabels = {"All", "Students", "Admins", "Paused"};
        String[] chipKeys = {"", "student", "admin", "paused"};
        TextView[] chipViews = new TextView[chipLabels.length];
        LinearLayout listHost = app.column();

        Runnable redrawList = () -> {
            listHost.removeAllViews();
            String q = app.adminUserQuery.trim().toLowerCase(Locale.ROOT);
            int shown = 0;
            for (int i = 0; i < app.adminUsers.length(); i++) {
                JSONObject u = app.adminUsers.optJSONObject(i);
                if (u == null) continue;
                String role = u.optString("role", "student");
                boolean susp = u.optBoolean("is_suspended", false);
                if ("student".equals(roleFilter[0]) && !"student".equals(role)) continue;
                if ("admin".equals(roleFilter[0]) && !"admin".equals(role)) continue;
                if ("paused".equals(roleFilter[0]) && !susp) continue;
                String hay = (u.optString("full_name") + " " + u.optString("email") + " "
                        + u.optString("phone") + " " + u.optString("id")).toLowerCase(Locale.ROOT);
                if (!q.isEmpty() && !hay.contains(q)) continue;

                shown++;
                LinearLayout uc = app.card(listHost, 14, 18);
                renderUserSummaryHeader(app, uc, u);
                app.space(uc, 6);
                String meta = "Attempts: " + u.optInt("attempt_count", 0)
                        + " · Avg accuracy: " + u.optInt("avg_accuracy", 0) + "%";
                uc.addView(app.text(meta, 12, app.MUTED, false));
                app.space(uc, 10);
                LinearLayout acts = app.rowLayout();
                addActionChip(app, acts, "Plan", false, () -> openPlanDialog(app, u));
                app.spaceRow(acts, 6);
                addActionChip(app, acts, "Access", false, () -> openUserAccessDialog(app, u));
                app.spaceRow(acts, 6);
                addActionChip(app, acts, "Attempts", false, () -> openUserAttemptsDialog(app, u));
                uc.addView(acts, new LinearLayout.LayoutParams(-1, -2));
            }
            if (shown == 0) app.label(listHost, "No users match this filter.");
        };

        for (int i = 0; i < chipLabels.length; i++) {
            final int idx = i;
            TextView tv = app.text(chipLabels[i], 12, i == 0 ? app.CTA_FG : app.INK, true);
            tv.setGravity(Gravity.CENTER);
            tv.setPadding(app.dp(10), app.dp(6), app.dp(10), app.dp(6));
            tv.setBackground(i == 0
                    ? LiquidGlass.tintedGlassDrawable(app, app.CTA_BG, Color.WHITE, 14)
                    : LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 14, 0.72f, false));
            chipViews[i] = tv;
            LiquidGlass.attachPressSwell(tv, true, () -> {
                roleFilter[0] = chipKeys[idx];
                for (int j = 0; j < chipViews.length; j++) {
                    boolean active = j == idx;
                    chipViews[j].setTextColor(active ? app.CTA_FG : app.INK);
                    chipViews[j].setBackground(active
                            ? LiquidGlass.tintedGlassDrawable(app, app.CTA_BG, Color.WHITE, 14)
                            : LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 14, 0.72f, false));
                }
                redrawList.run();
            });
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, -2, 1);
            if (i > 0) lp.leftMargin = app.dp(6);
            chips.addView(tv, lp);
        }
        filterCard.addView(chips, new LinearLayout.LayoutParams(-1, -2));

        search.addTextChangedListener(new TextWatcher() {
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {}
            public void afterTextChanged(Editable s) {}
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                app.adminUserQuery = s.toString();
                redrawList.run();
            }
        });
        app.body.addView(listHost);
        redrawList.run();
    }

    private static void renderPlansTab(MainActivity app) {
        int free = 0, plus = 0, pro = 0;
        for (int i = 0; i < app.adminUsers.length(); i++) {
            JSONObject u = app.adminUsers.optJSONObject(i);
            if (u == null) continue;
            String t = u.optString("tier", "free");
            if ("pro".equals(t)) pro++;
            else if ("plus".equals(t)) plus++;
            else free++;
        }
        LinearLayout sumCard = app.card(app.body, 16, 20);
        sumCard.addView(app.text("Subscription overview", 16, app.INK, true));
        app.space(sumCard, 6);
        sumCard.addView(app.mono("Free: " + free + " · Plus: " + plus + " · Pro: " + pro, 13, app.BLUE, true));
        app.space(sumCard, 4);
        sumCard.addView(app.text("Assign Free, Plus, or Pro tiers and expiry windows per user.", 12, app.MUTED, false));

        for (int i = 0; i < app.adminUsers.length(); i++) {
            JSONObject u = app.adminUsers.optJSONObject(i);
            if (u == null) continue;
            LinearLayout uc = app.card(app.body, 14, 18);
            renderUserSummaryHeader(app, uc, u);
            app.space(uc, 6);
            String exp = u.isNull("expires_at") ? "No expiry" : u.optString("expires_at").substring(0, Math.min(10, u.optString("expires_at").length()));
            uc.addView(app.text("Status: " + MainActivity.name(u.optString("subscription_status", "active"))
                    + " · Expires: " + exp, 12, app.MUTED, false));
            app.space(uc, 8);
            LiquidGlass.glassButton(app, uc, "Manage subscription", 0, false, true, () -> openPlanDialog(app, u));
        }
    }

    private static void renderSyllabusTab(MainActivity app) {
        LinearLayout headCard = app.card(app.body, 14, 18);
        EditText search = GlassControls.glassSearch(app, headCard, "Filter syllabus chapters");
        LinearLayout topActs = app.rowLayout();
        topActs.addView(
                LiquidGlass.glassButton(app, null, "+ Add Chapter", 0, true, true, () -> openChapterEditor(app, null)),
                new LinearLayout.LayoutParams(0, -2, 1));
        headCard.addView(topActs, new LinearLayout.LayoutParams(-1, -2));

        LinearLayout listHost = app.column();
        app.body.addView(listHost);
        final String[] qRef = {""};
        Runnable redrawList = () -> {
            listHost.removeAllViews();
            String q = qRef[0].trim().toLowerCase(Locale.ROOT);
            int shown = 0;
            for (int i = 0; i < app.adminChapters.length(); i++) {
                JSONObject ch = app.adminChapters.optJSONObject(i);
                if (ch == null) continue;
                String title = ch.optString("title");
                String sub = ch.optString("subject");
                if (!q.isEmpty() && !(title + " " + sub).toLowerCase(Locale.ROOT).contains(q)) continue;
                shown++;
                boolean pub = ch.optBoolean("is_published", false);
                LinearLayout cc = app.card(listHost, 14, 18);
                LinearLayout chTop = app.rowLayout();
                chTop.setGravity(Gravity.CENTER_VERTICAL);
                LinearLayout meta = app.column();
                meta.addView(app.mono(MainActivity.name(sub) + " · Class " + ch.optInt("class_level")
                        + " · Ch. " + ch.optInt("chapter_number"), 11, app.MUTED, true));
                meta.addView(app.text(title, 15, app.INK, true));
                chTop.addView(meta, new LinearLayout.LayoutParams(0, -2, 1));
                chTop.addView(new LiquidGlass.BadgeView(
                        app,
                        pub ? "LIVE" : "DRAFT",
                        pub ? app.POS : app.WARN,
                        ColorUtils.setAlphaComponent(pub ? app.POS : app.WARN, 32),
                        pub ? app.POS : app.WARN));
                cc.addView(chTop);
                app.space(cc, 6);
                String counts = "Notes: " + (ch.optBoolean("has_synopsis") ? "Ready" : "Missing")
                        + " · MCQs: " + ch.optInt("question_count")
                        + " · Mindmaps: " + ch.optInt("mindmap_count")
                        + " · Slides: " + (ch.optString("slides_filename", "").isEmpty() ? "None" : ch.optString("slides_filename"));
                cc.addView(app.text(counts, 11, app.MUTED, false));
                app.space(cc, 8);
                LinearLayout acts = app.rowLayout();
                addActionChip(app, acts, pub ? "Unpublish" : "Publish", !pub, () -> app.adminRunAction(
                        "Updating chapter…",
                        () -> app.api.adminSaveChapter(ch.optString("id"), sub, ch.optInt("class_level"),
                                ch.optInt("chapter_number"), title, !pub),
                        pub ? "Moved chapter to draft" : "Published chapter live"));
                app.spaceRow(acts, 6);
                addActionChip(app, acts, "Edit", false, () -> openChapterEditor(app, ch));
                app.spaceRow(acts, 6);
                addActionChip(app, acts, "Notes", false, () -> openSynopsisEditor(app, ch));
                cc.addView(acts, new LinearLayout.LayoutParams(-1, -2));
            }
            if (shown == 0) app.label(listHost, "No chapters found.");
        };

        search.addTextChangedListener(new TextWatcher() {
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {}
            public void afterTextChanged(Editable s) {}
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                qRef[0] = s.toString();
                redrawList.run();
            }
        });
        redrawList.run();
    }

    private static void renderQBankTab(MainActivity app) {
        if (app.adminChapters.length() == 0) {
            app.label(app.body, "Create a chapter in Syllabus first.");
            return;
        }
        int selIdx = 0;
        for (int i = 0; i < app.adminChapters.length(); i++) {
            JSONObject ch = app.adminChapters.optJSONObject(i);
            if (ch != null && ch.optString("id").equals(app.adminQBankChapterId)) {
                selIdx = i;
                break;
            }
        }
        final JSONObject selectedChapter = app.adminChapters.optJSONObject(selIdx);
        app.adminQBankChapterId = selectedChapter.optString("id");

        LinearLayout pickerCard = app.card(app.body, 14, 18);
        pickerCard.addView(app.text("Chapter Question Bank", 15, app.INK, true));
        app.space(pickerCard, 6);

        String[] chNames = new String[app.adminChapters.length()];
        for (int i = 0; i < chNames.length; i++) {
            JSONObject ch = app.adminChapters.optJSONObject(i);
            chNames[i] = MainActivity.name(ch.optString("subject")) + " · " + ch.optString("title")
                    + " (" + ch.optInt("question_count") + ")";
        }
        pickerCard.addView(new GlassControls.GlassSelect(app, "Select chapter", chNames, selIdx, idx -> {
            JSONObject ch = app.adminChapters.optJSONObject(idx);
            if (ch != null) {
                app.adminQBankChapterId = ch.optString("id");
                app.adminQBankLoadedId = "";
                app.admin();
            }
        }), new LinearLayout.LayoutParams(-1, -2));

        app.space(pickerCard, 10);
        LinearLayout actions = app.rowLayout();
        actions.addView(
                LiquidGlass.glassButton(app, null, "+ Add MCQ", 0, true, true,
                        () -> openQuestionEditor(app, selectedChapter, null)),
                new LinearLayout.LayoutParams(0, -2, 1));
        app.spaceRow(actions, 8);
        actions.addView(
                LiquidGlass.glassButton(app, null, "Bulk Import JSON", 0, false, true,
                        () -> openBulkImportDialog(app, selectedChapter)),
                new LinearLayout.LayoutParams(0, -2, 1));
        pickerCard.addView(actions, new LinearLayout.LayoutParams(-1, -2));

        if (!app.adminQBankChapterId.equals(app.adminQBankLoadedId)) {
            app.loadAdminQBank(app.adminQBankChapterId);
            return;
        }

        if (app.adminQuestions.length() == 0) {
            app.label(app.body, "No MCQs in this chapter yet. Tap + Add MCQ or Bulk Import JSON.");
            return;
        }
        for (int i = 0; i < app.adminQuestions.length(); i++) {
            JSONObject q = app.adminQuestions.optJSONObject(i);
            if (q == null) continue;
            LinearLayout qc = app.card(app.body, 14, 18);
            int yr = q.optInt("pyq_year", 0);
            String tag = "Q" + (i + 1) + (yr > 0 ? " · NEET " + yr : "")
                    + " · " + MainActivity.name(q.optString("difficulty", "medium"))
                    + " · Key: " + (char) ('A' + Math.max(0, Math.min(3, q.optInt("correct_index", 0))));
            qc.addView(app.mono(tag, 11, app.BLUE, true));
            app.space(qc, 4);
            qc.addView(app.text(q.optString("question_text"), 13, app.INK, false));
            app.space(qc, 8);
            LinearLayout qActs = app.rowLayout();
            addActionChip(app, qActs, "Edit MCQ", false, () -> openQuestionEditor(app, selectedChapter, q));
            app.spaceRow(qActs, 8);
            addActionChip(app, qActs, "Delete", false, () -> app.adminRunAction(
                    "Deleting question…",
                    () -> { app.api.adminDeleteQuestion(q.optString("id")); app.adminQBankLoadedId = ""; },
                    "Question removed"));
            qc.addView(qActs, new LinearLayout.LayoutParams(-1, -2));
        }
    }

    private static void renderAccessTab(MainActivity app) {
        LinearLayout gateCard = app.card(app.body, 16, 20);
        gateCard.addView(app.text("Subscription Feature Gates", 16, app.INK, true));
        app.space(gateCard, 4);
        gateCard.addView(app.text("Choose minimum plan tier required for students. Admins always bypass locks.", 12, app.MUTED, false));
        app.space(gateCard, 10);

        for (String[] g : GATES) {
            String key = g[0];
            String label = g[1];
            String curTier = app.requiredTierFor(key);
            LinearLayout row = app.column();
            row.setPadding(app.dp(10), app.dp(10), app.dp(10), app.dp(10));
            row.setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 14, 0.52f, false));
            row.addView(app.text(label, 13, app.INK, true));
            app.space(row, 6);
            LinearLayout tierRow = app.rowLayout();
            for (int i = 0; i < TIERS.length; i++) {
                final String t = TIERS[i];
                boolean active = t.equals(curTier);
                TextView pill = app.text(MainActivity.name(t), 12, active ? app.CTA_FG : app.INK, true);
                pill.setGravity(Gravity.CENTER);
                pill.setPadding(app.dp(8), app.dp(6), app.dp(8), app.dp(6));
                pill.setBackground(active
                        ? LiquidGlass.tintedGlassDrawable(app, app.CTA_BG, Color.WHITE, 12)
                        : LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 12, 0.72f, false));
                LiquidGlass.attachPressSwell(pill, true, () -> {
                    if (!t.equals(curTier)) toggleGate(app, key, t);
                });
                LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, -2, 1);
                if (i > 0) lp.leftMargin = app.dp(6);
                tierRow.addView(pill, lp);
            }
            row.addView(tierRow, new LinearLayout.LayoutParams(-1, -2));
            LinearLayout.LayoutParams rlp = new LinearLayout.LayoutParams(-1, -2);
            rlp.bottomMargin = app.dp(8);
            gateCard.addView(row, rlp);
        }

        LinearLayout repCard = app.card(app.body, 16, 20);
        repCard.addView(app.text("Question Reports (" + app.adminReports.length() + ")", 16, app.INK, true));
        app.space(repCard, 6);
        if (app.adminReports.length() == 0) {
            app.label(repCard, "No student-reported questions yet.");
            return;
        }
        for (int i = 0; i < app.adminReports.length(); i++) {
            JSONObject r = app.adminReports.optJSONObject(i);
            if (r == null) continue;
            String st = r.optString("status", "open");
            LinearLayout item = app.column();
            item.setPadding(app.dp(12), app.dp(10), app.dp(12), app.dp(10));
            item.setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 14, 0.56f, false));
            LinearLayout top = app.rowLayout();
            top.addView(app.mono(MainActivity.name(r.optString("reason", "other").replace('_', ' ')), 12, app.INK, true),
                    new LinearLayout.LayoutParams(0, -2, 1));
            top.addView(app.mono(st.toUpperCase(Locale.ROOT), 11, "open".equals(st) ? app.NEG : app.POS, true));
            item.addView(top);
            if (!r.optString("details", "").isEmpty()) {
                app.space(item, 4);
                item.addView(app.text(r.optString("details"), 12, app.MUTED, false));
            }
            if ("open".equals(st)) {
                app.space(item, 8);
                LinearLayout rActs = app.rowLayout();
                addActionChip(app, rActs, "Resolve", true, () -> app.adminRunAction(
                        "Resolving report…",
                        () -> app.api.adminResolveReport(r.optString("id"), "resolved"),
                        "Report marked resolved"));
                app.spaceRow(rActs, 8);
                addActionChip(app, rActs, "Dismiss", false, () -> app.adminRunAction(
                        "Dismissing report…",
                        () -> app.api.adminResolveReport(r.optString("id"), "dismissed"),
                        "Report dismissed"));
                item.addView(rActs, new LinearLayout.LayoutParams(-1, -2));
            }
            LinearLayout.LayoutParams ilp = new LinearLayout.LayoutParams(-1, -2);
            ilp.bottomMargin = app.dp(8);
            repCard.addView(item, ilp);
        }
    }

    // ---- Shared Dialogs ----

    private static void openPlanDialog(MainActivity app, JSONObject u) {
        final Dialog[] ref = new Dialog[1];
        final String[] selTier = {u.optString("tier", "free")};
        final int[] selDays = {30};
        final EditText[] notesBox = new EditText[1];

        ref[0] = GlassControls.showDialog(app, "Manage Subscription", u.optString("full_name", "User"), box -> {
            box.addView(app.text("Plan tier", 13, app.MUTED, true));
            app.space(box, 6);
            LinearLayout tRow = app.rowLayout();
            TextView[] tViews = new TextView[TIERS.length];
            for (int i = 0; i < TIERS.length; i++) {
                final int idx = i;
                TextView tv = app.text(MainActivity.name(TIERS[i]), 13, app.INK, true);
                tv.setGravity(Gravity.CENTER);
                tv.setPadding(app.dp(8), app.dp(9), app.dp(8), app.dp(9));
                tViews[i] = tv;
                LiquidGlass.attachPressSwell(tv, true, () -> {
                    selTier[0] = TIERS[idx];
                    for (int j = 0; j < TIERS.length; j++) {
                        boolean on = TIERS[j].equals(selTier[0]);
                        tViews[j].setTextColor(on ? app.CTA_FG : app.INK);
                        tViews[j].setBackground(on
                                ? LiquidGlass.tintedGlassDrawable(app, app.CTA_BG, Color.WHITE, 12)
                                : LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 12, 0.72f, false));
                    }
                });
                LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, -2, 1);
                if (i > 0) lp.leftMargin = app.dp(6);
                tRow.addView(tv, lp);
            }
            for (int j = 0; j < TIERS.length; j++) {
                boolean on = TIERS[j].equals(selTier[0]);
                tViews[j].setTextColor(on ? app.CTA_FG : app.INK);
                tViews[j].setBackground(on
                        ? LiquidGlass.tintedGlassDrawable(app, app.CTA_BG, Color.WHITE, 12)
                        : LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 12, 0.72f, false));
            }
            box.addView(tRow, new LinearLayout.LayoutParams(-1, -2));

            app.space(box, 12);
            box.addView(app.text("Validity duration", 13, app.MUTED, true));
            app.space(box, 6);
            String[] dLabels = {"30d", "90d", "365d", "Lifetime"};
            int[] dVals = {30, 90, 365, 0};
            LinearLayout dRow = app.rowLayout();
            TextView[] dViews = new TextView[dLabels.length];
            for (int i = 0; i < dLabels.length; i++) {
                final int idx = i;
                boolean on = dVals[i] == selDays[0];
                TextView dv = app.text(dLabels[i], 12, on ? app.CTA_FG : app.INK, true);
                dv.setGravity(Gravity.CENTER);
                dv.setPadding(app.dp(6), app.dp(8), app.dp(6), app.dp(8));
                dv.setBackground(on
                        ? LiquidGlass.tintedGlassDrawable(app, app.CTA_BG, Color.WHITE, 12)
                        : LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 12, 0.72f, false));
                dViews[i] = dv;
                LiquidGlass.attachPressSwell(dv, true, () -> {
                    selDays[0] = dVals[idx];
                    for (int j = 0; j < dViews.length; j++) {
                        boolean act = dVals[j] == selDays[0];
                        dViews[j].setTextColor(act ? app.CTA_FG : app.INK);
                        dViews[j].setBackground(act
                                ? LiquidGlass.tintedGlassDrawable(app, app.CTA_BG, Color.WHITE, 12)
                                : LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 12, 0.72f, false));
                    }
                });
                LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, -2, 1);
                if (i > 0) lp.leftMargin = app.dp(6);
                dRow.addView(dv, lp);
            }
            box.addView(dRow, new LinearLayout.LayoutParams(-1, -2));

            app.space(box, 12);
            notesBox[0] = GlassControls.glassInput(app, box, "Admin notes (optional)", InputType.TYPE_CLASS_TEXT);
            notesBox[0].setText(u.optString("subscription_notes", ""));
        }, footer -> {
            LiquidGlass.glassButton(app, footer, "Save plan", 0, true, true, () -> {
                if (ref[0] != null) ref[0].dismiss();
                app.adminRunAction(
                        "Saving subscription…",
                        () -> app.api.adminSetSubscription(u.optString("id"), selTier[0], "active",
                                selDays[0], notesBox[0].getText().toString()),
                        "Updated " + u.optString("full_name") + " to " + selTier[0].toUpperCase(Locale.ROOT));
            });
            LiquidGlass.glassButton(app, footer, "Cancel", 0, false, true, () -> {
                if (ref[0] != null) ref[0].dismiss();
            });
        });
    }

    private static void openUserAccessDialog(MainActivity app, JSONObject u) {
        final Dialog[] ref = new Dialog[1];
        final String[] selRole = {u.optString("role", "student")};
        final boolean[] selSuspended = {u.optBoolean("is_suspended", false)};
        final EditText[] reasonBox = new EditText[1];

        ref[0] = GlassControls.showDialog(app, "Access Control", u.optString("full_name", "User"), box -> {
            box.addView(app.text("Application role", 13, app.MUTED, true));
            app.space(box, 6);
            String[] roles = {"student", "admin"};
            LinearLayout rRow = app.rowLayout();
            TextView[] rViews = new TextView[2];
            for (int i = 0; i < 2; i++) {
                final int idx = i;
                boolean on = roles[i].equals(selRole[0]);
                TextView rv = app.text(MainActivity.name(roles[i]), 13, on ? app.CTA_FG : app.INK, true);
                rv.setGravity(Gravity.CENTER);
                rv.setPadding(app.dp(10), app.dp(9), app.dp(10), app.dp(9));
                rv.setBackground(on
                        ? LiquidGlass.tintedGlassDrawable(app, app.CTA_BG, Color.WHITE, 12)
                        : LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 12, 0.72f, false));
                rViews[i] = rv;
                LiquidGlass.attachPressSwell(rv, true, () -> {
                    selRole[0] = roles[idx];
                    for (int j = 0; j < 2; j++) {
                        boolean act = roles[j].equals(selRole[0]);
                        rViews[j].setTextColor(act ? app.CTA_FG : app.INK);
                        rViews[j].setBackground(act
                                ? LiquidGlass.tintedGlassDrawable(app, app.CTA_BG, Color.WHITE, 12)
                                : LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 12, 0.72f, false));
                    }
                });
                LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, -2, 1);
                if (i > 0) lp.leftMargin = app.dp(8);
                rRow.addView(rv, lp);
            }
            box.addView(rRow, new LinearLayout.LayoutParams(-1, -2));
            app.space(box, 12);

            GlassControls.switchRow(
                    app,
                    box,
                    "Suspend account access",
                    "Blocks study and exam access with a pause notice",
                    selSuspended[0],
                    checked -> selSuspended[0] = checked);

            reasonBox[0] = GlassControls.glassInput(app, box, "Suspension reason (optional)", InputType.TYPE_CLASS_TEXT);
            reasonBox[0].setText(u.optString("suspended_reason", ""));
        }, footer -> {
            LiquidGlass.glassButton(app, footer, "Apply access rules", 0, true, true, () -> {
                if (ref[0] != null) ref[0].dismiss();
                app.adminRunAction(
                        "Updating account access…",
                        () -> app.api.adminSetUserAccess(u.optString("id"), selRole[0], selSuspended[0],
                                reasonBox[0].getText().toString()),
                        "Access settings saved");
            });
            LiquidGlass.glassButton(app, footer, "Cancel", 0, false, true, () -> {
                if (ref[0] != null) ref[0].dismiss();
            });
        });
    }

    private static void openUserAttemptsDialog(MainActivity app, JSONObject u) {
        final Dialog[] ref = new Dialog[1];
        ref[0] = GlassControls.showDialog(app, "User Attempts", u.optString("full_name", "User"), box -> {
            TextView loading = app.text("Loading attempt history…", 13, app.MUTED, false);
            box.addView(loading);
            app.runBg(() -> app.api.adminUserAttempts(u.optString("id")), rows -> {
                box.removeAllViews();
                if (rows.length() == 0) {
                    box.addView(app.text("No saved attempts for this user yet.", 13, app.MUTED, false));
                    return;
                }
                for (int i = 0; i < rows.length(); i++) {
                    JSONObject a = rows.optJSONObject(i);
                    if (a == null) continue;
                    String dt = a.optString("created_at", "");
                    String shortDt = dt.substring(0, Math.min(10, dt.length()));
                    app.listRow(box,
                            "full_pyq".equals(a.optString("mode")) ? "NEET " + a.optString("reference_id") + " Mock" : "Chapter Practice",
                            shortDt + " · " + a.optInt("score") + "/" + a.optInt("max_score") + " (" + a.optInt("accuracy") + "%)",
                            0, app.INK, "", false, false, null);
                }
            }, err -> loading.setText("Could not load attempts."));
        }, footer -> LiquidGlass.glassButton(app, footer, "Close", 0, false, true, () -> {
            if (ref[0] != null) ref[0].dismiss();
        }));
    }

    private static void openChapterEditor(MainActivity app, JSONObject existing) {
        final Dialog[] ref = new Dialog[1];
        final String[] selSub = {existing == null ? "physics" : existing.optString("subject", "physics")};
        final int[] selClass = {existing == null ? 11 : existing.optInt("class_level", 11)};
        final boolean[] selPub = {existing != null && existing.optBoolean("is_published", false)};
        final EditText[] numBox = new EditText[1];
        final EditText[] titleBox = new EditText[1];

        ref[0] = GlassControls.showDialog(app, existing == null ? "Add chapter" : "Edit chapter",
                "Syllabus chapter metadata", box -> {
            int subIdx = Math.max(0, PortalViews.subjectIndex(selSub[0]));
            String[] subLabels = {"Physics", "Chemistry", "Botany", "Zoology"};
            box.addView(new GlassControls.GlassSelect(app, "Subject", subLabels, subIdx,
                    idx -> selSub[0] = MainActivity.SUBJECTS[idx]), new LinearLayout.LayoutParams(-1, -2));
            app.space(box, 8);

            String[] clsLabels = {"Class 11", "Class 12"};
            box.addView(new GlassControls.GlassSelect(app, "Class level", clsLabels, selClass[0] == 12 ? 1 : 0,
                    idx -> selClass[0] = idx == 1 ? 12 : 11), new LinearLayout.LayoutParams(-1, -2));
            app.space(box, 10);

            numBox[0] = GlassControls.glassInput(app, box, "Chapter number (e.g. 1)", InputType.TYPE_CLASS_NUMBER);
            numBox[0].setText(existing == null ? "1" : String.valueOf(existing.optInt("chapter_number", 1)));

            titleBox[0] = GlassControls.glassInput(app, box, "Chapter title", InputType.TYPE_CLASS_TEXT);
            if (existing != null) titleBox[0].setText(existing.optString("title", ""));

            GlassControls.switchRow(app, box, "Published (visible to students)", "Turn off to keep as admin draft",
                    selPub[0], checked -> selPub[0] = checked);
        }, footer -> {
            LiquidGlass.glassButton(app, footer, existing == null ? "Create chapter" : "Save changes", 0, true, true, () -> {
                String t = titleBox[0].getText().toString().trim();
                int num = 1;
                try { num = Math.max(1, Integer.parseInt(numBox[0].getText().toString().trim())); } catch (Exception ignored) {}
                if (t.isEmpty()) {
                    LiquidGlass.showToast(app, "Enter a chapter title.", true);
                    return;
                }
                final int fNum = num;
                if (ref[0] != null) ref[0].dismiss();
                app.adminRunAction(
                        "Saving chapter…",
                        () -> app.api.adminSaveChapter(existing == null ? null : existing.optString("id"),
                                selSub[0], selClass[0], fNum, t, selPub[0]),
                        existing == null ? "Chapter added" : "Chapter updated");
            });
            if (existing != null) {
                LiquidGlass.glassButton(app, footer, "Delete chapter", 0, false, true, () -> {
                    if (ref[0] != null) ref[0].dismiss();
                    app.adminRunAction("Deleting chapter…",
                            () -> app.api.adminDeleteChapter(existing.optString("id")),
                            "Chapter deleted");
                });
            }
            LiquidGlass.glassButton(app, footer, "Cancel", 0, false, true, () -> {
                if (ref[0] != null) ref[0].dismiss();
            });
        });
    }

    private static void openSynopsisEditor(MainActivity app, JSONObject ch) {
        final Dialog[] ref = new Dialog[1];
        final EditText[] mdBox = new EditText[1];
        final EditText[] capBox = new EditText[1];
        final EditText[] trapBox = new EditText[1];

        ref[0] = GlassControls.showDialog(app, "Edit Synopsis Notes", ch.optString("title"), box -> {
            mdBox[0] = GlassControls.glassInput(app, box, "Markdown notes (# Lesson / ## Topic)",
                    InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_MULTI_LINE);
            mdBox[0].setMinLines(4);
            capBox[0] = GlassControls.glassInput(app, box, "Revision capsule highlights",
                    InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_MULTI_LINE);
            trapBox[0] = GlassControls.glassInput(app, box, "Common exam trap lines",
                    InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_MULTI_LINE);

            app.runBg(() -> app.api.notes(ch.optString("id")), n -> {
                if (n == null) return;
                mdBox[0].setText(n.optString("markdown_content", ""));
                capBox[0].setText(n.optString("revision_capsule", ""));
                trapBox[0].setText(n.optString("trap_lines", ""));
            }, err -> {});
        }, footer -> {
            LiquidGlass.glassButton(app, footer, "Save notes", 0, true, true, () -> {
                if (ref[0] != null) ref[0].dismiss();
                app.adminRunAction("Saving synopsis…",
                        () -> app.api.adminSaveSynopsis(ch.optString("id"),
                                mdBox[0].getText().toString(),
                                capBox[0].getText().toString(),
                                trapBox[0].getText().toString()),
                        "Synopsis updated");
            });
            LiquidGlass.glassButton(app, footer, "Cancel", 0, false, true, () -> {
                if (ref[0] != null) ref[0].dismiss();
            });
        });
    }

    private static void openQuestionEditor(MainActivity app, JSONObject ch, JSONObject existing) {
        final Dialog[] ref = new Dialog[1];
        final EditText[] qBox = new EditText[1];
        final EditText[] optBoxes = new EditText[4];
        final EditText[] yrBox = new EditText[1];
        final EditText[] expBox = new EditText[1];
        final int[] selCorrect = {existing == null ? 0 : existing.optInt("correct_index", 0)};
        final String[] selDiff = {existing == null ? "medium" : existing.optString("difficulty", "medium")};

        ref[0] = GlassControls.showDialog(app, existing == null ? "Add MCQ" : "Edit MCQ", ch.optString("title"), box -> {
            qBox[0] = GlassControls.glassInput(app, box, "Question stem",
                    InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_MULTI_LINE);
            JSONArray opts = existing == null ? new JSONArray() : existing.optJSONArray("options");
            if (existing != null) qBox[0].setText(existing.optString("question_text", ""));
            for (int i = 0; i < 4; i++) {
                optBoxes[i] = GlassControls.glassInput(app, box, "Option " + (char) ('A' + i), InputType.TYPE_CLASS_TEXT);
                if (opts != null && i < opts.length()) optBoxes[i].setText(opts.optString(i, ""));
            }

            box.addView(app.text("Correct option & difficulty", 12, app.MUTED, true));
            app.space(box, 6);
            String[] keys = {"A", "B", "C", "D"};
            LinearLayout kRow = app.rowLayout();
            TextView[] kViews = new TextView[4];
            for (int i = 0; i < 4; i++) {
                final int idx = i;
                boolean on = i == selCorrect[0];
                TextView kv = app.text(keys[i], 12, on ? app.CTA_FG : app.INK, true);
                kv.setGravity(Gravity.CENTER);
                kv.setPadding(app.dp(6), app.dp(8), app.dp(6), app.dp(8));
                kv.setBackground(on
                        ? LiquidGlass.tintedGlassDrawable(app, app.CTA_BG, Color.WHITE, 12)
                        : LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 12, 0.72f, false));
                kViews[i] = kv;
                LiquidGlass.attachPressSwell(kv, true, () -> {
                    selCorrect[0] = idx;
                    for (int j = 0; j < 4; j++) {
                        boolean act = j == selCorrect[0];
                        kViews[j].setTextColor(act ? app.CTA_FG : app.INK);
                        kViews[j].setBackground(act
                                ? LiquidGlass.tintedGlassDrawable(app, app.CTA_BG, Color.WHITE, 12)
                                : LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 12, 0.72f, false));
                    }
                });
                LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, -2, 1);
                if (i > 0) lp.leftMargin = app.dp(6);
                kRow.addView(kv, lp);
            }
            box.addView(kRow, new LinearLayout.LayoutParams(-1, -2));
            app.space(box, 8);

            int dIdx = 1;
            for (int i = 0; i < DIFFS.length; i++) if (DIFFS[i].equals(selDiff[0])) { dIdx = i; break; }
            box.addView(new GlassControls.GlassSelect(app, "Difficulty", DIFFS, dIdx, idx -> selDiff[0] = DIFFS[idx]),
                    new LinearLayout.LayoutParams(-1, -2));
            app.space(box, 8);

            yrBox[0] = GlassControls.glassInput(app, box, "PYQ Year (optional, e.g. 2024)", InputType.TYPE_CLASS_NUMBER);
            if (existing != null && existing.optInt("pyq_year", 0) > 0) {
                yrBox[0].setText(String.valueOf(existing.optInt("pyq_year")));
            }
            expBox[0] = GlassControls.glassInput(app, box, "NCERT explanation",
                    InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_MULTI_LINE);
            if (existing != null) expBox[0].setText(existing.optString("explanation", ""));
        }, footer -> {
            LiquidGlass.glassButton(app, footer, existing == null ? "Add MCQ" : "Save MCQ", 0, true, true, () -> {
                String stem = qBox[0].getText().toString().trim();
                if (stem.isEmpty()) {
                    LiquidGlass.showToast(app, "Enter question text.", true);
                    return;
                }
                JSONArray opts = new JSONArray();
                for (int i = 0; i < 4; i++) opts.put(optBoxes[i].getText().toString().trim());
                Integer pyqYr = null;
                try {
                    String ys = yrBox[0].getText().toString().trim();
                    if (!ys.isEmpty()) pyqYr = Integer.parseInt(ys);
                } catch (Exception ignored) {}
                final Integer fYr = pyqYr;
                if (ref[0] != null) ref[0].dismiss();
                app.adminRunAction("Saving MCQ…", () -> {
                    app.api.adminSaveQuestion(existing == null ? null : existing.optString("id"),
                            ch.optString("id"), ch.optString("subject"), stem, opts, selCorrect[0],
                            expBox[0].getText().toString(), fYr, selDiff[0]);
                    app.adminQBankLoadedId = "";
                }, existing == null ? "MCQ added" : "MCQ updated");
            });
            LiquidGlass.glassButton(app, footer, "Cancel", 0, false, true, () -> {
                if (ref[0] != null) ref[0].dismiss();
            });
        });
    }

    private static void openBulkImportDialog(MainActivity app, JSONObject ch) {
        final Dialog[] ref = new Dialog[1];
        final EditText[] jsonBox = new EditText[1];
        ref[0] = GlassControls.showDialog(app, "Bulk Import MCQs", ch.optString("title"), box -> {
            box.addView(app.text("Paste a JSON array of questions ({question_text, options[4], correct_index, explanation, pyq_year, difficulty}).",
                    12, app.MUTED, false));
            app.space(box, 8);
            jsonBox[0] = GlassControls.glassInput(app, box, "[{\"question_text\":\"...\",\"options\":[...],\"correct_index\":0}]",
                    InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_MULTI_LINE);
            jsonBox[0].setMinLines(5);
        }, footer -> {
            LiquidGlass.glassButton(app, footer, "Import questions", 0, true, true, () -> {
                JSONArray arr;
                try {
                    arr = new JSONArray(jsonBox[0].getText().toString().trim());
                } catch (Exception e) {
                    LiquidGlass.showToast(app, "Invalid JSON array.", true);
                    return;
                }
                if (ref[0] != null) ref[0].dismiss();
                app.adminRunAction("Importing MCQs…", () -> {
                    app.api.adminBulkImportQuestions(ch.optString("id"), arr);
                    app.adminQBankLoadedId = "";
                }, "Imported " + arr.length() + " MCQs");
            });
            LiquidGlass.glassButton(app, footer, "Cancel", 0, false, true, () -> {
                if (ref[0] != null) ref[0].dismiss();
            });
        });
    }

    private static void toggleGate(MainActivity app, String featureKey, String tier) {
        app.adminRunAction("Updating access gate…", () -> {
            app.api.adminSetFeatureGate(featureKey, tier);
            try {
                if (app.featureGates == null) app.featureGates = new JSONObject();
                app.featureGates.put(featureKey, tier);
            } catch (Exception ignored) {}
        }, "Updated " + featureKey + " access to " + tier.toUpperCase(Locale.ROOT));
    }

    // ---- Shared Helpers ----

    private static void renderUserSummaryHeader(MainActivity app, LinearLayout box, JSONObject u) {
        LinearLayout top = app.rowLayout();
        top.setGravity(Gravity.CENTER_VERTICAL);
        String name = u.optString("full_name", "AIR Aspirant");
        String init = name.trim().isEmpty() ? "A" : name.trim().substring(0, 1).toUpperCase(Locale.ROOT);
        top.addView(
                AvatarHelper.makeAvatarView(app, u.optString("avatar_url", ""), init, 38, null, null),
                new LinearLayout.LayoutParams(app.dp(38), app.dp(38)));
        app.spaceRow(top, 10);
        LinearLayout col = app.column();
        col.addView(app.text(name, 15, app.INK, true));
        String contact = !u.optString("email", "").isEmpty() ? u.optString("email")
                : !u.optString("phone", "").isEmpty() ? u.optString("phone") : u.optString("id");
        int yr = u.optInt("target_year", 0);
        String sub = contact + (yr > 0 ? " · NEET " + yr : "");
        col.addView(app.text(sub, 12, app.MUTED, false));
        top.addView(col, new LinearLayout.LayoutParams(0, -2, 1));

        String tier = u.optString("tier", "free").toUpperCase(Locale.ROOT);
        boolean susp = u.optBoolean("is_suspended", false);
        String role = u.optString("role", "student").toUpperCase(Locale.ROOT);
        String badgeText = susp ? "PAUSED" : ("ADMIN".equals(role) ? "ADMIN" : tier);
        int bgCol = susp ? app.NEG : ("PRO".equals(tier) || "ADMIN".equals(role) ? app.CTA_BG : app.ACCENT_SOFT);
        int fgCol = (susp || "PRO".equals(tier) || "ADMIN".equals(role)) ? Color.WHITE : app.BLUE;
        top.addView(new LiquidGlass.BadgeView(app, badgeText, fgCol, bgCol, bgCol));
        box.addView(top);
    }

    private static void addKpiTile(MainActivity app, LinearLayout row, String title, String value, String sub,
                                   int accent, Runnable onClick) {
        LinearLayout tile = app.column();
        tile.setPadding(app.dp(14), app.dp(12), app.dp(14), app.dp(12));
        tile.setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 18,
                app.isDark() ? 0.62f : 0.78f, false));
        tile.addView(app.text(title, 12, app.MUTED, true));
        app.space(tile, 3);
        tile.addView(app.mono(value, 22, accent, true));
        app.space(tile, 3);
        tile.addView(app.text(sub, 11, app.MUTED, false));
        LiquidGlass.attachPressSwell(tile, true, onClick);
        row.addView(tile, new LinearLayout.LayoutParams(0, -2, 1));
    }

    private static void addActionChip(MainActivity app, LinearLayout row, String label, boolean primary, Runnable action) {
        TextView btn = app.text(label, 12, primary ? app.CTA_FG : app.INK, true);
        btn.setGravity(Gravity.CENTER);
        btn.setPadding(app.dp(8), app.dp(8), app.dp(8), app.dp(8));
        btn.setBackground(primary
                ? LiquidGlass.tintedGlassDrawable(app, app.CTA_BG, Color.WHITE, 14)
                : LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 14, 0.72f, false));
        LiquidGlass.attachPressSwell(btn, true, action);
        row.addView(btn, new LinearLayout.LayoutParams(0, -2, 1));
    }

    private static void addMiniPill(MainActivity app, LinearLayout row, String label, Runnable action) {
        TextView btn = app.text(label, 11, app.BLUE, true);
        btn.setPadding(app.dp(10), app.dp(5), app.dp(10), app.dp(5));
        btn.setBackground(app.strokeBg(app.ACCENT_SOFT, app.BLUE, 14));
        LiquidGlass.attachPressSwell(btn, true, action);
        row.addView(btn);
    }
}
