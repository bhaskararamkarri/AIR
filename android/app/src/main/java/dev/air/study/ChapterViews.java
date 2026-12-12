package dev.air.study;

import android.graphics.Color;
import android.graphics.Typeface;
import android.text.Layout;
import android.text.SpannableStringBuilder;
import android.text.Spanned;
import android.text.TextPaint;
import android.text.method.LinkMovementMethod;
import android.text.style.BackgroundColorSpan;
import android.text.style.ClickableSpan;
import android.text.style.ForegroundColorSpan;
import android.text.style.StyleSpan;
import android.text.style.URLSpan;
import android.view.Gravity;
import android.view.View;
import android.widget.AdapterView;
import android.widget.ArrayAdapter;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.Spinner;
import android.widget.TextView;
import androidx.core.graphics.ColorUtils;
import io.noties.markwon.Markwon;
import io.noties.markwon.core.spans.CodeSpan;
import io.noties.markwon.core.spans.HeadingSpan;
import io.noties.markwon.core.spans.StrongEmphasisSpan;
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.json.*;

final class ChapterViews {
    private static final Pattern HEADING_LINE = Pattern.compile("^(#{1,6})\\s+(.+?)\\s*$");
    private static final Pattern MARKER = Pattern.compile("<!--\\s*(lesson|topic):([a-z0-9-]+)(?:\\s*\\|\\s*([^>]*?))?\\s*-->", Pattern.CASE_INSENSITIVE);
    private static final Pattern BOLD_LEAD = Pattern.compile("^(?:[-*+]|\\d+[.)])\\s+\\*\\*([^*\\n]+?)\\*\\*(.*)$");

    private ChapterViews() {}

    static final class LessonSection {
        final String id, title, body;
        final List<String> topics = new ArrayList<>();
        LessonSection(String id, String title, String body) {
            this.id = id;
            this.title = title;
            this.body = body;
        }
    }

    private static String cleanHeadingLabel(String raw) {
        String label = MARKER.matcher(raw).replaceAll("");
        return label.replaceAll("^\\s*\\d+[.)]\\s+", "").trim();
    }

    private static String stripFirstHeadingIfOnlyTitle(String sectionMd, boolean keepHeadingLine) {
        if (keepHeadingLine) return sectionMd;
        int nl = sectionMd.indexOf('\n');
        return nl < 0 ? "" : sectionMd.substring(nl + 1).replaceFirst("^\\n+", "");
    }

    static List<LessonSection> parseLessons(JSONObject chapter, String rawMarkdown) {
        List<LessonSection> out = new ArrayList<>();
        String md = rawMarkdown == null ? "" : rawMarkdown.replace("\r\n", "\n");
        String slug = chapter == null ? "" : chapter.optString("slug");
        JSONArray catalogLessons = chapter == null ? null : chapter.optJSONArray("lessons");

        if (!md.trim().isEmpty()) {
            String[] lines = md.split("\n", -1);
            List<int[]> headings = new ArrayList<>(); // [lineIndex, depth]
            boolean inFence = false;
            for (int i = 0; i < lines.length; i++) {
                String trimmed = lines[i].trim();
                if (trimmed.startsWith("```")) { inFence = !inFence; continue; }
                if (inFence) continue;
                Matcher hm = HEADING_LINE.matcher(trimmed);
                if (hm.matches()) headings.add(new int[]{i, hm.group(1).length()});
            }

            if (headings.isEmpty()) {
                LessonSection single = new LessonSection("chapter-notes", "Chapter notes", md);
                extractTopics(lines, 0, lines.length, 0, slug, single.topics);
                out.add(single);
                return out;
            }

            boolean hasH2 = false;
            for (int[] h : headings) if (h[1] == 2) { hasH2 = true; break; }
            int targetDepth = hasH2 ? 2 : headings.get(0)[1];

            List<Integer> sectionStarts = new ArrayList<>();
            for (int[] h : headings) if (h[1] == targetDepth) sectionStarts.add(h[0]);

            for (int s = 0; s < sectionStarts.size(); s++) {
                int headingLine = sectionStarts.get(s);
                int endLine = s + 1 < sectionStarts.size() ? sectionStarts.get(s + 1) : lines.length;
                int contentStart = headingLine + 1;
                if (s == 0 && headingLine > 0) {
                    // Preserve any real intro prose above first H2, skipping bare H1 chapter title line
                    StringBuilder preamble = new StringBuilder();
                    for (int p = 0; p < headingLine; p++) {
                        String pt = lines[p].trim();
                        if (!pt.isEmpty() && !HEADING_LINE.matcher(pt).matches()) {
                            preamble.append(lines[p]).append('\n');
                        }
                    }
                    StringBuilder body = new StringBuilder(preamble);
                    for (int k = contentStart; k < endLine; k++) {
                        body.append(lines[k]).append(k + 1 < endLine ? "\n" : "");
                    }
                    String headingRaw = lines[headingLine].trim().replaceFirst("^#+\\s+", "");
                    Matcher tag = MARKER.matcher(headingRaw);
                    String title = tag.find() && tag.group(3) != null && !tag.group(3).trim().isEmpty()
                            ? tag.group(3).trim() : cleanHeadingLabel(headingRaw);
                    if (title.isEmpty()) title = "Lesson " + (s + 1);
                    String id = tag.reset().find() ? tag.group(2) : "lesson-" + (s + 1);
                    LessonSection sec = new LessonSection(id, title, body.toString());
                    extractTopics(lines, headingLine + 1, endLine, targetDepth, slug, sec.topics);
                    if (sec.topics.isEmpty()) copyCatalogTopics(catalogLessons, s, sec.topics);
                    out.add(sec);
                } else {
                    String headingRaw = lines[headingLine].trim().replaceFirst("^#+\\s+", "");
                    Matcher tag = MARKER.matcher(headingRaw);
                    String title = tag.find() && tag.group(3) != null && !tag.group(3).trim().isEmpty()
                            ? tag.group(3).trim() : cleanHeadingLabel(headingRaw);
                    if (title.isEmpty()) title = "Lesson " + (s + 1);
                    String id = tag.reset().find() ? tag.group(2) : "lesson-" + (s + 1);
                    StringBuilder body = new StringBuilder();
                    for (int k = contentStart; k < endLine; k++) {
                        body.append(lines[k]).append(k + 1 < endLine ? "\n" : "");
                    }
                    LessonSection sec = new LessonSection(id, title, body.toString());
                    extractTopics(lines, contentStart, endLine, targetDepth, slug, sec.topics);
                    if (sec.topics.isEmpty()) copyCatalogTopics(catalogLessons, s, sec.topics);
                    out.add(sec);
                }
            }
            return out;
        }

        if (catalogLessons != null) {
            for (int i = 0; i < catalogLessons.length(); i++) {
                JSONObject l = catalogLessons.optJSONObject(i);
                if (l == null) continue;
                LessonSection sec = new LessonSection(l.optString("id", "lesson-" + (i + 1)), l.optString("label"), "");
                copyCatalogTopics(catalogLessons, i, sec.topics);
                out.add(sec);
            }
        }
        return out;
    }

    private static void copyCatalogTopics(JSONArray catalogLessons, int idx, List<String> out) {
        if (catalogLessons == null || idx < 0 || idx >= catalogLessons.length()) return;
        JSONObject catL = catalogLessons.optJSONObject(idx);
        if (catL == null) return;
        JSONArray topics = catL.optJSONArray("topics");
        if (topics == null) return;
        for (int t = 0; t < topics.length(); t++) {
            JSONObject top = topics.optJSONObject(t);
            if (top != null && !top.optString("label").isEmpty()) out.add(top.optString("label"));
        }
    }

    private static void extractTopics(String[] lines, int start, int end, int parentDepth, String slug, List<String> topics) {
        Set<String> seen = new HashSet<>();
        boolean inFence = false;
        boolean sigFigs = "units-and-measurements".equals(slug);
        for (int i = start; i < end; i++) {
            String t = lines[i].trim();
            if (t.startsWith("```")) { inFence = !inFence; continue; }
            if (inFence || t.isEmpty()) continue;

            Matcher hm = HEADING_LINE.matcher(t);
            if (hm.matches() && hm.group(1).length() > parentDepth) {
                String raw = hm.group(2);
                Matcher tag = MARKER.matcher(raw);
                String label = tag.find() && tag.group(3) != null && !tag.group(3).trim().isEmpty()
                        ? tag.group(3).trim() : cleanHeadingLabel(raw);
                if (!label.isEmpty() && seen.add(label)) topics.add(label);
                continue;
            }

            if (t.startsWith("-") || t.startsWith("*") || t.matches("^\\d+[.)]\\s+.*")) {
                Matcher tm = MARKER.matcher(t);
                if (tm.find() && "topic".equalsIgnoreCase(tm.group(1))) {
                    String lbl = tm.group(3) != null && !tm.group(3).trim().isEmpty() ? tm.group(3).trim() : tm.group(2);
                    if (!lbl.isEmpty() && seen.add(lbl)) topics.add(lbl);
                    continue;
                }
                String stripped = t.replaceFirst("^(?:[-*+]|\\d+[.)])\\s+", "");
                if (sigFigs && stripped.startsWith("All non-zero")) {
                    if (seen.add("Counting significant digits")) topics.add("Counting significant digits");
                    continue;
                }
                if (sigFigs && stripped.startsWith("Addition/Subtraction")) {
                    if (seen.add("Rounding in addition and subtraction")) topics.add("Rounding in addition and subtraction");
                    continue;
                }
                if (sigFigs && stripped.startsWith("Multiplication/Division")) {
                    if (seen.add("Rounding in multiplication and division")) topics.add("Rounding in multiplication and division");
                    continue;
                }
                Matcher bm = BOLD_LEAD.matcher(t);
                if (bm.matches()) {
                    String rawTerm = bm.group(1).replaceAll("[:.]+$", "").trim();
                    String rest = bm.group(2).trim();
                    if (!rawTerm.isEmpty() && rawTerm.length() <= 90 && rest.length() > 2 && seen.add(rawTerm)) {
                        topics.add(rawTerm);
                    }
                }
            }
        }
    }

    static void renderHeaderAndTabs(MainActivity app, JSONObject ch, int activeTab, Runnable onBack, Runnable[] tabActions) {
        String sub = ch.optString("subject");
        int subIdx = PortalViews.subjectIndex(sub);
        app.backChip(app.body, MainActivity.name(sub) + " · Class " + ch.optInt("class_level"),
                subIdx >= 0 ? PortalViews.SUBJECT_ICONS[subIdx] : 0, app.subjectInk(subIdx), onBack);

        app.body.addView(app.text("Chapter " + ch.optInt("chapter_number"), 13, app.MUTED, false));
        TextView title = app.text(ch.optString("title"), 26, app.INK, true);
        title.setLetterSpacing(-.025f);
        app.body.addView(title);

        app.segmentedTabs(app.body, new String[]{"Contents", "Revision", "Slides", "Practice"}, activeTab, idx -> {
            if (idx >= 0 && idx < tabActions.length && tabActions[idx] != null) tabActions[idx].run();
        });
    }

    static void renderProgressSelector(MainActivity app, String chapterId, Map<String, String> progressMap) {
        String[] keys = {"unread", "reading", "revised", "mastered"};
        String[] labels = {"Unread", "Reading", "Revised", "Mastered"};
        String current = progressMap.getOrDefault(chapterId, "unread");
        int curIdx = 0;
        for (int i = 0; i < keys.length; i++) if (keys[i].equals(current)) curIdx = i;

        app.space(app.body, 14);
        LinearLayout row = app.card(app.body, 12, 12);
        row.setOrientation(LinearLayout.HORIZONTAL);
        row.setGravity(Gravity.CENTER_VERTICAL);
        row.addView(app.text("Chapter progress", 15, app.INK, true), new LinearLayout.LayoutParams(0, -2, 1));

        GlassControls.GlassSelect[] progHolder = new GlassControls.GlassSelect[1];
        final int[] lastIdx = {curIdx};
        progHolder[0] = new GlassControls.GlassSelect(app, "Chapter progress", labels, curIdx, pos -> {
            if (pos == lastIdx[0]) return;
            String next = keys[pos];
            String prev = keys[lastIdx[0]];
            lastIdx[0] = pos;
            progressMap.put(chapterId, next);
            app.runBg(() -> {
                app.api.setChapterProgress(chapterId, next);
                return true;
            }, ok -> LiquidGlass.showToast(app, "Chapter progress saved", false), err -> {
                progressMap.put(chapterId, prev);
                for (int i = 0; i < keys.length; i++) if (keys[i].equals(prev)) { lastIdx[0] = i; progHolder[0].setSelectedIndex(i); }
                LiquidGlass.showToast(app, "Progress could not be saved", true);
            });
        });
        row.addView(progHolder[0]);
    }

    static void renderContents(MainActivity app, JSONObject ch, List<LessonSection> lessons, int selectedLesson, String topicAnchor,
                               boolean[] recallState, Markwon markdown, Map<String, String> progressMap, Runnable backToAll, java.util.function.IntConsumer openLesson) {
        if (selectedLesson < 0 || selectedLesson >= lessons.size()) {
            app.heading(app.body, "Lessons");
            if (lessons.isEmpty()) {
                app.label(app.body, "Chapter notes are awaiting publication.");
            } else {
                for (int i = 0; i < lessons.size(); i++) {
                    final int pos = i;
                    LessonSection lesson = lessons.get(i);
                    app.listRow(app.body, lesson.title, "", 0, app.INK, String.format(Locale.ROOT, "%02d", i + 1),
                            false, false, () -> openLesson.accept(pos));
                }
            }
            renderProgressSelector(app, ch.optString("id"), progressMap);
            return;
        }

        LessonSection lesson = lessons.get(selectedLesson);
        app.backChip(app.body, "All lessons", 0, 0, backToAll);
        TextView h = app.text(lesson.title, 20, app.INK, true);
        app.body.addView(h);
        app.space(app.body, 8);

        final TextView noteView = app.text("", 16, app.INK, false);
        noteView.setLineSpacing(dp(app, 5), 1f);

        if (!lesson.topics.isEmpty()) {
            app.disclosure(app.body, "Topics in this lesson", false, box -> {
                for (String t : lesson.topics) {
                    app.listRow(box, t, "", 0, app.INK, "", false, false, () -> scrollToTopic(app, noteView, t));
                }
            });
        }

        String formattedMd = MathFormat.formatMarkdown(lesson.body);
        Spanned rendered = markdown.render(markdown.parse(formattedMd));
        List<int[]> recallTargets = collectRecallRanges(rendered);

        LinearLayout paper = app.card(app.body, 16, 14);
        LinearLayout recallBar = app.rowLayout();
        LinearLayout toggle = app.rowLayout();
        toggle.setPadding(dp(app, 12), dp(app, 8), dp(app, 12), dp(app, 8));
        toggle.setMinimumHeight(dp(app, 44));
        boolean recall = recallState[0];
        toggle.setBackground(recall
                ? app.strokeBg(app.ACCENT_SOFT, app.BLUE, 10)
                : LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 10, 0.72f, false));
        toggle.addView(app.glyph(recall ? R.drawable.ic_eye_off : R.drawable.ic_eye, recall ? app.BLUE : app.INK), dp(app, 17), dp(app, 17));
        app.spaceRow(toggle, 8);
        toggle.addView(app.text("Active recall", 14, recall ? app.BLUE : app.INK, true));
        recallBar.addView(toggle);
        if (recall) {
            app.spaceRow(recallBar, 10);
            recallBar.addView(app.text("Tap a hidden term to reveal it.", 12, app.MUTED, false));
        }

        if (!recallTargets.isEmpty()) {
            paper.addView(recallBar);
            app.divider(paper);
            app.space(paper, 10);
        }

        noteView.setTextIsSelectable(!recall);
        if (formattedMd.trim().isEmpty()) {
            noteView.setText("Notes for this lesson are not available yet.");
        } else if (!recall || recallTargets.isEmpty()) {
            markdown.setParsedMarkdown(noteView, rendered);
        } else {
            noteView.setText(buildRecallSpanned(app, rendered, recallTargets));
            noteView.setMovementMethod(LinkMovementMethod.getInstance());
            noteView.setHighlightColor(Color.TRANSPARENT);
        }
        paper.addView(noteView);
        if (!topicAnchor.isEmpty()) {
            noteView.post(() -> scrollToTopic(app, noteView, topicAnchor));
        }

        toggle.setFocusable(true);
        toggle.setOnClickListener(v -> {
            recallState[0] = !recallState[0];
            openLesson.accept(selectedLesson);
        });

        LinearLayout navRow = app.rowLayout();
        LinearLayout.LayoutParams navLp = new LinearLayout.LayoutParams(-1, -2);
        navLp.topMargin = dp(app, 12);
        app.body.addView(navRow, navLp);
        if (selectedLesson > 0) {
            TextView prev = app.text("‹ Previous lesson", 14, app.INK, true);
            prev.setPadding(dp(app, 12), dp(app, 10), dp(app, 12), dp(app, 10));
            prev.setBackground(app.outline(app.WHITE, 10));
            app.interactive(prev, () -> openLesson.accept(selectedLesson - 1));
            navRow.addView(prev);
        }
        navRow.addView(new View(app), new LinearLayout.LayoutParams(0, 1, 1));
        if (selectedLesson + 1 < lessons.size()) {
            TextView next = app.text("Next lesson ›", 14, app.INK, true);
            next.setPadding(dp(app, 12), dp(app, 10), dp(app, 12), dp(app, 10));
            next.setBackground(app.outline(app.WHITE, 10));
            app.interactive(next, () -> openLesson.accept(selectedLesson + 1));
            navRow.addView(next);
        }

        renderProgressSelector(app, ch.optString("id"), progressMap);
    }

    private static void scrollToTopic(MainActivity app, TextView noteView, String topicLabel) {
        CharSequence txt = noteView.getText();
        Layout layout = noteView.getLayout();
        if (txt == null || layout == null) return;
        int idx = txt.toString().toLowerCase(Locale.ROOT).indexOf(topicLabel.toLowerCase(Locale.ROOT));
        if (idx < 0) return;
        int line = layout.getLineForOffset(idx);
        int top = layout.getLineTop(line);
        View cur = noteView;
        int offsetY = 0;
        while (cur != null && cur != app.scroll) {
            offsetY += cur.getTop();
            cur = cur.getParent() instanceof View ? (View) cur.getParent() : null;
        }
        app.scroll.smoothScrollTo(0, Math.max(0, offsetY + top - dp(app, 16)));
    }

    private static List<int[]> collectRecallRanges(Spanned rendered) {
        List<int[]> targets = new ArrayList<>();
        Object[] spans = rendered.getSpans(0, rendered.length(), Object.class);
        for (Object span : spans) {
            boolean isBold = (span instanceof StrongEmphasisSpan)
                    || (span instanceof StyleSpan && ((StyleSpan) span).getStyle() == Typeface.BOLD);
            if (!isBold) continue;
            int s = rendered.getSpanStart(span);
            int e = rendered.getSpanEnd(span);
            if (s < 0 || e <= s) continue;
            if (rendered.getSpans(s, e, HeadingSpan.class).length > 0) continue;
            if (rendered.getSpans(s, e, URLSpan.class).length > 0) continue;
            if (rendered.getSpans(s, e, CodeSpan.class).length > 0) continue;
            targets.add(new int[]{s, e});
        }
        return targets;
    }

    private static Spanned buildRecallSpanned(MainActivity app, Spanned rendered, List<int[]> targets) {
        SpannableStringBuilder ssb = new SpannableStringBuilder(rendered);
        for (int[] range : targets) {
            final int s = range[0], e = range[1];
            final boolean[] revealed = {false};
            final int maskBg = ColorUtils.blendARGB(app.ACCENT_SOFT, app.BLUE, app.isDark() ? 0.36f : 0.24f);
            final int revealedBg = ColorUtils.setAlphaComponent(app.POS_SOFT, app.isDark() ? 0x90 : 0xCC);
            ssb.setSpan(new ClickableSpan() {
                @Override public void onClick(View widget) {
                    revealed[0] = !revealed[0];
                    if (widget instanceof TextView) {
                        ((TextView) widget).setText(ssb);
                        widget.invalidate();
                    }
                }
                @Override public void updateDrawState(TextPaint ds) {
                    ds.setUnderlineText(false);
                    ds.setColor(revealed[0] ? app.INK : Color.TRANSPARENT);
                    ds.bgColor = revealed[0] ? revealedBg : maskBg;
                }
            }, s, e, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
        }
        return ssb;
    }

    static void renderRevision(MainActivity app, JSONObject notes, JSONArray mindmaps, Markwon markdown) {
        app.heading(app.body, "Revision");
        boolean hasNotesRow = notes != null && notes.length() > 0;
        JSONArray capsule = notes == null ? null : notes.optJSONArray("revision_capsule");
        JSONArray traps = notes == null ? null : notes.optJSONArray("trap_lines");
        String md = notes == null ? "" : notes.optString("markdown_content", "");
        boolean hasSynopsisContent = (capsule != null && capsule.length() > 0) || (traps != null && traps.length() > 0);
        boolean showSynopsisDisclosure = hasNotesRow && (hasSynopsisContent || !md.trim().isEmpty());

        if (showSynopsisDisclosure) {
            app.disclosure(app.body, "Revision cards and common mistakes", true, box -> {
                if (!hasSynopsisContent) {
                    LinearLayout empty = app.card(box, 16, 12);
                    empty.setGravity(Gravity.CENTER);
                    empty.addView(app.text("Synopsis not published yet", 14, app.INK, true));
                    empty.addView(app.text("Add Markdown and KaTeX notes for this chapter from the Admin Dashboard", 12, app.MUTED, false));
                    return;
                }
                if (capsule != null && capsule.length() > 0) {
                    renderCapsule(app, box, capsule, markdown);
                }
                if (traps != null && traps.length() > 0) {
                    app.space(box, 12);
                    renderTraps(app, box, traps, markdown);
                }
            });
        }

        if (mindmaps != null && mindmaps.length() > 0) {
            app.disclosure(app.body, "Mind maps (" + mindmaps.length() + ")", !showSynopsisDisclosure, box -> MindmapView.render(app, box, mindmaps));
        }

        if (!showSynopsisDisclosure && (mindmaps == null || mindmaps.length() == 0)) {
            app.label(app.body, "No revision resources yet.");
        }
    }

    private static void renderCapsule(MainActivity app, LinearLayout parent, JSONArray capsule, Markwon markdown) {
        LinearLayout top = app.rowLayout();
        top.setGravity(Gravity.CENTER_VERTICAL);
        top.addView(app.text("2-Minute Revision Capsule", 15, app.INK, true), new LinearLayout.LayoutParams(0, -2, 1));
        top.addView(new LiquidGlass.BadgeView(app, capsule.length() + " facts", app.MUTED, app.elevated, app.LINE));
        parent.addView(top);

        final boolean[] deckMode = {true};
        final int[] cardIdx = {0};
        LinearLayout container = app.column();
        parent.addView(container);

        Runnable[] draw = new Runnable[1];
        draw[0] = () -> {
            container.removeAllViews();

            // Deck / All pill tabs with icons matching Web SynopsisViewer
            LinearLayout tabRow = app.rowLayout();
            tabRow.setPadding(dp(app, 3), dp(app, 3), dp(app, 3), dp(app, 3));
            tabRow.setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 20, 0.72f, false));
            LinearLayout.LayoutParams trLp = new LinearLayout.LayoutParams(-2, -2);
            trLp.topMargin = dp(app, 10);
            trLp.bottomMargin = dp(app, 4);

            addCapsuleModeBtn(app, tabRow, "Deck", R.drawable.ic_layers, deckMode[0], () -> {
                deckMode[0] = true; draw[0].run();
            });
            app.spaceRow(tabRow, 4);
            addCapsuleModeBtn(app, tabRow, "All", R.drawable.ic_grid_2x2, !deckMode[0], () -> {
                deckMode[0] = false; draw[0].run();
            });
            container.addView(tabRow, trLp);

            if (deckMode[0]) {
                int i = Math.max(0, Math.min(cardIdx[0], capsule.length() - 1));
                LinearLayout card = app.card(container, 14, 12);
                LinearLayout row = app.rowLayout();
                row.setGravity(Gravity.TOP);
                TextView badge = app.mono(String.format(Locale.ROOT, "%02d", i + 1), 12, app.BLUE, true);
                badge.setPadding(dp(app, 7), dp(app, 3), dp(app, 7), dp(app, 3));
                badge.setBackground(app.bg(app.ACCENT_SOFT, 6));
                row.addView(badge);
                app.spaceRow(row, 10);
                TextView fact = app.text("", 14, app.INK, false);
                fact.setLineSpacing(dp(app, 3), 1f);
                markdown.setMarkdown(fact, MathFormat.formatMarkdown(capsule.optString(i)));
                row.addView(fact, new LinearLayout.LayoutParams(0, -2, 1));
                card.addView(row);

                // Progress bar + grouped < 1/6 > controls matching Web
                LinearLayout controls = app.rowLayout();
                controls.setGravity(Gravity.CENTER_VERTICAL);
                LinearLayout.LayoutParams clp = new LinearLayout.LayoutParams(-1, -2);
                clp.topMargin = dp(app, 10);
                container.addView(controls, clp);

                FrameLayout track = new FrameLayout(app);
                track.setBackground(app.bg(app.elevated, 4));
                View fill = new View(app);
                fill.setBackground(app.bg(app.BLUE, 4));
                track.addView(fill, new FrameLayout.LayoutParams(0, dp(app, 4)));
                track.post(() -> {
                    int totalW = track.getWidth();
                    if (totalW > 0) {
                        fill.getLayoutParams().width = Math.max(dp(app, 6), Math.round(totalW * (i + 1f) / capsule.length()));
                        fill.requestLayout();
                    }
                });
                LinearLayout.LayoutParams trackLp = new LinearLayout.LayoutParams(0, dp(app, 4), 1);
                trackLp.rightMargin = dp(app, 12);
                controls.addView(track, trackLp);

                LinearLayout pillGrp = LiquidGlass.glassButtonGroup(app, controls, 20);

                ImageView prevBtn = app.glyph(R.drawable.ic_chevron_left, app.INK);
                prevBtn.setContentDescription("Previous capsule fact");
                prevBtn.setPadding(dp(app, 8), dp(app, 8), dp(app, 8), dp(app, 8));
                prevBtn.setAlpha(i > 0 ? 1f : 0.35f);
                if (i > 0) app.interactive(prevBtn, () -> { cardIdx[0]--; draw[0].run(); });
                pillGrp.addView(prevBtn, dp(app, 36), dp(app, 36));
                LiquidGlass.addGroupSeparator(app, pillGrp);

                TextView count = app.mono((i + 1) + "/" + capsule.length(), 12, app.MUTED, false);
                count.setGravity(Gravity.CENTER);
                count.setMinWidth(dp(app, 44));
                pillGrp.addView(count);
                LiquidGlass.addGroupSeparator(app, pillGrp);

                ImageView nextBtn = app.glyph(R.drawable.ic_chevron, app.INK);
                nextBtn.setContentDescription("Next capsule fact");
                nextBtn.setPadding(dp(app, 8), dp(app, 8), dp(app, 8), dp(app, 8));
                nextBtn.setAlpha(i + 1 < capsule.length() ? 1f : 0.35f);
                if (i + 1 < capsule.length()) app.interactive(nextBtn, () -> { cardIdx[0]++; draw[0].run(); });
                pillGrp.addView(nextBtn, dp(app, 36), dp(app, 36));
            } else {
                for (int i = 0; i < capsule.length(); i++) {
                    LinearLayout item = app.card(container, 12, 10);
                    LinearLayout r = app.rowLayout();
                    r.setGravity(Gravity.TOP);
                    r.addView(app.mono(String.format(Locale.ROOT, "%02d", i + 1), 12, app.BLUE, true));
                    app.spaceRow(r, 10);
                    TextView fact = app.text("", 14, app.INK, false);
                    markdown.setMarkdown(fact, MathFormat.formatMarkdown(capsule.optString(i)));
                    r.addView(fact, new LinearLayout.LayoutParams(0, -2, 1));
                    item.addView(r);
                }
            }
        };
        draw[0].run();
    }

    private static void addCapsuleModeBtn(MainActivity app, LinearLayout parent, String label, int iconRes, boolean active, Runnable click) {
        LinearLayout btn = app.rowLayout();
        btn.setGravity(Gravity.CENTER);
        btn.setMinimumHeight(dp(app, 36));
        btn.setPadding(dp(app, 12), dp(app, 6), dp(app, 12), dp(app, 6));
        btn.setBackground(active ? LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 16, 0.78f, false) : null);
        btn.addView(app.glyph(iconRes, active ? app.INK : app.MUTED), dp(app, 15), dp(app, 15));
        app.spaceRow(btn, 6);
        btn.addView(app.text(label, 13, active ? app.INK : app.MUTED, active));
        app.interactive(btn, click);
        parent.addView(btn);
    }

    private static void renderTraps(MainActivity app, LinearLayout parent, JSONArray traps, Markwon markdown) {
        LinearLayout outer = app.rowLayout();
        outer.setBackground(LiquidGlass.surfaceDrawable(app, app.mode, app.WHITE, app.LINE, 12, 0.72f, false));
        LinearLayout.LayoutParams olp = new LinearLayout.LayoutParams(-1, -2);
        olp.topMargin = dp(app, 8);

        View stripe = new View(app);
        stripe.setBackgroundColor(app.WARN);
        outer.addView(stripe, new LinearLayout.LayoutParams(dp(app, 3), -1));

        LinearLayout card = app.column();
        card.setPadding(dp(app, 14), dp(app, 12), dp(app, 14), dp(app, 12));
        outer.addView(card, new LinearLayout.LayoutParams(0, -2, 1));
        parent.addView(outer, olp);

        LinearLayout head = app.rowLayout();
        head.setMinimumHeight(dp(app, 40));
        head.addView(app.glyph(R.drawable.ic_alert, app.WARN), dp(app, 18), dp(app, 18));
        app.spaceRow(head, 8);
        head.addView(app.text("Top " + traps.length() + " NCERT Trap Lines", 15, app.INK, true), new LinearLayout.LayoutParams(0, -2, 1));
        TextView chev = app.text("⌃", 15, app.MUTED, true);
        head.addView(chev);
        card.addView(head);

        LinearLayout list = app.column();
        for (int i = 0; i < traps.length(); i++) {
            app.divider(list);
            LinearLayout r = app.rowLayout();
            r.setGravity(Gravity.TOP);
            r.setPadding(0, dp(app, 8), 0, dp(app, 8));
            r.addView(app.mono(String.format(Locale.ROOT, "%02d", i + 1), 12, app.WARN, true));
            app.spaceRow(r, 10);
            TextView line = app.text("", 14, app.INK, false);
            markdown.setMarkdown(line, MathFormat.formatMarkdown(traps.optString(i)));
            r.addView(line, new LinearLayout.LayoutParams(0, -2, 1));
            list.addView(r);
        }
        card.addView(list);

        final boolean[] open = {true};
        app.interactive(head, () -> {
            open[0] = !open[0];
            list.setVisibility(open[0] ? View.VISIBLE : View.GONE);
            chev.setText(open[0] ? "⌃" : "⌄");
        });
    }

    static void renderPracticeSetup(MainActivity app, JSONObject ch, JSONArray allQuestions, Integer fixedYear, java.util.function.Consumer<DrillConfig> onStart) {
        app.heading(app.body, "Practice setup");
        app.label(app.body, ch.optString("title"));
        app.space(app.body, 8);

        TreeSet<Integer> yearSet = new TreeSet<>(Collections.reverseOrder());
        for (int i = 0; i < allQuestions.length(); i++) {
            JSONObject q = allQuestions.optJSONObject(i);
            if (q != null && q.optInt("pyq_year") > 0) yearSet.add(q.optInt("pyq_year"));
        }
        List<String> yearLabels = new ArrayList<>();
        List<Integer> yearValues = new ArrayList<>();
        yearLabels.add("All years"); yearValues.add(0);
        for (Integer y : yearSet) { yearLabels.add(String.valueOf(y)); yearValues.add(y); }

        String[] diffLabels = {"All difficulties", "Easy", "Medium", "Hard"};
        String[] diffValues = {"", "easy", "medium", "hard"};

        final int[] selYear = {fixedYear != null && fixedYear > 0 ? fixedYear : 0};
        final String[] selDiff = {""};
        final boolean[] instant = {app.getSharedPreferences("study_prefs", android.content.Context.MODE_PRIVATE).getBoolean("default_instant", true)};

        final GlassControls.GlassSelect[] yearSelectRef = new GlassControls.GlassSelect[1];
        final GlassControls.GlassSelect[] diffSelectRef = new GlassControls.GlassSelect[1];
        final Runnable[] refreshRef = new Runnable[1];

        app.space(app.body, 8);
        app.body.addView(app.text("Paper year", 13, app.MUTED, true));
        app.space(app.body, 6);
        int initYearPos = Math.max(0, yearValues.indexOf(selYear[0]));
        if (fixedYear != null && fixedYear > 0) {
            LinearLayout lockedYear = app.card(app.body, 12, 14);
            lockedYear.addView(app.text(String.valueOf(fixedYear), 14, app.INK, true));
        } else {
            yearSelectRef[0] = new GlassControls.GlassSelect(app, "Paper year", yearLabels.toArray(new String[0]), initYearPos, pos -> {
                selYear[0] = yearValues.get(pos);
                if (refreshRef[0] != null) refreshRef[0].run();
            });
            app.body.addView(yearSelectRef[0], new LinearLayout.LayoutParams(-1, -2));
        }

        app.space(app.body, 10);
        app.body.addView(app.text("Difficulty", 13, app.MUTED, true));
        app.space(app.body, 6);
        diffSelectRef[0] = new GlassControls.GlassSelect(app, "Difficulty", diffLabels, 0, pos -> {
            selDiff[0] = diffValues[pos];
            if (refreshRef[0] != null) refreshRef[0].run();
        });
        app.body.addView(diffSelectRef[0], new LinearLayout.LayoutParams(-1, -2));

        app.space(app.body, 12);
        GlassControls.switchRow(app, app.body, "Show explanations after each answer",
                "Display NCERT solution card immediately after selecting an option",
                instant[0], checked -> instant[0] = checked);

        LinearLayout summaryRow = app.rowLayout();
        summaryRow.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout.LayoutParams slp = new LinearLayout.LayoutParams(-1, -2);
        slp.topMargin = dp(app, 12);
        app.body.addView(summaryRow, slp);
        TextView summaryText = app.mono("", 14, app.INK, false);
        summaryRow.addView(summaryText, new LinearLayout.LayoutParams(0, -2, 1));
        TextView scorePill = app.pill("+4 / −1", app.MUTED, app.WHITE, app.LINE);
        scorePill.setPadding(dp(app, 14), dp(app, 8), dp(app, 14), dp(app, 8));
        app.interactive(scorePill, () -> GlassControls.showPopover(app, "Practice scoring", "Correct: +4\nIncorrect: −1\nUnanswered: 0"));
        summaryRow.addView(scorePill);

        LinearLayout actionSlot = app.column();
        app.body.addView(actionSlot);

        refreshRef[0] = () -> {
            JSONArray filtered = new JSONArray();
            for (int i = 0; i < allQuestions.length(); i++) {
                JSONObject q = allQuestions.optJSONObject(i);
                if (q == null) continue;
                if (selYear[0] > 0 && q.optInt("pyq_year") != selYear[0]) continue;
                if (!selDiff[0].isEmpty() && !selDiff[0].equalsIgnoreCase(q.optString("difficulty"))) continue;
                filtered.put(q);
            }
            summaryText.setText(filtered.length() + " questions · " + filtered.length() + " min");
            actionSlot.removeAllViews();
            if (filtered.length() > 0) {
                app.button(actionSlot, "Start practice", true, () -> onStart.accept(new DrillConfig(filtered, instant[0])));
            } else {
                app.space(actionSlot, 8);
                app.label(actionSlot, "No questions match these filters.");
                app.button(actionSlot, "Clear filters", false, () -> {
                    selDiff[0] = "";
                    diffSelectRef[0].setSelectedIndex(0);
                    if (fixedYear == null || fixedYear <= 0) {
                        selYear[0] = 0;
                        if (yearSelectRef[0] != null) yearSelectRef[0].setSelectedIndex(0);
                    }
                    refreshRef[0].run();
                });
            }
        };
        refreshRef[0].run();
    }

    static final class DrillConfig {
        final JSONArray questions;
        final boolean instant;
        DrillConfig(JSONArray questions, boolean instant) {
            this.questions = questions;
            this.instant = instant;
        }
    }

    private static int dp(MainActivity app, float v) { return app.dp(v); }
}
