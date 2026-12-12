package dev.air.study;

import android.graphics.drawable.GradientDrawable;
import android.text.Editable;
import android.text.TextWatcher;
import android.view.Gravity;
import android.view.View;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;
import androidx.core.graphics.ColorUtils;
import java.text.SimpleDateFormat;
import java.util.*;
import org.json.*;

final class ProfileViews {
    private static final String[] CODES = {"PHY", "CHE", "BOT", "ZOO"};

    private ProfileViews() {}

    static void renderProfile(MainActivity app, JSONObject profile, JSONArray catalog, Map<String, String> progressMap,
                              JSONArray attempts, List<String> studyDates, JSONObject recentChapter,
                              Runnable onBrowseSubjects, java.util.function.Consumer<String> onOpenSubject,
                              java.util.function.Consumer<JSONObject> onOpenChapter,
                              java.util.function.Consumer<JSONObject> onReviewAttempt,
                              java.util.function.IntConsumer onSaveYear, Runnable onOpenSettings, Runnable onSignOut) {
        Map<String, JSONObject> chapterById = new HashMap<>();
        for (int i = 0; i < catalog.length(); i++) {
            JSONObject c = catalog.optJSONObject(i);
            if (c != null) chapterById.put(c.optString("id"), c);
        }

        int currentYear = SettingsViews.clampTargetYear(profile.optInt("target_year", 2026));
        if (app.titleRow != null) {
            app.titleRow.addView(new LiquidGlass.BadgeView(
                    app, "NEET " + currentYear, app.BLUE, app.ACCENT_SOFT, app.BLUE));
        }

        // 0. Student Profile Identity & Daily Practice Goal Card
        int dailyGoal = Math.max(5, profile.optInt("daily_goal", 45));
        int todaySolved = app.computeTodaySolvedQuestions();
        int goalPct = Math.min(100, Math.round(todaySolved * 100f / dailyGoal));
        int goalTrack = ColorUtils.setAlphaComponent(app.INK, app.isDark() ? 36 : 22);
        LinearLayout heroIdCard = app.card(app.body, 16, 20);
        LinearLayout heroRow = app.rowLayout();
        heroRow.setGravity(Gravity.CENTER_VERTICAL);
        heroRow.addView(
                AvatarHelper.makeAvatarView(app, app.resolvedAvatarUrl(), app.profileInitial(), 50, "Profile photo", app::pickProfileAvatar),
                new LinearLayout.LayoutParams(dp(app, 50), dp(app, 50)));
        app.spaceRow(heroRow, 12);

        LinearLayout heroText = app.column();
        String pName = profile.isNull("full_name") ? "AIR Aspirant" : profile.optString("full_name", "AIR Aspirant").trim();
        heroText.addView(app.text(pName.isEmpty() ? "AIR Aspirant" : pName, 16, app.INK, true));
        String bio = profile.optString("bio", "").trim();
        String track = profile.optString("prep_track", "");
        String trackLabel = "class_11".equals(track) ? "Class 11" : "class_12".equals(track) ? "Class 12" : "dropper".equals(track) ? "Dropper" : "";
        String subMeta = (!trackLabel.isEmpty() ? trackLabel + " · " : "")
                + (!bio.isEmpty() ? bio : "NEET " + currentYear + " Aspirant");
        heroText.addView(app.text(subMeta, 12, app.MUTED, false));
        heroRow.addView(heroText, new LinearLayout.LayoutParams(0, -2, 1));

        DashboardCharts.DonutChartView goalRing = new DashboardCharts.DonutChartView(
                app,
                new int[]{todaySolved, Math.max(0, dailyGoal - todaySolved)},
                new int[]{app.POS, goalTrack},
                goalTrack,
                app.INK,
                app.MUTED,
                app.font,
                11f,
                goalPct + "%",
                todaySolved + "/" + dailyGoal + " Q");
        heroRow.addView(goalRing, new LinearLayout.LayoutParams(dp(app, 68), dp(app, 68)));
        heroIdCard.addView(heroRow);

        int totalChapters = catalog.length();
        int mastered = 0, revised = 0, completed = 0;
        int[] subTotal = new int[4], subDone = new int[4];
        for (int i = 0; i < catalog.length(); i++) {
            JSONObject ch = catalog.optJSONObject(i);
            if (ch == null) continue;
            int idx = PortalViews.subjectIndex(ch.optString("subject"));
            String st = progressMap.getOrDefault(ch.optString("id"), "unread");
            if (idx >= 0) subTotal[idx]++;
            if ("mastered".equals(st)) mastered++;
            if ("revised".equals(st)) revised++;
            if ("revised".equals(st) || "mastered".equals(st)) {
                completed++;
                if (idx >= 0) subDone[idx]++;
            }
        }
        int displayTotal = totalChapters > 0 ? totalChapters : 79;
        int unread = Math.max(0, displayTotal - mastered - revised);
        int overallPct = totalChapters == 0 ? 0 : Math.round(completed * 100f / totalChapters);
        int trackCol = ColorUtils.setAlphaComponent(app.INK, app.isDark() ? 36 : 22);
        int revisedCol = ColorUtils.blendARGB(app.REV, app.WARN, 0.35f);

        // 1. Hero Course Completion Card (3-slice Glass Donut)
        LinearLayout courseCard = app.card(app.body, 16, 20);
        LinearLayout courseHead = app.rowLayout();
        courseHead.setGravity(Gravity.CENTER_VERTICAL);
        courseHead.addView(app.text("Course completion", 16, app.INK, true),
                new LinearLayout.LayoutParams(0, -2, 1));
        courseHead.addView(new LiquidGlass.BadgeView(
                app, overallPct + "% done", app.BLUE, app.ACCENT_SOFT, app.BLUE));
        courseCard.addView(courseHead);
        app.space(courseCard, 12);

        LinearLayout courseRow = app.rowLayout();
        courseRow.setGravity(Gravity.CENTER_VERTICAL);
        DashboardCharts.DonutChartView heroDonut = new DashboardCharts.DonutChartView(
                app,
                new int[]{mastered, revised, unread},
                new int[]{app.BLUE, revisedCol, trackCol},
                trackCol,
                app.INK,
                app.MUTED,
                app.font,
                13f,
                overallPct + "%",
                completed + "/" + displayTotal + " ch");
        courseRow.addView(heroDonut, new LinearLayout.LayoutParams(dp(app, 112), dp(app, 112)));
        app.spaceRow(courseRow, 16);

        LinearLayout legendCol = app.column();
        addLegendDotRow(app, legendCol, app.BLUE, "Mastered", mastered + " ch");
        app.space(legendCol, 6);
        addLegendDotRow(app, legendCol, revisedCol, "Revised", revised + " ch");
        app.space(legendCol, 6);
        addLegendDotRow(app, legendCol, ColorUtils.setAlphaComponent(app.INK, app.isDark() ? 90 : 72),
                "Unread", unread + " ch");
        app.space(legendCol, 10);

        String ctaTitle = recentChapter != null ? "Continue: " + recentChapter.optString("title") : "Choose a subject";
        LinearLayout ctaPill = app.rowLayout();
        ctaPill.setGravity(Gravity.CENTER_VERTICAL);
        ctaPill.setPadding(dp(app, 12), dp(app, 8), dp(app, 12), dp(app, 8));
        ctaPill.setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 16, 0.72f, false));
        TextView ctaLabel = app.text(ctaTitle, 12, app.INK, true);
        ctaLabel.setSingleLine(true);
        ctaLabel.setEllipsize(android.text.TextUtils.TruncateAt.END);
        ctaPill.addView(ctaLabel, new LinearLayout.LayoutParams(0, -2, 1));
        app.spaceRow(ctaPill, 6);
        ctaPill.addView(app.glyph(R.drawable.ic_chevron, app.BLUE), dp(app, 14), dp(app, 14));
        LiquidGlass.attachPressSwell(ctaPill, true, () -> {
            if (recentChapter != null) onOpenChapter.accept(recentChapter);
            else onBrowseSubjects.run();
        });
        legendCol.addView(ctaPill, new LinearLayout.LayoutParams(-1, -2));

        courseRow.addView(legendCol, new LinearLayout.LayoutParams(0, -2, 1));
        courseCard.addView(courseRow);

        // 2. Subject Completion 2x2 Donut Grid
        LinearLayout subCard = app.card(app.body, 16, 20);
        LinearLayout subHead = app.rowLayout();
        subHead.setGravity(Gravity.CENTER_VERTICAL);
        subHead.addView(app.text("Subject completion", 16, app.INK, true),
                new LinearLayout.LayoutParams(0, -2, 1));
        subHead.addView(app.text("Tap to study", 11, app.MUTED, false));
        subCard.addView(subHead);
        app.space(subCard, 10);

        for (int r = 0; r < 2; r++) {
            LinearLayout gridRow = app.rowLayout();
            for (int c = 0; c < 2; c++) {
                int s = r * 2 + c;
                final String key = MainActivity.SUBJECTS[s];
                int sTotal = subTotal[s];
                int sDone = subDone[s];
                int sPct = sTotal == 0 ? 0 : Math.round(sDone * 100f / sTotal);
                int sCol = app.subjectInk(s);

                LinearLayout tile = app.column();
                tile.setPadding(dp(app, 12), dp(app, 12), dp(app, 12), dp(app, 12));
                tile.setBackground(LiquidGlass.surfaceDrawable(
                        app, app.mode, app.WHITE, app.LINE, 16, app.isDark() ? 0.56f : 0.64f, false));
                tile.setContentDescription(MainActivity.name(key) + " completion");

                LinearLayout tTop = app.rowLayout();
                tTop.setGravity(Gravity.CENTER_VERTICAL);
                tTop.addView(app.text(MainActivity.name(key), 13, app.INK, true),
                        new LinearLayout.LayoutParams(0, -2, 1));
                tTop.addView(app.glyph(R.drawable.ic_go, app.MUTED), dp(app, 13), dp(app, 13));
                tile.addView(tTop);
                app.space(tile, 8);

                LinearLayout tBody = app.rowLayout();
                tBody.setGravity(Gravity.CENTER_VERTICAL);
                DashboardCharts.DonutChartView sDonut = new DashboardCharts.DonutChartView(
                        app,
                        new int[]{sDone, Math.max(0, sTotal - sDone)},
                        new int[]{sCol, trackCol},
                        trackCol,
                        app.INK,
                        app.MUTED,
                        app.font,
                        6.5f,
                        null,
                        null);
                tBody.addView(sDonut, new LinearLayout.LayoutParams(dp(app, 44), dp(app, 44)));
                app.spaceRow(tBody, 10);

                LinearLayout sMeta = app.column();
                sMeta.addView(app.mono(sPct + "%", 15, sCol, true));
                sMeta.addView(app.mono(sDone + "/" + sTotal + " ch", 11, app.MUTED, false));
                tBody.addView(sMeta, new LinearLayout.LayoutParams(0, -2, 1));
                tile.addView(tBody);

                LiquidGlass.attachPressSwell(tile, true, () -> onOpenSubject.accept(key));
                LinearLayout.LayoutParams tlp = new LinearLayout.LayoutParams(0, -2, 1);
                if (c > 0) tlp.leftMargin = dp(app, 10);
                gridRow.addView(tile, tlp);
            }
            LinearLayout.LayoutParams rlp = new LinearLayout.LayoutParams(-1, -2);
            if (r > 0) rlp.topMargin = dp(app, 10);
            subCard.addView(gridRow, rlp);
        }

        // 3. 30-Day Attendance & Streak Card
        renderAttendanceCard(app, studyDates, trackCol);

        // 4. Exam Accuracy & Score Trend Card
        renderAccuracyTrendCard(app, attempts, chapterById, trackCol, onReviewAttempt);

        // 5. Chapter completion disclosure
        app.disclosure(app.body, "Chapter completion", false,
                box -> renderChapterCompletion(app, box, catalog, progressMap, onOpenChapter));

        // 6. Full attempt history disclosure
        app.disclosure(app.body, "Full attempt history (" + attempts.length() + ")", attempts.length() > 0, box -> {
            if (attempts.length() == 0) {
                app.label(box, "Your saved practice attempts will appear here.");
                return;
            }
            for (int i = 0; i < attempts.length(); i++) {
                JSONObject a = attempts.optJSONObject(i);
                if (a == null) continue;
                String date = a.optString("created_at");
                String shortDate = date.substring(0, Math.min(10, date.length()));
                long mins = Math.max(1, Math.round(a.optLong("time_taken_sec", 0) / 60.0));
                String title = resolveAttemptTitle(a, chapterById);
                String detail = shortDate + " · " + mins + "m · " + a.optInt("score") + "/" + a.optInt("max_score")
                        + " (" + a.optInt("accuracy") + "%)";
                app.listRow(box, title, detail, 0, app.INK, "", false, false, () -> onReviewAttempt.accept(a));
            }
        });

        // 7. Account settings disclosure
        app.disclosure(app.body, "Account settings", true, box ->
                SettingsViews.renderProfileAccountSection(app, box, profile, onSaveYear, onOpenSettings, onSignOut));
    }

    private static void addLegendDotRow(MainActivity app, LinearLayout parent, int dotColor, String label, String value) {
        LinearLayout row = app.rowLayout();
        row.setGravity(Gravity.CENTER_VERTICAL);
        View dot = new View(app);
        GradientDrawable gd = new GradientDrawable();
        gd.setShape(GradientDrawable.OVAL);
        gd.setColor(dotColor);
        dot.setBackground(gd);
        row.addView(dot, dp(app, 8), dp(app, 8));
        app.spaceRow(row, 8);
        row.addView(app.text(label, 12, app.INK, true), new LinearLayout.LayoutParams(0, -2, 1));
        row.addView(app.mono(value, 12, app.MUTED, false));
        parent.addView(row);
    }

    private static void renderAttendanceCard(MainActivity app, List<String> studyDates, int trackCol) {
        Set<String> activeSet = new HashSet<>(studyDates);
        SimpleDateFormat fmt = new SimpleDateFormat("yyyy-MM-dd", Locale.US);
        Calendar cal = Calendar.getInstance();
        String todayKey = fmt.format(cal.getTime());

        int currentStreak = 0;
        Calendar walk = (Calendar) cal.clone();
        if (!activeSet.contains(todayKey)) walk.add(Calendar.DAY_OF_YEAR, -1);
        while (activeSet.contains(fmt.format(walk.getTime()))) {
            currentStreak++;
            walk.add(Calendar.DAY_OF_YEAR, -1);
        }

        int attended30 = 0;
        Calendar d30 = (Calendar) cal.clone();
        for (int i = 0; i < 30; i++) {
            if (activeSet.contains(fmt.format(d30.getTime()))) attended30++;
            d30.add(Calendar.DAY_OF_YEAR, -1);
        }
        int attPct = Math.round(attended30 * 100f / 30f);

        LinearLayout attCard = app.card(app.body, 16, 20);
        LinearLayout top = app.rowLayout();
        top.setGravity(Gravity.CENTER_VERTICAL);

        DashboardCharts.DonutChartView attDonut = new DashboardCharts.DonutChartView(
                app,
                new int[]{attended30, Math.max(0, 30 - attended30)},
                new int[]{app.BLUE, trackCol},
                trackCol,
                app.INK,
                app.MUTED,
                app.font,
                7.5f,
                null,
                null);
        top.addView(attDonut, new LinearLayout.LayoutParams(dp(app, 52), dp(app, 52)));
        app.spaceRow(top, 12);

        LinearLayout pctCol = app.column();
        pctCol.addView(app.mono(attPct + "%", 17, app.BLUE, true));
        pctCol.addView(app.mono(attended30 + "/30 days", 11, app.MUTED, false));
        top.addView(pctCol);
        app.spaceRow(top, 14);

        LinearLayout titleCol = app.column();
        LinearLayout streakRow = app.rowLayout();
        streakRow.setGravity(Gravity.CENTER_VERTICAL);
        titleCol.addView(app.text("30-Day Attendance", 14, app.INK, true));
        app.space(titleCol, 4);

        LinearLayout streakBadge = app.rowLayout();
        streakBadge.setGravity(Gravity.CENTER_VERTICAL);
        streakBadge.setPadding(dp(app, 9), dp(app, 4), dp(app, 10), dp(app, 4));
        streakBadge.setBackground(app.strokeBg(app.ACCENT_SOFT, app.BLUE, 14));
        streakBadge.addView(app.glyph(R.drawable.ic_flame, app.BLUE), dp(app, 13), dp(app, 13));
        app.spaceRow(streakBadge, 5);
        streakBadge.addView(app.text(currentStreak + (currentStreak == 1 ? " day streak" : "-day streak"),
                11, app.BLUE, true));
        streakRow.addView(streakBadge);
        titleCol.addView(streakRow);
        top.addView(titleCol, new LinearLayout.LayoutParams(0, -2, 1));
        attCard.addView(top);

        app.space(attCard, 12);
        attCard.addView(app.text("Last 14 days", 11, app.MUTED, true));
        app.space(attCard, 6);

        LinearLayout blocks = app.rowLayout();
        Calendar d14 = (Calendar) cal.clone();
        d14.add(Calendar.DAY_OF_YEAR, -13);
        for (int i = 0; i < 14; i++) {
            String key = fmt.format(d14.getTime());
            boolean hit = activeSet.contains(key);
            View cell = new View(app);
            cell.setBackground(hit
                    ? app.strokeBg(app.BLUE, app.BLUE, 5)
                    : LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 5, 0.45f, false));
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, dp(app, 18), 1);
            if (i > 0) lp.leftMargin = dp(app, 4);
            blocks.addView(cell, lp);
            d14.add(Calendar.DAY_OF_YEAR, 1);
        }
        attCard.addView(blocks);
    }

    private static void renderAccuracyTrendCard(
            MainActivity app,
            JSONArray attempts,
            Map<String, JSONObject> chapterById,
            int trackCol,
            java.util.function.Consumer<JSONObject> onReviewAttempt) {
        int fullCount = 0, drillCount = 0, bestFull = -1;
        double accSum = 0;
        for (int i = 0; i < attempts.length(); i++) {
            JSONObject a = attempts.optJSONObject(i);
            if (a == null) continue;
            accSum += a.optDouble("accuracy", 0);
            if ("full_pyq".equals(a.optString("mode"))) {
                fullCount++;
                bestFull = Math.max(bestFull, a.optInt("score"));
            } else drillCount++;
        }
        int avgAcc = attempts.length() == 0 ? 0 : (int) Math.round(accSum / attempts.length());

        LinearLayout card = app.card(app.body, 16, 20);
        card.addView(app.text("Exam accuracy trend", 16, app.INK, true));
        app.space(card, 3);
        String kpi = attempts.length() == 0
                ? "Track your practice and PYQ scores over time"
                : "Average " + avgAcc + "% · Best " + (bestFull >= 0 ? bestFull + "/720" : "—")
                  + " · " + attempts.length() + (attempts.length() == 1 ? " test" : " tests")
                  + " (" + fullCount + " full · " + drillCount + " drills)";
        card.addView(app.text(kpi, 12, app.MUTED, false));
        app.space(card, 10);

        int count = Math.min(6, attempts.length());
        int[] pcts = new int[count];
        String[] labels = new String[count];
        for (int i = 0; i < count; i++) {
            JSONObject a = attempts.optJSONObject(count - 1 - i);
            pcts[i] = a == null ? 0 : (int) Math.round(a.optDouble("accuracy", 0));
            String dt = a == null ? "" : a.optString("created_at", "");
            labels[i] = dt.length() >= 10 ? dt.substring(5, 10).replace('-', '/') : ("T" + (i + 1));
        }

        DashboardCharts.AccuracyTrendView chart = new DashboardCharts.AccuracyTrendView(
                app, pcts, labels, app.BLUE, trackCol, app.LINE, app.INK, app.MUTED, app.font);
        card.addView(chart, new LinearLayout.LayoutParams(-1, -2));

        if (attempts.length() > 0) {
            JSONObject latest = attempts.optJSONObject(0);
            if (latest != null) {
                app.space(card, 10);
                app.listRow(card,
                        "Latest: " + resolveAttemptTitle(latest, chapterById),
                        latest.optInt("score") + " / " + latest.optInt("max_score")
                                + " marks · " + latest.optInt("accuracy") + "% acc",
                        R.drawable.ic_exams, app.BLUE, "", false, true, () -> onReviewAttempt.accept(latest));
            }
        }
    }

    private static void renderChapterCompletion(MainActivity app, LinearLayout box, JSONArray catalog,
                                                Map<String, String> progressMap, java.util.function.Consumer<JSONObject> onOpenChapter) {
        EditText filter = app.field(box, "Filter chapters by title or subject", android.text.InputType.TYPE_CLASS_TEXT);
        LinearLayout list = app.column();
        box.addView(list);

        java.util.function.Consumer<String> draw = term -> {
            list.removeAllViews();
            String q = term.trim().toLowerCase(Locale.ROOT);
            int shown = 0;
            for (int i = 0; i < catalog.length() && shown < 25; i++) {
                JSONObject ch = catalog.optJSONObject(i);
                if (ch == null) continue;
                String title = ch.optString("title"), sub = ch.optString("subject");
                String st = progressMap.getOrDefault(ch.optString("id"), "unread");
                if (q.isEmpty() && "unread".equals(st) && shown >= 8) continue;
                if (!q.isEmpty() && !(title + " " + sub).toLowerCase(Locale.ROOT).contains(q)) continue;
                int idx = PortalViews.subjectIndex(sub);
                String code = (idx >= 0 ? CODES[idx] : "AIR") + " " + ch.optInt("class_level")
                        + "." + String.format(Locale.ROOT, "%02d", ch.optInt("chapter_number"));
                app.listRow(list, title, code + " · " + MainActivity.name(st), 0, app.INK, "",
                        false, false, () -> onOpenChapter.accept(ch));
                shown++;
            }
            if (shown == 0) app.label(list, "No matching chapters.");
        };

        filter.addTextChangedListener(new TextWatcher() {
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {}
            public void afterTextChanged(Editable s) {}
            public void onTextChanged(CharSequence s, int start, int before, int count) { draw.accept(s.toString()); }
        });
        draw.accept("");
    }

    static String resolveAttemptTitle(JSONObject attempt, Map<String, JSONObject> chapterById) {
        String mode = attempt.optString("mode");
        String ref = attempt.optString("reference_id");
        if ("full_pyq".equals(mode)) return "NEET " + ref + " Full Paper";
        if ("mistakes".equals(ref)) return "Mistake Notebook Drill";
        if ("bookmarks".equals(ref)) return "Bookmarked Questions Drill";
        JSONObject ch = chapterById.get(ref);
        return ch != null ? ch.optString("title") : "Chapter PYQ Drill";
    }

    private static int dp(MainActivity app, float v) { return app.dp(v); }
}
