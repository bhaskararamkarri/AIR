package dev.air.study;

import android.os.Looper;
import android.view.View;
import android.view.ViewGroup;
import android.widget.EditText;
import android.widget.TextView;
import org.json.JSONArray;
import org.json.JSONObject;
import org.junit.*;
import org.junit.runner.RunWith;
import org.robolectric.*;
import org.robolectric.android.controller.ActivityController;
import org.robolectric.annotation.Config;
import org.robolectric.shadows.ShadowAlertDialog;
import static org.junit.Assert.*;

@RunWith(RobolectricTestRunner.class)
@Config(sdk = 34)
public class StudyScreenTest {
    private ActivityController<MainActivity> controller;
    private MainActivity app;
    private static final String ID = "11111111-1111-4111-8111-111111111101";

    @Before public void start() {
        controller = Robolectric.buildActivity(MainActivity.class).setup();
        app = controller.get();
    }
    @After public void stop() { controller.pause().stop().destroy(); }

    private TextView find(View view, String label) {
        if (view instanceof TextView && !(view instanceof EditText)
                && ((TextView) view).getText().toString().trim().equals(label)) return (TextView) view;
        if (view instanceof ViewGroup) {
            ViewGroup group = (ViewGroup) view;
            for (int i = 0; i < group.getChildCount(); i++) {
                TextView node = find(group.getChildAt(i), label);
                if (node != null) return node;
            }
        }
        return null;
    }

    private EditText findEdit(View view) {
        if (view instanceof EditText) return (EditText) view;
        if (view instanceof ViewGroup) {
            ViewGroup group = (ViewGroup) view;
            for (int i = 0; i < group.getChildCount(); i++) {
                EditText found = findEdit(group.getChildAt(i));
                if (found != null) return found;
            }
        }
        return null;
    }

    private TextView waitFor(String label) throws Exception {
        for (int i = 0; i < 100; i++) {
            Shadows.shadowOf(Looper.getMainLooper()).idle();
            TextView view = find(app.page, label);
            if (view != null) return view;
            Thread.sleep(20);
        }
        throw new AssertionError("Missing " + label);
    }

    private void click(String label) throws Exception {
        View view = waitFor(label);
        while (!view.isClickable()) view = (View) view.getParent();
        view.performClick();
    }

    @Test public void signedOutCanChoosePhoneAndReturnToPassword() throws Exception {
        waitFor("Sign in to your study desk");
        click("Phone OTP");
        click("Send SMS code");
        EditText phone = findEdit(app.body);
        assertNotNull(phone);
        assertNotNull(phone.getError());
        click("Email");
        waitFor("Sign in");
    }

    @Test public void googleReturnsOnlyToTheRegisteredCallbackWithSingleUseProof() throws Exception {
        waitFor("Continue with Google");
        GoogleLogin google = new GoogleLogin(app);
        android.net.Uri url = google.start();
        assertEquals("google", url.getQueryParameter("provider"));
        assertEquals(GoogleLogin.CALLBACK, url.getQueryParameter("redirect_to"));
        assertTrue(GoogleLogin.matches(android.net.Uri.parse(GoogleLogin.CALLBACK + "?code=example")));
        assertFalse(GoogleLogin.matches(android.net.Uri.parse("dev.air.study://other/callback?code=example")));
        String verifier = new GoogleLogin(app).consume();
        assertNotNull(verifier);
        byte[] digest = java.security.MessageDigest.getInstance("SHA-256").digest(verifier.getBytes(java.nio.charset.StandardCharsets.US_ASCII));
        assertEquals(java.util.Base64.getUrlEncoder().withoutPadding().encodeToString(digest), url.getQueryParameter("code_challenge"));
        assertNull(google.consume());
    }

    @Test public void practiceUsesChosenChapterAndReturnsItsScore() throws Exception {
        waitFor("Sign in to your study desk");
        final JSONObject[] saved = {null};
        app.api = new AirApi(app) {
            @Override JSONObject notes(String id) throws Exception {
                return new JSONObject().put("markdown_content", "## Units of length\nThe SI unit is the **metre**.");
            }
            @Override JSONArray questions(String id) throws Exception {
                assertEquals(ID, id);
                return new JSONArray().put(new JSONObject().put("id", ID).put("question_text", "Which is a unit of length?")
                        .put("options", new JSONArray("[\"Metre\",\"Second\",\"Ampere\",\"Kelvin\"]")).put("correct_index", 0));
            }
            @Override void save(JSONObject attempt) { saved[0] = attempt; }
        };
        JSONObject chapter = new JSONObject().put("id", ID).put("subject", "physics").put("title", "Units and Measurements")
                .put("class_level", 11).put("chapter_number", 1).put("has_synopsis", true).put("question_count", 1);
        app.catalog = new JSONArray().put(chapter);
        app.home();
        click("Physics");
        click("Class 12 (0)");
        waitFor("No chapters match these filters.");
        click("Class 11 (1)");
        click("Units and Measurements");
        click("Units of length");
        waitFor("Active recall");
        click("Practice");
        click("Start practice");
        click("Metre");
        waitFor("NCERT Explanation (Correct: Option A)");
        click("Finish");
        android.app.Dialog dialog = org.robolectric.shadows.ShadowDialog.getLatestDialog();
        assertNotNull(dialog);
        TextView confirm = find(dialog.getWindow().getDecorView(), "Confirm Submit");
        assertNotNull(confirm);
        confirm.performClick();
        waitFor("4 / 4");
        click("Save attempt to my account");
        waitFor("Saved to your AIR account.");
        assertEquals(100, saved[0].getInt("accuracy"));
        assertEquals(0, saved[0].getJSONObject("responses").getJSONObject(ID).getInt("selected_index"));
    }

    @Test public void homeSearchAndDockUseThePublishedCatalog() throws Exception {
        waitFor("Sign in to your study desk");
        JSONObject row = new JSONObject().put("id", ID).put("title", "Units and Measurements")
                .put("subject", "physics").put("chapter_number", 1).put("class_level", 11)
                .put("years", new JSONObject().put("2025", 3));
        app.catalog = new JSONArray().put(row);
        app.home();
        EditText search = findEdit(app.body);
        assertNotNull(search);
        search.setText("Units");
        waitFor("Units and Measurements");
        search.setText("");
        waitFor("Subjects");
        app.navigate("Exams");
        click("Previous-year papers");
        click("NEET 2025");
        waitFor("Partial paper");
        waitFor("3 available questions");
        click("Practise available questions");
        waitFor("Questions from NEET 2025");
        click("Physics");
        waitFor("Units and Measurements");
        app.navigate("Study");
        waitFor("Subjects");
        app.navigate("Home");
        waitFor("Study library");
    }

    @Test public void fullPyqUsesThreeHoursAndDisablesInstantExplanations() throws Exception {
        JSONArray rows = new JSONArray().put(new JSONObject().put("id", "q1").put("correct_index", 0));
        Drill full = new Drill("2025", rows, true, "full_pyq");
        assertEquals("full_pyq", full.mode);
        assertFalse(full.instant);
        assertEquals(180L * 60L, full.durationSec);
        assertEquals("full_pyq", full.result().getString("mode"));
    }

    @Test public void contentsAndRevisionMatchWebStructureMathAndMindmaps() throws Exception {
        waitFor("Sign in to your study desk");
        app.api = new AirApi(app) {
            @Override JSONObject notes(String id) throws Exception {
                return new JSONObject()
                        .put("markdown_content", "# The Living World\n## 1. Diversity & Binomial Nomenclature\n- **Biodiversity:** Species range is **$1.7-1.8$** million and $\\alpha \\to \\beta$.")
                        .put("revision_capsule", new JSONArray("[\"Fact one with $n$\",\"Fact two\"]"))
                        .put("trap_lines", new JSONArray("[\"Trap one about $x^2$\"]"));
            }
            @Override JSONArray mindmaps(String id) throws Exception {
                return new JSONArray().put(new JSONObject()
                        .put("id", "m1").put("title", "Taxonomic Hierarchy").put("type", "mermaid")
                        .put("code_or_json", "flowchart TD\n  A[\"Kingdom\"] --> B[\"Species\"]"));
            }
        };
        JSONObject ch = new JSONObject().put("id", ID).put("subject", "botany")
                .put("slug", "the-living-world").put("title", "The Living World")
                .put("class_level", 11).put("chapter_number", 1).put("has_synopsis", true);
        app.catalog = new JSONArray().put(ch);
        app.home();
        click("Botany");
        click("The Living World");
        waitFor("Diversity & Binomial Nomenclature");
        assertNull("H1 chapter title must not become phantom lesson 01", find(app.page, "02"));
        click("Diversity & Binomial Nomenclature");
        waitFor("Topics in this lesson");
        waitFor("Active recall");
        waitFor("Biodiversity: Species range is 1.7-1.8 million and α → β.");
        click("Active recall");
        waitFor("Tap a hidden term to reveal it.");
        TextView recalledView = waitFor("Biodiversity: Species range is 1.7-1.8 million and α → β.");
        android.text.Spanned recalledSpan = (android.text.Spanned) recalledView.getText();
        android.text.style.ClickableSpan[] spans = recalledSpan.getSpans(
                0, recalledSpan.length(), android.text.style.ClickableSpan.class);
        assertTrue("Active recall must wrap bold terms in ClickableSpan", spans.length >= 1);
        android.text.TextPaint tpHidden = new android.text.TextPaint();
        spans[0].updateDrawState(tpHidden);
        assertEquals("Active recall must hide masked terms with transparent ink", android.graphics.Color.TRANSPARENT, tpHidden.getColor());
        assertNotEquals("Active recall must show colored mask pill behind hidden text", 0, tpHidden.bgColor);
        spans[0].onClick(recalledView);
        android.text.TextPaint tpShown = new android.text.TextPaint();
        spans[0].updateDrawState(tpShown);
        assertEquals("Tapping masked term must reveal it in ink color", app.INK, tpShown.getColor());

        click("Revision");
        waitFor("2-Minute Revision Capsule");
        waitFor("2 facts");
        waitFor("1/2");
        waitFor("Top 1 NCERT Trap Lines");
        click("Mind maps (1)");
        waitFor("Taxonomic Hierarchy");
        waitFor("Mermaid diagram · Pinch or use controls to zoom");
        waitFor("Fullscreen");
    }

    @Test public void liquidGlassKitControlsWorkAcrossPracticeProfileAndSlides() throws Exception {
        waitFor("Sign in to your study desk");
        final int[] savedYear = {0};
        app.profile = new JSONObject().put("full_name", "Raju").put("role", "student").put("target_year", 2026);
        app.api = new AirApi(app) {
            @Override JSONObject notes(String id) { return new JSONObject(); }
            @Override JSONArray questions(String id) throws Exception {
                return new JSONArray().put(new JSONObject().put("id", ID).put("question_text", "SI unit of mass?")
                        .put("options", new JSONArray("[\"Kilogram\",\"Gram\",\"Newton\",\"Joule\"]")).put("correct_index", 0)
                        .put("difficulty", "easy"));
            }
            @Override JSONArray history() { return new JSONArray(); }
            @Override java.util.Map<String, String> chapterProgress() { return new java.util.HashMap<>(); }
            @Override java.util.List<String> studyDates() { return new java.util.ArrayList<>(); }
            @Override void updateTargetYear(int year) { savedYear[0] = year; }
        };
        JSONObject ch = new JSONObject().put("id", ID).put("subject", "physics").put("title", "Laws of Motion")
                .put("class_level", 11).put("chapter_number", 4).put("question_count", 1);
        app.catalog = new JSONArray().put(ch);
        app.home();
        click("Physics");
        click("Laws of Motion");
        click("Practice");
        waitFor("All difficulties");
        GlassControls.GlassSwitch sw = findViewOfType(app.page, GlassControls.GlassSwitch.class);
        assertNotNull("GlassSwitch must render in Practice setup", sw);
        assertTrue(sw.isChecked());
        click("Show explanations after each answer");
        assertFalse(sw.isChecked());

        click("+4 / −1");
        android.app.Dialog pop = org.robolectric.shadows.ShadowDialog.getLatestDialog();
        assertNotNull(pop);
        assertNotNull(find(pop.getWindow().getDecorView(), "Practice scoring"));
        find(pop.getWindow().getDecorView(), "Got it").performClick();

        click("All difficulties");
        android.app.Dialog menu = org.robolectric.shadows.ShadowDialog.getLatestDialog();
        assertNotNull(menu);
        TextView easyRow = find(menu.getWindow().getDecorView(), "Easy");
        assertNotNull(easyRow);
        View easyClick = easyRow;
        while (!easyClick.isClickable()) easyClick = (View) easyClick.getParent();
        easyClick.performClick();
        waitFor("Easy");

        LiquidGlass.BadgeView badge = new LiquidGlass.BadgeView(app, "1 / 4", app.BLUE, app.ACCENT_SOFT, app.BLUE);
        badge.setText("2 / 4");
        assertNotNull(find(badge, "2 / 4"));

        GlassControls.GlassRangeSlider slider = new GlassControls.GlassRangeSlider(app, app.mode, app.BLUE);
        slider.setMax(3);
        slider.setProgress(2);
        assertEquals(2, slider.getProgress());

        GlassControls.GlassCheckbox cb = new GlassControls.GlassCheckbox(app, "Confirm check", false, null);
        assertFalse(cb.isChecked());
        cb.performClick();
        assertTrue(cb.isChecked());

        LiquidGlass.ActionButton actBtn = new LiquidGlass.ActionButton(
                app, "Save", "Saving…", "Saved!", "Failed", true, b -> {});
        actBtn.setPending();
        assertNotNull(find(actBtn, "Saving…"));
        actBtn.setSuccess();
        assertNotNull(find(actBtn, "Saved!"));
        actBtn.setFailed();
        assertNotNull(find(actBtn, "Failed"));

        app.navigate("Profile");
        waitFor("Account settings");
        assertNotNull(find(app.page, "2026"));
        assertNotNull(find(app.page, "2027"));
        assertNotNull(find(app.page, "2028"));
        assertNotNull(find(app.page, "2029"));
        assertNull("YearReel must be replaced by 4 target year pills", findViewOfType(app.page, GlassControls.YearReel.class));
        click("2027");
        waitFor("NEET 2027");
        assertEquals(2027, savedYear[0]);
        click("Sign out");
        android.app.Dialog so = org.robolectric.shadows.ShadowDialog.getLatestDialog();
        assertNotNull(so);
        assertNotNull(findViewOfType(so.getWindow().getDecorView(), GlassControls.SlideToConfirm.class));
        find(so.getWindow().getDecorView(), "Cancel").performClick();
        Shadows.shadowOf(Looper.getMainLooper()).idle();
    }

    @Test public void studyLibraryHeaderGreetingAndAccountMenuMatchSpecification() throws Exception {
        waitFor("Sign in to your study desk");
        java.text.SimpleDateFormat fmt = new java.text.SimpleDateFormat("yyyy-MM-dd", java.util.Locale.US);
        java.util.Calendar cal = java.util.Calendar.getInstance();
        String today = fmt.format(cal.getTime());
        cal.add(java.util.Calendar.DAY_OF_YEAR, -1);
        String yesterday = fmt.format(cal.getTime());

        app.profile = new JSONObject().put("id", "u1").put("full_name", "BHASKARA RAM")
                .put("role", "student").put("target_year", 2026);
        app.api = new AirApi(app) {
            @Override String currentUserId() { return "u1"; }
            @Override JSONArray history() throws Exception {
                return new JSONArray().put(new JSONObject().put("id", "a1").put("created_at", today + "T10:00:00Z"));
            }
            @Override java.util.Map<String, String> chapterProgress() { return new java.util.HashMap<>(); }
            @Override JSONArray bookmarks() { return new JSONArray(); }
            @Override java.util.List<String> studyDates() { return java.util.Arrays.asList(today, yesterday); }
        };
        app.catalog = new JSONArray().put(new JSONObject().put("id", ID).put("subject", "physics")
                .put("title", "Units and Measurements").put("class_level", 11).put("chapter_number", 1));
        app.home();
        Shadows.shadowOf(Looper.getMainLooper()).idle();

        waitFor("Study library");
        waitFor("BHASKARA\nRAM");
        assertNull("Header search icon must be removed", findByContentDesc(app.page, "Search chapters"));
        View themeBtn = findByContentDesc(app.page, "Switch to Graphite");
        assertNotNull("Header theme toggle must sit in header capsule", themeBtn);
        assertEquals(0xFFD33431, app.BLUE);
        assertFalse(app.isDark());
        themeBtn.performClick();
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        assertEquals(1, app.mode);
        assertTrue(app.isDark());
        assertEquals(0xFFE8514D, app.BLUE);
        View oledBtn = findByContentDesc(app.page, "Switch to OLED");
        assertNotNull("Graphite mode must cycle to OLED", oledBtn);
        oledBtn.performClick();
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        assertEquals(2, app.mode);
        assertTrue(app.isDark());
        assertEquals(0xFF000000, app.PAPER);
        assertEquals(0xFFE8514D, app.BLUE);
        View lightBtn = findByContentDesc(app.page, "Switch to Light");
        assertNotNull("OLED mode must cycle back to Light", lightBtn);
        lightBtn.performClick();
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        assertEquals(0, app.mode);
        themeBtn = findByContentDesc(app.page, "Switch to Graphite");
        assertNotNull(themeBtn);
        View acctBtn = findByContentDesc(app.page, "Account menu");
        assertNotNull("Header profile avatar pill must sit in header capsule", acctBtn);
        assertSame("Theme toggle and avatar must share one unified capsule pill", themeBtn.getParent(), acctBtn.getParent());
        assertNotNull(find(acctBtn, "B"));

        waitFor("2-day streak");
        waitFor("1 exam this week");

        acctBtn.performClick();
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        android.app.Dialog acctDlg = org.robolectric.shadows.ShadowDialog.getLatestDialog();
        assertNotNull(acctDlg);
        View acctView = acctDlg.getWindow().getDecorView();
        assertNotNull(find(acctView, "Switch account"));
        assertNotNull(find(acctView, "BHASKARA RAM"));
        assertNotNull(find(acctView, "Add account"));
        assertNotNull(find(acctView, "Manage accounts"));
        TextView settingsRow = find(acctView, "Settings");
        assertNotNull(settingsRow);
        View clickSettings = settingsRow;
        while (!clickSettings.isClickable()) clickSettings = (View) clickSettings.getParent();
        clickSettings.performClick();
        Shadows.shadowOf(Looper.getMainLooper()).idle();

        assertNotNull("Dedicated Settings screen must open cleanly", find(app.page, "Settings"));
        assertNotNull(find(app.page, "Appearance"));
        assertNotNull(find(app.page, "Accent color"));
        assertNotNull(find(app.page, "Glass look"));
        assertNotNull(find(app.page, "Reading text size"));
        assertNotNull(find(app.page, "Font family"));
        assertNotNull(find(app.page, "Study & exam defaults"));
        assertNotNull(find(app.page, "Full profile & stats"));

        int defaultBlue = app.BLUE;
        View purpleSwatch = findByContentDesc(app.page, "Accent Purple");
        assertNotNull(purpleSwatch);
        purpleSwatch.performClick();
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        assertEquals(1, app.accentIdx);
        assertTrue("Selecting Purple accent must update primary key color", app.BLUE != defaultBlue);

        click("Frosted");
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        assertEquals(1, app.glassStyle);

        click("Large");
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        assertEquals(2, app.textScaleIdx);
        assertEquals(1.12f, app.textScale, 0.01f);

        click("Serif");
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        assertEquals(2, app.fontChoice);

        click("Reduce animations");
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        assertTrue(app.reduceAnim);

        click("Haptic feedback");
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        assertFalse(app.hapticsOn);

        click("Default active recall");
        click("Default instant explanations");
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        android.content.SharedPreferences studyPrefs = app.getSharedPreferences("study_prefs", android.content.Context.MODE_PRIVATE);
        assertTrue(studyPrefs.getBoolean("default_recall", false));
        assertFalse(studyPrefs.getBoolean("default_instant", true));

        click("Full profile & stats");
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        waitFor("Account settings");
        click("Account settings");
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        assertNotNull(find(app.page, "All Settings"));
        click("All Settings");
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        assertNotNull(find(app.page, "Accent color"));
        findByContentDesc(app.page, "Go back").performClick();
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        waitFor("Account settings");
        app.home();
        Shadows.shadowOf(Looper.getMainLooper()).idle();

        assertNotNull("TopEdgeFrostView must be mounted over portal content",
                findViewOfType(app.page, LiquidGlass.TopEdgeFrostView.class));
        assertNotNull(new LiquidGlass.SkeletonView(app, app.mode, app.WHITE, app.LINE, 16));
        View searchOrb = findByContentDesc(app.page, "Quick search");
        assertNotNull("Detached SearchOrb must sit beside floating dock", searchOrb);
        searchOrb.performClick();
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        assertNotNull(findEdit(app.body));
    }

    @Test public void pullToRefreshReloadsCatalogAndSignalsWithAnimatedLogo() throws Exception {
        waitFor("Sign in to your study desk");
        java.text.SimpleDateFormat fmt = new java.text.SimpleDateFormat("yyyy-MM-dd", java.util.Locale.US);
        java.util.Calendar cal = java.util.Calendar.getInstance();
        String today = fmt.format(cal.getTime());
        cal.add(java.util.Calendar.DAY_OF_YEAR, -1);
        String yesterday = fmt.format(cal.getTime());
        cal.add(java.util.Calendar.DAY_OF_YEAR, -1);
        String twoDaysAgo = fmt.format(cal.getTime());

        final int[] fetchTurn = {0};
        app.profile = new JSONObject().put("id", "u1").put("full_name", "Sanjay").put("role", "student");
        app.api = new AirApi(app) {
            @Override String currentUserId() { return "u1"; }
            @Override JSONObject profile() throws Exception {
                return new JSONObject().put("id", "u1").put("full_name", "Sanjay").put("role", "student");
            }
            @Override JSONArray catalog() throws Exception {
                fetchTurn[0]++;
                return new JSONArray().put(new JSONObject().put("id", ID).put("subject", "physics")
                        .put("title", fetchTurn[0] > 0 ? "Rotational Motion" : "Units and Measurements")
                        .put("class_level", 11).put("chapter_number", 1));
            }
            @Override java.util.Map<String, String> chapterProgress() { return new java.util.HashMap<>(); }
            @Override JSONArray bookmarks() { return new JSONArray(); }
            @Override JSONArray history() { return new JSONArray(); }
            @Override java.util.List<String> studyDates() {
                return java.util.Arrays.asList(today, yesterday, twoDaysAgo);
            }
        };
        app.catalog = new JSONArray().put(new JSONObject().put("id", ID).put("subject", "physics")
                .put("title", "Units and Measurements").put("class_level", 11).put("chapter_number", 1));
        app.home();
        Shadows.shadowOf(Looper.getMainLooper()).idle();

        assertNotNull("MarkRefreshLayout must wrap portal ScrollView",
                findViewOfType(app.page, LiquidGlass.MarkRefreshLayout.class));
        assertNotNull("Animated AIR logo view must sit inside MarkRefreshLayout",
                findViewOfType(app.refreshWrap, LiquidGlass.AirLogoMarkView.class));

        app.refreshWrap.startRefresh();
        waitFor("3-day streak");
        assertTrue("Reload must fetch updated catalog from server", fetchTurn[0] >= 1);
        app.navigate("Study");
        click("Physics");
        waitFor("Rotational Motion");
    }

    @Test public void targetYearOnboardingAndSingleFlightAccountControlsWorkCleanly() throws Exception {
        waitFor("Sign in to your study desk");
        final int[] yearCalls = {0};
        final int[] lastYear = {0};
        final String[] lastName = {""};
        final boolean[] yearSelected = {false};
        final java.util.concurrent.CountDownLatch gate = new java.util.concurrent.CountDownLatch(1);
        final boolean[] holdNextSave = {false};

        app.profile = new JSONObject().put("id", "u1").put("full_name", "Kavuri Pavan sai")
                .put("role", "student").put("target_year", 2026);
        app.api = new AirApi(app) {
            @Override String currentUserId() { return "u1"; }
            @Override String currentUserEmail() { return "kavuri@example.com"; }
            @Override boolean isTargetYearSelected() { return yearSelected[0]; }
            @Override JSONArray history() { return new JSONArray(); }
            @Override java.util.Map<String, String> chapterProgress() { return new java.util.HashMap<>(); }
            @Override java.util.List<String> studyDates() { return new java.util.ArrayList<>(); }
            @Override void updateProfile(Integer yr, String fullName) throws Exception {
                JSONObject patch = new JSONObject();
                if (yr != null) patch.put("target_year", yr);
                if (fullName != null) patch.put("full_name", fullName.trim());
                updateProfileFields(patch);
            }
            @Override void updateProfileFields(JSONObject patch) throws Exception {
                if (holdNextSave[0]) gate.await(2, java.util.concurrent.TimeUnit.SECONDS);
                if (patch.has("target_year")) {
                    yearCalls[0]++;
                    lastYear[0] = patch.optInt("target_year");
                    yearSelected[0] = true;
                }
                if (patch.has("full_name")) {
                    lastName[0] = patch.optString("full_name", "").trim();
                }
            }
            @Override void resetPassword(String email) {}
        };
        app.catalog = new JSONArray().put(new JSONObject().put("id", ID).put("subject", "physics")
                .put("title", "Units and Measurements").put("class_level", 11).put("chapter_number", 1));

        app.home();
        Shadows.shadowOf(Looper.getMainLooper()).idle();

        android.app.Dialog onboard = org.robolectric.shadows.ShadowDialog.getLatestDialog();
        assertNotNull("Post-login target year modal must appear when target_year_selected is false", onboard);
        View obView = onboard.getWindow().getDecorView();
        assertNotNull(find(obView, "Which year are you preparing for NEET-UG?"));
        assertNotNull(find(obView, "Upcoming attempt"));
        assertNotNull(find(obView, "Class 12 / Dropper"));
        assertNotNull(find(obView, "Class 11 start"));
        assertNotNull(find(obView, "Early foundation"));

        findByContentDesc(obView, "Onboarding NEET 2028").performClick();
        clickIn(obView, "Save & continue");
        waitFor("NEET 2028");
        assertEquals(2028, lastYear[0]);
        assertEquals(1, yearCalls[0]);
        assertFalse(app.needsTargetYearOnboarding());

        app.navigate("Profile");
        waitFor("Account settings");
        assertNotNull(find(app.page, "Course completion"));
        assertNotNull(find(app.page, "Subject completion"));
        assertNotNull(find(app.page, "30-Day Attendance"));
        assertNotNull(find(app.page, "Exam accuracy trend"));
        assertNotNull(findViewOfType(app.page, DashboardCharts.DonutChartView.class));
        assertNotNull(findViewOfType(app.page, DashboardCharts.AccuracyTrendView.class));
        assertNotNull(find(app.page, "Kavuri Pavan sai"));
        assertNotNull(find(app.page, "Student · kavuri@example.com"));
        assertNotNull(find(app.page, "Send password reset email"));
        assertNotNull(find(app.page, "Switch account"));

        // Rapid multi-tap must trigger only 1 in-flight request and zero stacked banners
        holdNextSave[0] = true;
        click("2029");
        click("2027");
        click("2026");
        assertTrue(app.profileSaving);
        gate.countDown();
        waitFor("NEET 2029");
        holdNextSave[0] = false;
        assertEquals(2, yearCalls[0]);
        assertEquals(2029, lastYear[0]);
        assertNull("Rapid year saves must never stack Updating banners", find(app.body, "Updating target year…"));

        // Edit profile details opens Liquid Glass dialog and syncs header/profile
        findByContentDesc(app.page, "Edit profile details").performClick();
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        android.app.Dialog editDlg = org.robolectric.shadows.ShadowDialog.getLatestDialog();
        assertNotNull(editDlg);
        View editView = editDlg.getWindow().getDecorView();
        assertNotNull(find(editView, "Edit profile details"));
        EditText nameInput = findEdit(editView);
        assertNotNull(nameInput);
        nameInput.setText("Pavan Sai K");
        clickIn(editView, "Save details");
        waitFor("Pavan Sai K");
        assertEquals("Pavan Sai K", lastName[0]);
    }

    @Test public void profileDashboardComputesCourseSubjectAttendanceAndTrendCharts() throws Exception {
        waitFor("Sign in to your study desk");
        java.text.SimpleDateFormat fmt = new java.text.SimpleDateFormat("yyyy-MM-dd", java.util.Locale.US);
        java.util.Calendar cal = java.util.Calendar.getInstance();
        String d0 = fmt.format(cal.getTime());
        cal.add(java.util.Calendar.DAY_OF_YEAR, -1);
        String d1 = fmt.format(cal.getTime());
        cal.add(java.util.Calendar.DAY_OF_YEAR, -1);
        String d2 = fmt.format(cal.getTime());

        String pId = "11111111-1111-4111-8111-111111111111";
        String cId = "11111111-1111-4111-8111-111111111112";
        String bId = "11111111-1111-4111-8111-111111111113";
        String zId = "11111111-1111-4111-8111-111111111114";

        app.profile = new JSONObject().put("id", "u1").put("full_name", "Riya Verma")
                .put("role", "student").put("target_year", 2027);
        app.catalog = new JSONArray()
                .put(new JSONObject().put("id", pId).put("subject", "physics").put("title", "Kinematics").put("class_level", 11).put("chapter_number", 3))
                .put(new JSONObject().put("id", cId).put("subject", "chemistry").put("title", "Thermodynamics").put("class_level", 11).put("chapter_number", 6))
                .put(new JSONObject().put("id", bId).put("subject", "botany").put("title", "Plant Kingdom").put("class_level", 11).put("chapter_number", 3))
                .put(new JSONObject().put("id", zId).put("subject", "zoology").put("title", "Animal Kingdom").put("class_level", 11).put("chapter_number", 4));
        final JSONArray attemptsArr = new JSONArray()
                .put(new JSONObject().put("id", "a3").put("mode", "full_pyq").put("reference_id", "2024")
                        .put("score", 615).put("max_score", 720).put("accuracy", 90).put("time_taken_sec", 9000).put("created_at", d0 + "T10:00:00Z"))
                .put(new JSONObject().put("id", "a2").put("mode", "chapter").put("reference_id", pId)
                        .put("score", 45).put("max_score", 60).put("accuracy", 75).put("time_taken_sec", 600).put("created_at", d1 + "T10:00:00Z"))
                .put(new JSONObject().put("id", "a1").put("mode", "chapter").put("reference_id", cId)
                        .put("score", 24).put("max_score", 40).put("accuracy", 60).put("time_taken_sec", 420).put("created_at", d2 + "T10:00:00Z"));
        app.api = new AirApi(app) {
            @Override String currentUserId() { return "u1"; }
            @Override java.util.Map<String, String> chapterProgress() {
                java.util.Map<String, String> m = new java.util.HashMap<>();
                m.put(pId, "mastered");
                m.put(cId, "revised");
                m.put(zId, "mastered");
                return m;
            }
            @Override java.util.List<String> studyDates() { return java.util.Arrays.asList(d0, d1, d2); }
            @Override JSONArray history() { return attemptsArr; }
        };

        app.navigate("Profile");
        waitFor("75% done");
        assertNotNull(find(app.page, "NEET 2027"));
        assertNotNull(find(app.page, "Mastered"));
        assertNotNull(find(app.page, "2 ch"));
        assertNotNull(find(app.page, "Revised"));
        assertNotNull(find(app.page, "3/30 days"));
        assertNotNull(find(app.page, "3-day streak"));
        assertNotNull(find(app.page, "Last 14 days"));
        assertNotNull(find(app.page, "Average 75% · Best 615/720 · 3 tests (1 full · 2 drills)"));
        assertNotNull(find(app.page, "Latest: NEET 2024 Full Paper"));
        assertNotNull(findViewOfType(app.page, DashboardCharts.DonutChartView.class));
        assertNotNull(findViewOfType(app.page, DashboardCharts.AccuracyTrendView.class));

        View phyTile = findByContentDesc(app.page, "Physics completion");
        assertNotNull(phyTile);
        phyTile.performClick();
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        waitFor("Kinematics");
    }

    @Test public void appUpdatesParsesManifestSkipsVersionShowsModalAndSettingsCard() throws Exception {
        waitFor("Sign in to your study desk");
        assertTrue(AppUpdates.compareSemver("0.4.0", "0.3.0") > 0);
        assertEquals(0, AppUpdates.compareSemver("0.3.0", "0.3.0"));

        String ghRaw = "{\"tag_name\":\"v0.4.0\",\"draft\":false,\"html_url\":\"https://github.com/bhaskararamkarri/AIR/releases/tag/v0.4.0\","
                + "\"assets\":[{\"browser_download_url\":\"https://github.com/bhaskararamkarri/AIR/releases/download/v0.4.0/air.apk\"}],"
                + "\"body\":\"- Profile charts\\n- Auto updates\"}";
        AppUpdates.ReleaseInfo ghInfo = AppUpdates.parseGitHubReleaseJson(ghRaw);
        assertNotNull(ghInfo);
        assertEquals("0.4.0", ghInfo.versionName);
        assertTrue(ghInfo.apkUrl.endsWith(".apk"));
        assertTrue(AppUpdates.isUpdateAvailable(ghInfo));

        String manifest = "{\"versionCode\":" + (BuildConfig.VERSION_CODE + 1) + ",\"versionName\":\"0.4.0\","
                + "\"apkUrl\":\"https://air-omega.vercel.app/downloads/air-latest.apk\",\"forceUpdate\":false,"
                + "\"changelog\":[\"Profile analytics dashboard & pie charts\",\"Auto update notifications\"]}";
        AppUpdates.ReleaseInfo parsed = AppUpdates.parseManifestJson(manifest);
        assertNotNull(parsed);
        AppUpdates.cacheLatest(app, parsed);
        assertNotNull(AppUpdates.readCachedUpdate(app));

        app.settings();
        waitFor("App version & updates");
        assertNotNull(find(app.page, "v0.4.0 ready"));
        assertNotNull(find(app.page, "Update to v0.4.0"));
        assertNotNull(find(app.page, "Re-check"));

        click("Update to v0.4.0");
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        android.app.Dialog dlg = org.robolectric.shadows.ShadowDialog.getLatestDialog();
        assertNotNull(dlg);
        View dv = dlg.getWindow().getDecorView();
        assertNotNull(find(dv, "Update available"));
        assertNotNull(find(dv, "What's new"));
        assertNotNull(find(dv, "Profile analytics dashboard & pie charts"));
        AppUpdates.DownloadProgressView bar = findViewOfType(dv, AppUpdates.DownloadProgressView.class);
        assertNotNull(bar);
        bar.setProgress(68);
        assertEquals(68, bar.getProgress());

        clickIn(dv, "Later");
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        assertTrue(AppUpdates.isSkipped(app, parsed.versionCode));

        AppUpdates.ReleaseInfo forced = new AppUpdates.ReleaseInfo(
                parsed.versionCode + 1, "0.5.0", parsed.apkUrl, parsed.changelog, true);
        android.app.Dialog fdlg = AppUpdates.showUpdateDialog(app, forced, false);
        assertNull("Forced update must hide Later button", find(fdlg.getWindow().getDecorView(), "Later"));
        fdlg.dismiss();
    }

    @Test public void adminConsoleIsHiddenFromStudentsAndOperatesAllSixModulesForAdmins() throws Exception {
        waitFor("Sign in to your study desk");
        final String uStudentId = "22222222-2222-4222-8222-222222222201";
        final String uAdminId = "11111111-1111-4111-8111-111111111101";
        final String chId = "33333333-3333-4333-8333-333333333301";
        final String repId = "44444444-4444-4444-8444-444444444401";

        final JSONArray usersArr = new JSONArray()
                .put(new JSONObject().put("id", uStudentId).put("full_name", "Kavuri Pavan sai")
                        .put("email", "kavuri@example.com").put("role", "student").put("target_year", 2027)
                        .put("tier", "pro").put("subscription_status", "active").put("is_suspended", false)
                        .put("attempt_count", 4).put("avg_accuracy", 82))
                .put(new JSONObject().put("id", uAdminId).put("full_name", "Admin Lead")
                        .put("email", "admin@example.com").put("role", "admin").put("target_year", 2026)
                        .put("tier", "free").put("subscription_status", "active").put("is_suspended", false)
                        .put("attempt_count", 1).put("avg_accuracy", 90));
        final JSONArray adminChs = new JSONArray()
                .put(new JSONObject().put("id", chId).put("subject", "physics").put("class_level", 11)
                        .put("chapter_number", 1).put("title", "Units and Measurements")
                        .put("is_published", false).put("has_synopsis", true).put("question_count", 1)
                        .put("mindmap_count", 1).put("slides_filename", "units.pdf"));
        final JSONArray reportsArr = new JSONArray()
                .put(new JSONObject().put("id", repId).put("reason", "wrong_answer")
                        .put("details", "Option B should be marked correct").put("status", "open"));
        final JSONArray qRows = new JSONArray()
                .put(new JSONObject().put("id", "55555555-5555-4555-8555-555555555501")
                        .put("question_text", "SI unit of force?").put("options", new JSONArray("[\"Newton\",\"Joule\",\"Watt\",\"Pascal\"]"))
                        .put("correct_index", 0).put("difficulty", "easy").put("pyq_year", 2023));
        final String[] currentRole = {"student"};
        final String[] resolvedReportStatus = {""};

        app.profile = new JSONObject().put("id", uAdminId).put("full_name", "Student User").put("role", "student").put("target_year", 2026);
        app.catalog = new JSONArray().put(new JSONObject().put("id", chId).put("subject", "physics")
                .put("title", "Units and Measurements").put("class_level", 11).put("chapter_number", 1).put("question_count", 1));
        app.api = new AirApi(app) {
            @Override String currentUserId() { return uAdminId; }
            @Override JSONArray adminListUsers() { return usersArr; }
            @Override JSONArray adminListChapters() { return adminChs; }
            @Override JSONArray adminListReports() { return reportsArr; }
            @Override JSONArray questions(String id) { return qRows; }
            @Override JSONObject adminSetFeatureGate(String key, String tier) { return new JSONObject(); }
            @Override void adminResolveReport(String id, String st) { resolvedReportStatus[0] = st; }
        };

        // 1. Student cannot access Admin dock or console, and respects feature gate
        app.home();
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        assertFalse(app.isAdmin());
        assertNull("Student dock must NOT show Admin tab", findByContentDesc(app.page, "Admin"));
        app.featureGates = new JSONObject().put("slides", "pro");
        app.chapter = app.catalog.getJSONObject(0);
        app.redrawScreen();
        app.navigate("Study");
        click("Physics");
        click("Units and Measurements");
        click("Slides");
        waitFor("Chapter PDF Slides locked");

        // Suspended student sees pause screen
        app.userSuspended = true;
        app.suspendedReason = "Billing review";
        app.home();
        waitFor("Account paused");
        assertNotNull(find(app.page, "Billing review"));
        app.userSuspended = false;

        // 2. Promote to admin -> 5th Admin dock tab & 6 Admin tabs work cleanly
        currentRole[0] = "admin";
        app.profile.put("role", "admin");
        app.featureGates = new JSONObject().put("slides", "free");
        app.home();
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        assertTrue(app.isAdmin());
        View adminTab = findByContentDesc(app.page, "Admin");
        assertNotNull("Admin dock must show 5th Admin tab", adminTab);
        adminTab.performClick();
        waitFor("Quick Manage — Users & Plans");
        assertNotNull(find(app.page, "ADMIN"));
        assertNotNull(find(app.page, "Users"));
        assertNotNull(find(app.page, "Subscriptions"));
        assertNotNull(find(app.page, "Syllabus"));
        assertNotNull(find(app.page, "1 Pro · 0 Plus"));

        findByContentDesc(app.page, "Admin tab Users").performClick();
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        assertNotNull(find(app.page, "Kavuri Pavan sai"));

        findByContentDesc(app.page, "Admin tab Plans").performClick();
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        assertNotNull(find(app.page, "Free: 1 · Plus: 0 · Pro: 1"));

        findByContentDesc(app.page, "Admin tab Syllabus").performClick();
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        assertNotNull(find(app.page, "+ Add Chapter"));
        assertNotNull(find(app.page, "DRAFT"));

        findByContentDesc(app.page, "Admin tab Q-Bank").performClick();
        waitFor("SI unit of force?");
        assertNotNull(find(app.page, "+ Add MCQ"));
        assertNotNull(find(app.page, "Bulk Import JSON"));

        findByContentDesc(app.page, "Admin tab Access").performClick();
        Shadows.shadowOf(Looper.getMainLooper()).idle();
        assertNotNull(find(app.page, "Subscription Feature Gates"));
        assertNotNull(find(app.page, "Question Reports (1)"));
        click("Resolve");
        waitFor("Question Reports (1)");
        assertEquals("resolved", resolvedReportStatus[0]);
    }

    @Test
    public void avatarResolutionAndExtendedAccountSettingsWorkEndToEnd() throws Exception {
        JSONObject prof = new JSONObject()
                .put("id", "u1")
                .put("role", "student")
                .put("full_name", "Kavuri Pavan")
                .put("target_year", 2027)
                .put("bio", "AIIMS Delhi 2027")
                .put("prep_track", "dropper")
                .put("daily_goal", 90);
        AirApi apiWithGoogle = new AirApi(app) {
            @Override String googleAvatarUrl() { return "https://lh3.googleusercontent.com/demo-avatar"; }
            @Override String currentUserId() { return "u1"; }
            @Override String currentUserEmail() { return "pavan@gmail.com"; }
        };
        assertEquals("https://lh3.googleusercontent.com/demo-avatar", apiWithGoogle.resolvedAvatarUrl(prof));
        prof.put("avatar_url", "https://cdn.example.com/custom.jpg");
        assertEquals("https://cdn.example.com/custom.jpg", apiWithGoogle.resolvedAvatarUrl(prof));

        app.api = apiWithGoogle;
        app.profile = prof;
        app.frame("profile", "Your study progress", "", null);
        ProfileViews.renderProfile(app, prof, new JSONArray(), java.util.Collections.emptyMap(), new JSONArray(),
                java.util.Collections.emptyList(), null, () -> {}, s -> {}, ch -> {}, a -> {}, y -> {}, () -> {}, () -> {});
        Shadows.shadowOf(Looper.getMainLooper()).idle();

        assertNotNull(find(app.page, "Kavuri Pavan"));
        assertNotNull(find(app.page, "Change photo"));
        assertNotNull(find(app.page, "Camera"));
        assertNotNull(find(app.page, "Use Google"));
        assertNotNull(find(app.page, "Preparation track"));
        assertNotNull(find(app.page, "Daily question goal"));
        assertNotNull(find(app.page, "Set / change password"));
        assertNotNull(find(app.page, "Sign out all devices"));
    }

    private void clickIn(View root, String text) {
        TextView tv = find(root, text);
        assertNotNull("Missing button text: " + text, tv);
        View v = tv;
        while (v != null && !v.isClickable()) v = v.getParent() instanceof View ? (View) v.getParent() : null;
        assertNotNull("No clickable parent for: " + text, v);
        v.performClick();
    }

    private View findByContentDesc(View root, String desc) {
        if (root.getContentDescription() != null && desc.contentEquals(root.getContentDescription())) return root;
        if (root instanceof ViewGroup) {
            ViewGroup g = (ViewGroup) root;
            for (int i = 0; i < g.getChildCount(); i++) {
                View hit = findByContentDesc(g.getChildAt(i), desc);
                if (hit != null) return hit;
            }
        }
        return null;
    }

    private <T extends View> T findViewOfType(View root, Class<T> cls) {
        if (cls.isInstance(root)) return cls.cast(root);
        if (root instanceof ViewGroup) {
            ViewGroup g = (ViewGroup) root;
            for (int i = 0; i < g.getChildCount(); i++) {
                T hit = findViewOfType(g.getChildAt(i), cls);
                if (hit != null) return hit;
            }
        }
        return null;
    }
}
