package dev.air.study;

import android.app.AlertDialog;
import android.app.Dialog;
import android.content.Context;
import android.content.res.ColorStateList;
import android.graphics.Color;
import android.graphics.drawable.RippleDrawable;
import android.os.Handler;
import android.os.Looper;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewGroup;
import android.widget.*;
import io.noties.markwon.Markwon;
import java.util.*;
import org.json.*;

final class DrillViews {
    private static final String[] OPTION_LETTERS = {"A", "B", "C", "D"};
    private static final String[] REPORT_REASONS = {
            "wrong_answer", "typo_or_formula", "out_of_syllabus", "diagram_missing", "other"
    };
    private static final String[] REPORT_LABELS = {
            "Wrong answer key", "Typo or broken formula", "Out of NEET syllabus", "Missing or unclear diagram", "Other issue"
    };

    private DrillViews() {}

    /** Container whose child TextViews never hijack/delay option clicks. */
    private static final class OptionCard extends LinearLayout {
        OptionCard(Context ctx) { super(ctx); }
        @Override public boolean onInterceptTouchEvent(MotionEvent ev) { return true; }
    }

    static void renderQuestion(MainActivity app, Drill drill, String title, Set<String> bookmarkedIds,
                               Markwon markdown, Runnable onRedraw, Runnable onFinishConfirm, Runnable onAutoSubmit) {
        int pos = drill.position;
        drill.visited[pos] = true;
        JSONObject q = drill.rows.optJSONObject(pos);
        if (q == null) return;

        String qId = q.optString("id");
        String sub = q.optString("subject");
        int subIdx = PortalViews.subjectIndex(sub);

        LinearLayout headerHost = app.cbtHeader != null ? app.cbtHeader : app.body;
        headerHost.removeAllViews();

        // Sticky top CBT Instrument Bar matching Web TestEnginePage header
        LinearLayout topBar = app.rowLayout();
        topBar.setGravity(Gravity.CENTER_VERTICAL);
        topBar.setPadding(dp(app, 12), dp(app, 8), dp(app, 12), dp(app, 8));

        if (app.cbtHeader != null) {
            app.iconAction(topBar, R.drawable.ic_back, "Go back", app::onBackPressed);
            app.spaceRow(topBar, 6);
        }

        long rem = drill.remainingSec();
        boolean lowTime = rem <= 300;
        LinearLayout timerPill = app.rowLayout();
        timerPill.setPadding(dp(app, 8), dp(app, 6), dp(app, 10), dp(app, 6));
        timerPill.setBackground(app.strokeBg(lowTime ? app.NEG_SOFT : app.elevated, lowTime ? app.NEG : app.LINE, 8));
        timerPill.addView(app.glyph(R.drawable.ic_clock, lowTime ? app.NEG : app.INK), dp(app, 14), dp(app, 14));
        app.spaceRow(timerPill, 5);
        TextView timerText = app.mono(formatTime(rem), 12, lowTime ? app.NEG : app.INK, true);
        timerPill.addView(timerText);
        topBar.addView(timerPill);
        app.spaceRow(topBar, 8);

        TextView counter = app.mono((pos + 1) + " / " + drill.rows.length(), 13, app.MUTED, true);
        topBar.addView(counter, new LinearLayout.LayoutParams(0, -2, 1));

        LinearLayout paletteBtn = app.rowLayout();
        paletteBtn.setPadding(dp(app, 10), dp(app, 8), dp(app, 12), dp(app, 8));
        paletteBtn.setMinimumHeight(dp(app, 44));
        paletteBtn.setBackground(app.outline(app.elevated, 10));
        paletteBtn.addView(app.glyph(R.drawable.ic_grid, app.MUTED), dp(app, 16), dp(app, 16));
        app.spaceRow(paletteBtn, 6);
        paletteBtn.addView(app.text("Palette", 13, app.INK, true));
        app.interactive(paletteBtn, () -> showPaletteDialog(app, drill, onRedraw, onFinishConfirm));
        topBar.addView(paletteBtn);
        app.spaceRow(topBar, 8);

        TextView submitTop = app.text("Submit", 13, app.CTA_FG, true);
        submitTop.setPadding(dp(app, 14), dp(app, 10), dp(app, 14), dp(app, 10));
        submitTop.setMinimumHeight(dp(app, 44));
        submitTop.setGravity(Gravity.CENTER);
        submitTop.setBackground(app.bg(app.CTA_BG, 10));
        app.interactive(submitTop, onFinishConfirm);
        topBar.addView(submitTop);
        headerHost.addView(topBar);

        // Live countdown timer loop detached automatically when view leaves window
        Handler timerHandler = new Handler(Looper.getMainLooper());
        Runnable tick = new Runnable() {
            @Override public void run() {
                if (!timerText.isAttachedToWindow()) return;
                long left = drill.remainingSec();
                timerText.setText(formatTime(left));
                if (left <= 0) {
                    onAutoSubmit.run();
                    return;
                }
                timerHandler.postDelayed(this, 1000L);
            }
        };
        timerText.addOnAttachStateChangeListener(new View.OnAttachStateChangeListener() {
            public void onViewAttachedToWindow(View v) { timerHandler.postDelayed(tick, 1000L); }
            public void onViewDetachedFromWindow(View v) { timerHandler.removeCallbacks(tick); }
        });

        // Authentic 4-Subject Switcher Tabs for Full PYQ Mode
        if ("full_pyq".equals(drill.mode)) {
            int[] firstIdx = {-1, -1, -1, -1};
            for (int i = 0; i < drill.rows.length(); i++) {
                JSONObject row = drill.rows.optJSONObject(i);
                int idx = row == null ? -1 : PortalViews.subjectIndex(row.optString("subject"));
                if (idx >= 0 && firstIdx[idx] < 0) firstIdx[idx] = i;
            }
            LinearLayout secRow = app.rowLayout();
            secRow.setPadding(dp(app, 12), dp(app, 4), dp(app, 12), dp(app, 8));
            String[] shortLabels = {"Physics", "Chemistry", "Botany", "Zoology"};
            for (int s = 0; s < 4; s++) {
                final int target = firstIdx[s];
                boolean active = s == subIdx;
                TextView tab = app.text(shortLabels[s], 12, active ? app.CTA_FG : app.MUTED, true);
                tab.setSingleLine(true);
                tab.setGravity(Gravity.CENTER);
                tab.setMinHeight(dp(app, 40));
                tab.setBackground(active ? app.bg(app.CTA_BG, 8) : app.outline(app.elevated, 8));
                if (target >= 0) app.interactive(tab, () -> { drill.position = target; onRedraw.run(); });
                else tab.setAlpha(0.35f);
                LinearLayout.LayoutParams tlp = new LinearLayout.LayoutParams(0, -2, 1);
                if (s > 0) tlp.leftMargin = dp(app, 6);
                secRow.addView(tab, tlp);
            }
            headerHost.addView(secRow);
        }
        if (app.cbtHeader != null) app.divider(headerHost);

        // Question card
        LinearLayout qCard = app.card(app.body, 14, 14);
        LinearLayout meta = app.rowLayout();
        meta.addView(app.mono("Q." + String.format(Locale.ROOT, "%02d", pos + 1), 12, app.INK, true));
        if (subIdx >= 0) {
            meta.addView(app.text(" · ", 12, app.MUTED, false));
            meta.addView(app.glyph(PortalViews.SUBJECT_ICONS[subIdx], app.subjectInk(subIdx)), dp(app, 15), dp(app, 15));
            app.spaceRow(meta, 5);
            meta.addView(app.text(MainActivity.name(sub), 12, app.MUTED, true));
        }
        StringBuilder tagText = new StringBuilder();
        if (q.optInt("pyq_year") > 0) tagText.append("NEET ").append(q.optInt("pyq_year"));
        String diff = q.optString("difficulty");
        if (!diff.isEmpty()) {
            if (tagText.length() > 0) tagText.append(" · ");
            tagText.append(MainActivity.name(diff));
        }
        TextView metaRight = app.mono(tagText.toString(), 11, app.SUBTLE_TXT, false);
        metaRight.setGravity(Gravity.END);
        meta.addView(metaRight, new LinearLayout.LayoutParams(0, -2, 1));

        if (!qId.isEmpty() && app.api.currentUserId() != null) {
            app.spaceRow(meta, 6);
            boolean isBm = bookmarkedIds.contains(qId);
            ImageView bm = app.glyph(R.drawable.ic_bookmark, isBm ? app.BLUE : app.MUTED);
            bm.setContentDescription(isBm ? "Remove bookmark" : "Bookmark question");
            bm.setPadding(dp(app, 8), dp(app, 8), dp(app, 8), dp(app, 8));
            bm.setBackground(app.strokeBg(isBm ? app.ACCENT_SOFT : app.elevated, isBm ? app.BLUE : app.LINE, 8));
            app.interactive(bm, () -> {
                boolean next = !bookmarkedIds.contains(qId);
                if (next) bookmarkedIds.add(qId); else bookmarkedIds.remove(qId);
                bm.setColorFilter(next ? app.BLUE : app.MUTED);
                bm.setBackground(app.strokeBg(next ? app.ACCENT_SOFT : app.elevated, next ? app.BLUE : app.LINE, 8));
                bm.setContentDescription(next ? "Remove bookmark" : "Bookmark question");
                app.runBg(() -> { app.api.setBookmark(qId, "manual", next); return true; }, ok -> {}, err -> {});
            });
            meta.addView(bm, dp(app, 36), dp(app, 36));

            app.spaceRow(meta, 6);
            ImageView flag = app.glyph(R.drawable.ic_flag, app.MUTED);
            flag.setContentDescription("Report question issue");
            flag.setPadding(dp(app, 8), dp(app, 8), dp(app, 8), dp(app, 8));
            flag.setBackground(app.outline(app.elevated, 8));
            app.interactive(flag, () -> showReportDialog(app, qId));
            meta.addView(flag, dp(app, 36), dp(app, 36));
        }
        qCard.addView(meta);
        app.space(qCard, 8);
        app.divider(qCard);
        app.space(qCard, 10);

        TextView stem = app.text("", 16, app.INK, false);
        stem.setLineSpacing(dp(app, 4), 1f);
        markdown.setMarkdown(stem, MathFormat.formatMarkdown(q.optString("question_text")));
        qCard.addView(stem);

        String image = q.optString("image_url", "");
        if (image.startsWith("https://")) Slides.imageInto(app, qCard, image);

        // NTA OMR Option Cards built once per question and updated synchronously in place
        JSONArray values = q.optJSONArray("options");
        int count = values == null ? 0 : values.length();
        int correctIdx = q.optInt("correct_index", -1);

        OptionCard[] optCards = new OptionCard[count];
        TextView[] optBadges = new TextView[count];
        TextView[] optLabels = new TextView[count];
        ImageView[] optIcons = new ImageView[count];

        LinearLayout optionsWrap = app.column();
        app.body.addView(optionsWrap);

        LinearLayout expSlot = app.column();
        app.body.addView(expSlot);

        String expRaw = q.optString("explanation", "").trim();
        final String expFormatted = expRaw.isEmpty() ? "" : MathFormat.formatMarkdown(expRaw);

        Runnable syncOptionUi = () -> {
            int sel = drill.answers[pos];
            boolean reveal = drill.instant && sel >= 0;
            for (int i = 0; i < count; i++) {
                boolean isSel = sel == i;
                boolean isCorr = i == correctIdx;
                int bgCol = app.WHITE, borderCol = app.LINE, badgeFill = 0x00000000, badgeStroke = app.LINE, badgeTxt = app.MUTED;
                int iconRes = 0, iconCol = app.POS;

                if (reveal && isCorr) {
                    bgCol = app.POS_SOFT; borderCol = app.POS; badgeFill = app.POS; badgeStroke = app.POS; badgeTxt = app.WHITE;
                    iconRes = R.drawable.ic_check; iconCol = app.POS;
                } else if (reveal && isSel) {
                    bgCol = app.NEG_SOFT; borderCol = app.NEG; badgeFill = app.NEG; badgeStroke = app.NEG; badgeTxt = app.WHITE;
                    iconRes = R.drawable.ic_close; iconCol = app.NEG;
                } else if (isSel) {
                    bgCol = app.ACCENT_SOFT; borderCol = app.BLUE; badgeFill = app.BLUE; badgeStroke = app.BLUE; badgeTxt = app.WHITE;
                }

                optCards[i].setBackground((bgCol == app.WHITE)
                        ? LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 12, 0.72f, false)
                        : app.strokeBg(bgCol, borderCol, 12));
                optBadges[i].setTextColor(badgeTxt);
                optBadges[i].setBackground(app.strokeBg(badgeFill, badgeStroke, 16));
                if (iconRes != 0) {
                    optIcons[i].setImageResource(iconRes);
                    optIcons[i].setColorFilter(iconCol);
                    optIcons[i].setVisibility(View.VISIBLE);
                } else {
                    optIcons[i].setVisibility(View.GONE);
                }
            }

            expSlot.removeAllViews();
            if (reveal) {
                LinearLayout outer = app.rowLayout();
                outer.setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 12, 0.72f, false));
                LinearLayout.LayoutParams elp = new LinearLayout.LayoutParams(-1, -2);
                elp.topMargin = dp(app, 12);
                View stripe = new View(app);
                stripe.setBackgroundColor(app.BLUE);
                outer.addView(stripe, new LinearLayout.LayoutParams(dp(app, 3), -1));

                LinearLayout inner = app.column();
                inner.setPadding(dp(app, 14), dp(app, 12), dp(app, 14), dp(app, 12));
                String optLetter = correctIdx >= 0 && correctIdx < OPTION_LETTERS.length ? OPTION_LETTERS[correctIdx] : "";
                inner.addView(app.text(optLetter.isEmpty() ? "NCERT Explanation" : "NCERT Explanation (Correct: Option " + optLetter + ")", 13, app.BLUE, true));
                if (!expFormatted.isEmpty()) {
                    app.space(inner, 4);
                    TextView expTxt = app.text("", 14, app.INK, false);
                    expTxt.setLineSpacing(dp(app, 3), 1f);
                    markdown.setMarkdown(expTxt, expFormatted);
                    inner.addView(expTxt);
                }
                outer.addView(inner, new LinearLayout.LayoutParams(0, -2, 1));
                expSlot.addView(outer, elp);
            }
        };

        for (int i = 0; i < count; i++) {
            final int optIdx = i;
            OptionCard optCard = new OptionCard(app);
            optCard.setGravity(Gravity.CENTER_VERTICAL);
            optCard.setPadding(dp(app, 14), dp(app, 12), dp(app, 14), dp(app, 12));
            optCard.setMinimumHeight(dp(app, 54));
            LinearLayout.LayoutParams olp = new LinearLayout.LayoutParams(-1, -2);
            olp.topMargin = dp(app, 9);

            TextView letter = app.mono(i < 4 ? OPTION_LETTERS[i] : String.valueOf(i + 1), 12, app.MUTED, true);
            letter.setGravity(Gravity.CENTER);
            optCard.addView(letter, dp(app, 28), dp(app, 28));
            app.spaceRow(optCard, 12);

            TextView optText = app.text("", 14, app.INK, false);
            markdown.setMarkdown(optText, MathFormat.formatMarkdown(values.optString(i)));
            optText.setMovementMethod(null);
            optText.setClickable(false);
            optText.setFocusable(false);
            optText.setLongClickable(false);
            optCard.addView(optText, new LinearLayout.LayoutParams(0, -2, 1));

            ImageView statusIcon = app.glyph(R.drawable.ic_check, app.POS);
            statusIcon.setVisibility(View.GONE);
            optCard.addView(statusIcon, dp(app, 18), dp(app, 18));

            optCard.setFocusable(true);
            optCard.setClickable(true);
            optCard.setForeground(new RippleDrawable(ColorStateList.valueOf(0x22a1a1a6), null, app.bg(Color.WHITE, 12)));
            optCard.setOnClickListener(v -> {
                drill.answers[pos] = optIdx;
                syncOptionUi.run();
            });

            optCards[i] = optCard;
            optBadges[i] = letter;
            optLabels[i] = optText;
            optIcons[i] = statusIcon;
            optionsWrap.addView(optCard, olp);
        }
        syncOptionUi.run();

        // Sticky CBT Bottom Action Bar: Clear, Mark, Prev, Next/Finish
        LinearLayout footerHost = app.cbtFooter != null ? app.cbtFooter : app.body;
        footerHost.removeAllViews();
        if (app.cbtFooter != null) app.divider(footerHost);
        LinearLayout actions = LiquidGlass.glassButtonGroup(app, footerHost, 18);
        LinearLayout.LayoutParams alp = new LinearLayout.LayoutParams(-1, -2);
        alp.setMargins(dp(app, app.cbtFooter != null ? 10 : 0), dp(app, 6), dp(app, app.cbtFooter != null ? 10 : 0), dp(app, 6));
        actions.setLayoutParams(alp);

        addBarBtn(app, actions, "Clear", R.drawable.ic_eraser, false, false, () -> {
            drill.answers[pos] = -1;
            drill.marked[pos] = false;
            syncOptionUi.run();
        });
        LiquidGlass.addGroupSeparator(app, actions);
        addBarBtn(app, actions, drill.marked[pos] ? "Marked" : "Mark", R.drawable.ic_bookmark, false, drill.marked[pos], () -> {
            drill.marked[pos] = !drill.marked[pos];
            if (pos + 1 < drill.rows.length()) drill.position++;
            onRedraw.run();
        });
        LiquidGlass.addGroupSeparator(app, actions);
        addBarBtn(app, actions, "Prev", R.drawable.ic_chevron_left, false, false, pos > 0 ? () -> { drill.position--; onRedraw.run(); } : null);
        LiquidGlass.addGroupSeparator(app, actions);
        boolean hasNext = pos + 1 < drill.rows.length();
        addBarBtn(app, actions, hasNext ? "Next" : "Finish", R.drawable.ic_chevron, true, false,
                hasNext ? () -> { drill.position++; onRedraw.run(); } : onFinishConfirm);
    }

    static void showSubmitDialog(MainActivity app, Drill drill, Runnable onConfirm) {
        int answered = 0, marked = 0, notAnswered = 0, notVisited = 0;
        for (int i = 0; i < drill.rows.length(); i++) {
            boolean ans = drill.answers[i] >= 0;
            boolean mk = drill.marked[i];
            boolean vis = drill.visited[i];
            if (ans) answered++;
            if (mk) marked++;
            if (!ans && !mk && vis) notAnswered++;
            if (!ans && !mk && !vis) notVisited++;
        }

        final int fAnswered = answered, fMarked = marked, fNotAnswered = notAnswered, fNotVisited = notVisited;
        final Dialog[] dlgRef = new Dialog[1];
        dlgRef[0] = GlassControls.showDialog(app, "Submit Exam?", "Review your question status before locking your score", root -> {
            LinearLayout row1 = app.rowLayout();
            addCountTile(app, row1, "Answered", fAnswered, app.POS);
            app.spaceRow(row1, 8);
            addCountTile(app, row1, "Marked for Review", fMarked, app.REV);
            root.addView(row1);
            app.space(root, 6);

            LinearLayout row2 = app.rowLayout();
            addCountTile(app, row2, "Not Answered", fNotAnswered, app.NEG);
            app.spaceRow(row2, 8);
            addCountTile(app, row2, "Not Visited", fNotVisited, app.MUTED);
            root.addView(row2);
            app.space(root, 10);

            GlassControls.SlideToConfirm slide = new GlassControls.SlideToConfirm(
                    app, "Slide to submit exam", "Submitting…", "Submitted", () -> {
                if (dlgRef[0] != null) dlgRef[0].dismiss();
                onConfirm.run();
            });
            root.addView(slide, new LinearLayout.LayoutParams(-1, -2));
        }, footer -> {
            LinearLayout btns = app.rowLayout();
            TextView cont = app.text("Continue Exam", 13, app.INK, true);
            cont.setGravity(Gravity.CENTER);
            cont.setMinHeight(dp(app, 44));
            cont.setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 14, 0.78f, false));
            app.interactive(cont, () -> { if (dlgRef[0] != null) dlgRef[0].dismiss(); });
            btns.addView(cont, new LinearLayout.LayoutParams(0, -2, 1));
            app.spaceRow(btns, 10);

            TextView confirm = app.text("Confirm Submit", 13, app.CTA_FG, true);
            confirm.setGravity(Gravity.CENTER);
            confirm.setMinHeight(dp(app, 44));
            confirm.setBackground(LiquidGlass.tintedGlassDrawable(app, app.CTA_BG, Color.WHITE, 14));
            app.interactive(confirm, () -> { if (dlgRef[0] != null) dlgRef[0].dismiss(); onConfirm.run(); });
            btns.addView(confirm, new LinearLayout.LayoutParams(0, -2, 1));
            footer.addView(btns);
        });
    }

    private static void addCountTile(MainActivity app, LinearLayout row, String label, int count, int col) {
        LinearLayout tile = app.column();
        tile.setPadding(dp(app, 12), dp(app, 10), dp(app, 12), dp(app, 10));
        tile.setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 10, 0.56f, false));
        tile.addView(app.text(label, 12, app.MUTED, false));
        tile.addView(app.mono(String.valueOf(count), 18, col, true));
        row.addView(tile, new LinearLayout.LayoutParams(0, -2, 1));
    }

    private static void showReportDialog(MainActivity app, String qId) {
        final Dialog[] dlgRef = new Dialog[1];
        dlgRef[0] = GlassControls.showDialog(app, "Report question issue", "Select an issue category and add optional context.", box -> {
            GlassControls.GlassSelect reasonSelect = new GlassControls.GlassSelect(app, "Issue reason", REPORT_LABELS, 0, null);
            box.addView(reasonSelect, new LinearLayout.LayoutParams(-1, -2));
            app.space(box, 10);
            EditText details = GlassControls.glassInput(app, box, "Optional details", android.text.InputType.TYPE_CLASS_TEXT);
            LinearLayout actWrap = app.column();
            LiquidGlass.ActionButton submitBtn = new LiquidGlass.ActionButton(
                    app, "Submit report", "Submitting…", "Reported", "Retry", true, btn -> {
                String reason = REPORT_REASONS[reasonSelect.getSelectedIndex()];
                String note = details.getText().toString();
                app.runBg(() -> { app.api.reportQuestion(qId, reason, note); return true; },
                        ok -> {
                            btn.setSuccess();
                            if (dlgRef[0] != null) dlgRef[0].dismiss();
                            LiquidGlass.showToast(app, "Issue reported. Thank you.", false);
                        },
                        err -> {
                            btn.setFailed();
                            LiquidGlass.showToast(app, "Could not submit report.", true);
                        });
            });
            actWrap.addView(submitBtn, new LinearLayout.LayoutParams(-1, -2));
            box.addView(actWrap);
            app.space(box, 8);
            LiquidGlass.glassButton(app, box, "Cancel", 0, false, true, () -> {
                if (dlgRef[0] != null) dlgRef[0].dismiss();
            });
        });
    }

    private static String formatTime(long totalSec) {
        long s = Math.max(0L, totalSec);
        long h = s / 3600L;
        long m = (s % 3600L) / 60L;
        long sec = s % 60L;
        return h > 0 ? String.format(Locale.ROOT, "%d:%02d:%02d", h, m, sec)
                : String.format(Locale.ROOT, "%02d:%02d", m, sec);
    }

    private static void addBarBtn(MainActivity app, LinearLayout row, String label, int iconRes, boolean primary, boolean active, Runnable action) {
        LinearLayout btn = app.rowLayout();
        btn.setGravity(Gravity.CENTER);
        btn.setMinimumHeight(dp(app, 42));
        btn.setPadding(dp(app, 6), dp(app, 8), dp(app, 6), dp(app, 8));
        int fg = primary ? app.WHITE : active ? app.REV : action == null ? app.SUBTLE_TXT : app.INK;
        if (primary) {
            btn.setBackground(LiquidGlass.tintedGlassDrawable(app, app.BLUE, Color.WHITE, 14));
        } else if (active) {
            btn.setBackground(LiquidGlass.tintedGlassDrawable(app, app.REV_SOFT, app.REV, 14));
        } else {
            btn.setBackground(null);
        }
        if (!"Next".equals(label) && !"Finish".equals(label)) {
            btn.addView(app.glyph(iconRes, fg), dp(app, 15), dp(app, 15));
            app.spaceRow(btn, 4);
        }
        TextView txt = app.text(label, 12, fg, true);
        txt.setSingleLine(true);
        btn.addView(txt);
        if ("Next".equals(label) || "Finish".equals(label)) {
            app.spaceRow(btn, 4);
            btn.addView(app.glyph(iconRes, fg), dp(app, 15), dp(app, 15));
        }
        if (action != null) LiquidGlass.attachPressSwell(btn, true, action); else btn.setAlpha(.45f);
        row.addView(btn, new LinearLayout.LayoutParams(0, -2, 1));
    }

    private static void showPaletteDialog(MainActivity app, Drill drill, Runnable onRedraw, Runnable onFinishConfirm) {
        int cAns = 0, cNotAns = 0, cMk = 0, cAnsMk = 0, cNotVis = 0;
        for (int i = 0; i < drill.rows.length(); i++) {
            boolean ans = drill.answers[i] >= 0;
            boolean mk = drill.marked[i];
            boolean vis = drill.visited[i];
            if (ans && mk) cAnsMk++;
            else if (ans) cAns++;
            else if (mk) cMk++;
            else if (vis) cNotAns++;
            else cNotVis++;
        }

        final int fcAns = cAns, fcNotAns = cNotAns, fcMk = cMk, fcAnsMk = cAnsMk, fcNotVis = cNotVis;
        final Dialog[] dlgRef = new Dialog[1];
        dlgRef[0] = GlassControls.showDialog(app, "Question Palette", "Select any number to jump", sheet -> {
            LinearLayout legend = app.card(sheet, 10, 14);
            LinearLayout lr1 = app.rowLayout();
            addLegendItem(app, lr1, "Answered (" + fcAns + ")", app.POS);
            addLegendItem(app, lr1, "Not Answered (" + fcNotAns + ")", app.NEG);
            legend.addView(lr1);
            app.space(legend, 6);
            LinearLayout lr2 = app.rowLayout();
            addLegendItem(app, lr2, "Marked for Review (" + fcMk + ")", app.REV);
            addLegendItem(app, lr2, "Answered & Marked (" + fcAnsMk + ")", app.REV);
            legend.addView(lr2);
            app.space(legend, 6);
            LinearLayout lr3 = app.rowLayout();
            addLegendItem(app, lr3, "Not Visited (" + fcNotVis + ")", app.MUTED);
            legend.addView(lr3);
            app.space(sheet, 10);

            LinearLayout root = app.column();
            int cols = 5;
            LinearLayout gridRow = null;
            for (int i = 0; i < drill.rows.length(); i++) {
                final int target = i;
                if (i % cols == 0) {
                    gridRow = app.rowLayout();
                    LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
                    if (i > 0) lp.topMargin = dp(app, 8);
                    root.addView(gridRow, lp);
                } else {
                    app.spaceRow(gridRow, 8);
                }
                boolean ans = drill.answers[i] >= 0;
                boolean mk = drill.marked[i];
                boolean vis = drill.visited[i];
                int fill = (ans && mk) ? app.REV : ans ? app.POS : mk ? app.REV_SOFT : vis ? app.NEG_SOFT : app.PAPER;
                int border = i == drill.position ? app.INK : (ans && mk) || mk ? app.REV : ans ? app.POS : vis ? app.NEG : app.LINE;
                int txt = (ans && mk) || ans ? app.WHITE : mk ? app.REV : vis ? app.NEG : app.MUTED;

                TextView cell = app.mono(String.valueOf(i + 1), 13, txt, true);
                cell.setGravity(Gravity.CENTER);
                cell.setMinHeight(dp(app, 44));
                cell.setBackground(LiquidGlass.tintedGlassDrawable(app, fill, border, 12));
                LiquidGlass.attachPressSwell(cell, true, () -> {
                    drill.position = target;
                    if (dlgRef[0] != null) dlgRef[0].dismiss();
                    onRedraw.run();
                });
                gridRow.addView(cell, new LinearLayout.LayoutParams(0, dp(app, 44), 1));
            }
            sheet.addView(root, new LinearLayout.LayoutParams(-1, -2));
        }, footer -> {
            app.button(footer, "Finish & Submit Test", true, () -> {
                if (dlgRef[0] != null) dlgRef[0].dismiss();
                onFinishConfirm.run();
            });
            app.button(footer, "Close", false, () -> {
                if (dlgRef[0] != null) dlgRef[0].dismiss();
            });
        });
    }

    private static void addLegendItem(MainActivity app, LinearLayout row, String label, int col) {
        LinearLayout cell = app.rowLayout();
        cell.setGravity(Gravity.CENTER_VERTICAL);
        View dot = new View(app);
        dot.setBackground(app.bg(col, 6));
        cell.addView(dot, dp(app, 10), dp(app, 10));
        app.spaceRow(cell, 6);
        TextView t = app.mono(label, 11, app.MUTED, false);
        cell.addView(t);
        row.addView(cell, new LinearLayout.LayoutParams(0, -2, 1));
    }

    static void renderResult(MainActivity app, String title, JSONArray questions, int[] answers, JSONObject summary,
                             boolean saved, boolean showSaveAction, Markwon markdown, Runnable onSave) {
        LinearLayout ledger = app.card(app.body, 16, 14);
        LinearLayout head = app.rowLayout();
        LinearLayout titleCol = app.column();
        titleCol.addView(app.text("Test Summary", 12, app.MUTED, false));
        titleCol.addView(app.text(title, 17, app.INK, true));
        head.addView(titleCol, new LinearLayout.LayoutParams(0, -2, 1));
        long sec = summary.optLong("time_taken_sec", 0);
        head.addView(app.pill(formatTime(sec), app.INK, app.elevated, app.LINE));
        ledger.addView(head);
        app.space(ledger, 12);
        app.divider(ledger);
        app.space(ledger, 12);

        int correctCount = 0, wrongCount = 0;
        for (int i = 0; i < questions.length(); i++) {
            int sel = i < answers.length ? answers[i] : -1;
            int corr = questions.optJSONObject(i).optInt("correct_index", -1);
            if (sel >= 0) { if (sel == corr) correctCount++; else wrongCount++; }
        }

        LinearLayout stats1 = app.rowLayout();
        addStat(app, stats1, "Score", summary.optInt("score") + " / " + summary.optInt("max_score"), app.BLUE);
        app.spaceRow(stats1, 12);
        addStat(app, stats1, "Accuracy", summary.optInt("accuracy") + "%", app.INK);
        ledger.addView(stats1);
        app.space(ledger, 10);

        LinearLayout stats2 = app.rowLayout();
        addStat(app, stats2, "Correct / Wrong", correctCount + " / " + wrongCount, app.POS);
        app.spaceRow(stats2, 12);
        addStat(app, stats2, "Negative lost", "-" + wrongCount, app.NEG);
        ledger.addView(stats2);

        if (showSaveAction) {
            if (!saved) {
                app.space(app.body, 8);
                LiquidGlass.ActionButton saveBtn = new LiquidGlass.ActionButton(
                        app,
                        "Save attempt to my account",
                        "Saving attempt…",
                        "Saved to your AIR account.",
                        "Retry save",
                        true,
                        btn -> onSave.run());
                app.body.addView(saveBtn, new LinearLayout.LayoutParams(-1, -2));
            } else {
                app.space(app.body, 8);
                app.label(app.body, "Saved to your AIR account.");
            }
        }

        app.heading(app.body, "Answer review");
        final boolean[] onlyWrong = {false};
        LinearLayout filterWrap = app.column();
        app.body.addView(filterWrap);
        LinearLayout listWrap = app.column();
        app.body.addView(listWrap);

        Runnable[] drawList = new Runnable[1];
        drawList[0] = () -> {
            filterWrap.removeAllViews();
            listWrap.removeAllViews();
            app.segmentedTabs(filterWrap, new String[]{"All (" + questions.length() + ")", "Wrong & skipped"}, onlyWrong[0] ? 1 : 0, idx -> {
                onlyWrong[0] = idx == 1;
                drawList[0].run();
            });
            for (int i = 0; i < questions.length(); i++) {
                JSONObject q = questions.optJSONObject(i);
                if (q == null) continue;
                int sel = i < answers.length ? answers[i] : -1;
                int corr = q.optInt("correct_index", -1);
                if (onlyWrong[0] && sel == corr) continue;

                LinearLayout rc = app.card(listWrap, 14, 12);
                LinearLayout top = app.rowLayout();
                top.addView(app.mono("Question " + (i + 1), 13, app.INK, true), new LinearLayout.LayoutParams(0, -2, 1));
                String status = sel < 0 ? "Unattempted (0)" : sel == corr ? "Correct (+4)" : "Wrong (-1)";
                int sFg = sel < 0 ? app.MUTED : sel == corr ? app.POS : app.NEG;
                int sBg = sel < 0 ? app.elevated : sel == corr ? app.POS_SOFT : app.NEG_SOFT;
                top.addView(app.pill(status, sFg, sBg, sFg));
                rc.addView(top);
                app.space(rc, 6);

                TextView qTxt = app.text("", 15, app.INK, true);
                markdown.setMarkdown(qTxt, MathFormat.formatMarkdown(q.optString("question_text")));
                rc.addView(qTxt);
                app.space(rc, 6);

                JSONArray opts = q.optJSONArray("options");
                if (opts != null && corr >= 0 && corr < opts.length()) {
                    String cLbl = corr < OPTION_LETTERS.length ? OPTION_LETTERS[corr] : String.valueOf(corr + 1);
                    rc.addView(app.text("Correct (" + cLbl + "): " + MathFormat.formatPlain(opts.optString(corr)), 14, app.POS, true));
                    if (sel >= 0 && sel != corr && sel < opts.length()) {
                        String yLbl = sel < OPTION_LETTERS.length ? OPTION_LETTERS[sel] : String.valueOf(sel + 1);
                        rc.addView(app.text("Your answer (" + yLbl + "): " + MathFormat.formatPlain(opts.optString(sel)), 14, app.NEG, true));
                    }
                }
                String expl = q.optString("explanation", "").trim();
                if (!expl.isEmpty()) {
                    app.space(rc, 8);
                    LinearLayout expBox = app.card(rc, 10, 8);
                    expBox.setBackground(app.strokeBg(app.elevated, app.LINE, 8));
                    expBox.addView(app.text("NCERT Explanation", 12, app.BLUE, true));
                    app.space(expBox, 4);
                    TextView exp = app.text("", 14, app.INK, false);
                    markdown.setMarkdown(exp, MathFormat.formatMarkdown(expl));
                    expBox.addView(exp);
                }
            }
            if (listWrap.getChildCount() == 0) {
                app.label(listWrap, "No wrong or unattempted questions");
            }
        };
        drawList[0].run();
    }

    private static void addStat(MainActivity app, LinearLayout row, String label, String val, int valColor) {
        LinearLayout cell = app.column();
        cell.addView(app.text(label, 12, app.MUTED, false));
        cell.addView(app.mono(val, 19, valColor, true));
        row.addView(cell, new LinearLayout.LayoutParams(0, -2, 1));
    }

    private static int dp(MainActivity app, float v) { return app.dp(v); }
}
