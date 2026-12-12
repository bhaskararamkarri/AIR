package dev.air.study;

import android.content.Context;
import android.content.Intent;
import android.graphics.pdf.PdfDocument;
import android.view.*;
import android.widget.*;
import androidx.test.core.app.ActivityScenario;
import androidx.test.ext.junit.runners.AndroidJUnit4;
import androidx.test.platform.app.InstrumentationRegistry;
import org.json.*;
import org.junit.Test;
import org.junit.runner.RunWith;
import java.io.*;
import java.util.*;
import java.util.concurrent.atomic.AtomicReference;
import static org.junit.Assert.*;

@RunWith(AndroidJUnit4.class)
public class NativeFlowsTest {
    static final String ID = "11111111-1111-4111-8111-111111111101";

    static class Fixture extends AirApi {
        JSONObject attempt;
        Fixture(Context context) { super(context); }
        @Override JSONObject notes(String id) throws Exception {
            return new JSONObject().put("markdown_content", "## Units of length\nThe SI unit is the **metre**.");
        }
        @Override JSONArray mindmaps(String id) { return new JSONArray(); }
        @Override Map<String, String> chapterProgress() { return new HashMap<>(); }
        @Override JSONArray bookmarks() { return new JSONArray(); }
        @Override List<String> studyDates() { return new ArrayList<>(); }
        @Override JSONArray questions(String id) throws Exception {
            JSONObject q = new JSONObject().put("id", ID).put("subject", "physics")
                    .put("question_text", "Which is a unit of length?")
                    .put("options", new JSONArray("[\"Metre\",\"Second\",\"Ampere\",\"Kelvin\"]"))
                    .put("correct_index", 0).put("explanation", "Length is measured in metres.");
            return new JSONArray().put(q);
        }
        @Override void save(JSONObject result) { attempt = result; }
        @Override JSONArray history() { return new JSONArray(); }
    }

    static TextView find(View v, String text) {
        if (v instanceof TextView && !(v instanceof EditText)
                && ((TextView) v).getText().toString().replaceAll("\\s+", " ").trim()
                .equals(text.replaceAll("\\s+", " ").trim())) return (TextView) v;
        if (v instanceof ViewGroup) {
            ViewGroup group = (ViewGroup) v;
            for (int i = 0; i < group.getChildCount(); i++) {
                TextView match = find(group.getChildAt(i), text);
                if (match != null) return match;
            }
        }
        return null;
    }

    static TextView waitFor(ActivityScenario<MainActivity> scene, String label) throws Exception {
        AtomicReference<TextView> match = new AtomicReference<>();
        for (int i = 0; i < 100; i++) {
            scene.onActivity(a -> match.set(find(a.page, label)));
            if (match.get() != null) return match.get();
            Thread.sleep(50);
        }
        throw new AssertionError("Missing view: " + label);
    }

    static void click(ActivityScenario<MainActivity> scene, String label) throws Exception {
        TextView target = waitFor(scene, label);
        scene.onActivity(a -> {
            View v = target;
            while (!v.isClickable()) v = (View) v.getParent();
            v.performClick();
        });
    }

    static ActivityScenario<MainActivity> launch() {
        Context app = InstrumentationRegistry.getInstrumentation().getTargetContext();
        return ActivityScenario.launch(new Intent(app, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
    }

    @Test public void browseFilterReadPractiseAndSave() throws Exception {
        try (ActivityScenario<MainActivity> scene = launch()) {
            AtomicReference<Fixture> api = new AtomicReference<>();
            JSONObject chapter = new JSONObject().put("id", ID).put("subject", "physics").put("title", "Units and Measurements")
                    .put("class_level", 11).put("chapter_number", 1).put("has_synopsis", true).put("question_count", 1);
            scene.onActivity(a -> {
                api.set(new Fixture(a));
                a.api = api.get();
                a.catalog = new JSONArray().put(chapter);
                a.home();
            });
            TextView physics = waitFor(scene, "Physics");
            scene.onActivity(a -> {
                View card = (View) physics.getParent();
                assertTrue("Subject tile must be visible at touch size", card.getHeight() >= a.dp(112) && card.getWidth() >= a.dp(100));
                View dockNavRow = (View) control(a.page, "Home").getParent();
                View dockShell = (View) dockNavRow.getParent();
                assertTrue("Floating dock height must stay compact, was " + dockShell.getHeight(),
                        dockShell.getHeight() > 0 && dockShell.getHeight() <= a.dp(92));
            });
            click(scene, "Physics");
            click(scene, "Class 12 (0)");
            waitFor(scene, "No chapters match these filters.");
            click(scene, "Class 11 (1)");
            click(scene, "Units and Measurements");
            TextView practiceTab = waitFor(scene, "Practice");
            scene.onActivity(a -> {
                View tabTrack = (View) practiceTab.getParent().getParent();
                assertTrue("GlassTabs height must stay compact (~50dp), was " + tabTrack.getHeight(),
                        tabTrack.getHeight() > 0 && tabTrack.getHeight() <= a.dp(76));
            });
            click(scene, "Units of length");
            waitFor(scene, "Active recall");
            waitFor(scene, "The SI unit is the metre.");
            scene.onActivity(MainActivity::onBackPressed);
            click(scene, "Practice");
            scene.onActivity(a -> assertNotNull("Practice setup must use GlassSwitch", findByType(a.page, GlassControls.GlassSwitch.class)));
            click(scene, "Start practice");
            click(scene, "Metre");
            waitFor(scene, "NCERT Explanation (Correct: Option A)");
            click(scene, "Finish");
            InstrumentationRegistry.getInstrumentation().waitForIdleSync();
            android.app.Instrumentation instrumentation = InstrumentationRegistry.getInstrumentation();
            androidx.test.uiautomator.UiDevice device = androidx.test.uiautomator.UiDevice.getInstance(instrumentation);
            androidx.test.uiautomator.UiObject2 confirm = device.wait(androidx.test.uiautomator.Until.findObject(
                    androidx.test.uiautomator.By.text(java.util.regex.Pattern.compile("Confirm Submit", java.util.regex.Pattern.CASE_INSENSITIVE))), 5000);
            assertNotNull(confirm);
            confirm.click();
            waitFor(scene, "4 / 4");
            click(scene, "Save attempt to my account");
            waitFor(scene, "Saved to your AIR account.");
            assertEquals(4, api.get().attempt.getInt("score"));
            assertEquals(100, api.get().attempt.getInt("accuracy"));
        }
    }

    @Test public void displaysAndTurnsNativePdfPages() throws Exception {
        try (ActivityScenario<MainActivity> scene = launch()) {
            scene.onActivity(a -> {
                try {
                    a.home();
                    File file = File.createTempFile("fixture", ".pdf", a.getCacheDir());
                    PdfDocument doc = new PdfDocument();
                    try (FileOutputStream out = new FileOutputStream(file)) {
                        for (int i = 1; i <= 2; i++) {
                            PdfDocument.Page page = doc.startPage(new PdfDocument.PageInfo.Builder(300, 220, i).create());
                            page.getCanvas().drawColor(android.graphics.Color.WHITE);
                            doc.finishPage(page);
                        }
                        doc.writeTo(out);
                    } finally { doc.close(); }
                    Slides.show(a, file);
                } catch (Exception e) { throw new AssertionError(e); }
            });
            waitFor(scene, "1 / 2");
            scene.onActivity(a -> {
                assertNotNull("Slide header must render LiquidGlass.BadgeView", findByType(a.page, LiquidGlass.BadgeView.class));
                assertNotNull("Slide progress must render GlassRangeSlider", findByType(a.page, GlassControls.GlassRangeSlider.class));
                View n = control(a.page, "Next slide"); assertNotNull(n); n.performClick();
            });
            waitFor(scene, "2 / 2");
            scene.onActivity(a -> { View p = control(a.page, "Previous slide"); assertNotNull(p); p.performClick(); });
            waitFor(scene, "1 / 2");

            scene.onActivity(a -> {
                View fs = control(a.page, "Enter fullscreen");
                assertNotNull(fs);
                fs.performClick();
                assertEquals(android.content.pm.ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE, a.getRequestedOrientation());
            });
            androidx.test.uiautomator.UiDevice dev = androidx.test.uiautomator.UiDevice.getInstance(InstrumentationRegistry.getInstrumentation());
            assertNotNull("Fullscreen Exit button must be visible",
                    dev.wait(androidx.test.uiautomator.Until.findObject(androidx.test.uiautomator.By.desc("Exit fullscreen")), 5000));
            dev.waitForIdle();
            for (int r = 0; r < 3; r++) {
                try {
                    androidx.test.uiautomator.UiObject2 fsNext = dev.wait(androidx.test.uiautomator.Until.findObject(
                            androidx.test.uiautomator.By.desc("Next slide")), 3000);
                    assertNotNull("Fullscreen Next slide button must be visible", fsNext);
                    fsNext.click();
                    break;
                } catch (androidx.test.uiautomator.StaleObjectException e) {
                    if (r == 2) throw e;
                    Thread.sleep(150);
                }
            }
            for (int r = 0; r < 3; r++) {
                try {
                    androidx.test.uiautomator.UiObject2 fsExit = dev.wait(androidx.test.uiautomator.Until.findObject(
                            androidx.test.uiautomator.By.desc("Exit fullscreen")), 3000);
                    assertNotNull("Fullscreen Exit button must be visible", fsExit);
                    fsExit.click();
                    break;
                } catch (androidx.test.uiautomator.StaleObjectException e) {
                    if (r == 2) throw e;
                    Thread.sleep(150);
                }
            }
            waitFor(scene, "2 / 2");
            scene.onActivity(a -> assertNotEquals(
                    android.content.pm.ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE, a.getRequestedOrientation()));
        }
    }

    private static View control(View view, String description) {
        if (description.contentEquals(view.getContentDescription() == null ? "" : view.getContentDescription())) return view;
        if (view instanceof ViewGroup) {
            ViewGroup group = (ViewGroup) view;
            for (int i = 0; i < group.getChildCount(); i++) {
                View found = control(group.getChildAt(i), description);
                if (found != null) return found;
            }
        }
        return null;
    }

    @Test public void switchesThemesAndNavigatesFromTheFloatingDock() throws Exception {
        try (ActivityScenario<MainActivity> scene = launch()) {
            scene.onActivity(a -> a.login(false, "", false));
            waitFor(scene, "Sign in to your study desk");
            waitFor(scene, "Email");
            waitFor(scene, "Phone OTP");
            waitFor(scene, "Sign in");
            scene.onActivity(a -> {
                View emailTab = find(a.page, "Email");
                assertNotNull(emailTab);
                View track = (View) emailTab.getParent().getParent();
                assertTrue("Login GlassTabs track must not stretch vertically, was " + track.getHeight(),
                        track.getHeight() > 0 && track.getHeight() <= a.dp(76));
                ViewGroup trackGroup = (ViewGroup) track;
                View lens = trackGroup.getChildAt(0);
                View row = trackGroup.getChildAt(1);
                assertTrue("Tab text row Z must stay >= lens Z so Email label is visible",
                        row.getZ() >= lens.getZ());
                assertTrue("Lens height must match tab row height (" + row.getHeight() + "), was " + lens.getHeight(),
                        lens.getHeight() > 0 && lens.getHeight() <= a.dp(68));
            });
            final JSONObject demoProfile = new JSONObject().put("id", "u-demo").put("full_name", "Aspirant").put("role", "student").put("target_year", 2026);
            final JSONArray demoCatalog = new JSONArray()
                    .put(new JSONObject().put("id", "c1").put("subject", "physics").put("title", "Kinematics").put("class_level", 11).put("chapter_number", 3))
                    .put(new JSONObject().put("id", "c2").put("subject", "chemistry").put("title", "Solutions").put("class_level", 12).put("chapter_number", 2));
            final JSONObject adminProfile = new JSONObject().put("id", "u-admin").put("full_name", "Admin").put("role", "admin").put("target_year", 2026);
            final JSONArray adminUsersArr = new JSONArray().put(new JSONObject().put("id", "u-1").put("full_name", "Student One").put("role", "student").put("tier", "pro"));
            scene.onActivity(a -> {
                a.home();
                String[] names = {"Switch to Opentune Graphite", "Switch to Opentune OLED", "Switch to Opentune Light"};
                int[] expectedPaper = {0xFFF4F2F4, 0xFF1E1C1E, 0xFF000000};
                int[] expectedAccent = {0xFFD33431, 0xFFE8514D, 0xFFE8514D};
                int original = a.mode;
                try {
                    for (int n = 0; n < 3; n++) {
                        int before = a.mode;
                        assertEquals(expectedPaper[before], a.PAPER);
                        assertEquals(expectedAccent[before], a.BLUE);
                        View toggle = control(a.page, names[before]);
                        assertNotNull(toggle);
                        toggle.performClick();
                        assertEquals((before + 1) % 3, a.mode);
                    }
                    control(a.page, "Exams").performClick();
                    assertNotNull(find(a.page, "Previous-year papers"));
                    control(a.page, "Study").performClick();
                    assertNotNull(find(a.page, "Subjects"));
                    control(a.page, "Home").performClick();
                    assertNotNull(find(a.page, "Study library"));
                    assertNull("Header search button must be removed", control(a.page, "Search chapters"));
                    assertNotNull("Header Account menu avatar button must exist", control(a.page, "Account menu"));
                    assertNotNull("Quick search orb beside dock must exist", control(a.page, "Quick search"));
                    assertNotNull("TopEdgeFrostView must be present", findByType(a.page, LiquidGlass.TopEdgeFrostView.class));
                    assertNotNull("MarkRefreshLayout pull-to-refresh must wrap Home", findByType(a.page, LiquidGlass.MarkRefreshLayout.class));
                    assertNotNull("AirLogoMarkView must render inside refresh pill", findByType(a.page, LiquidGlass.AirLogoMarkView.class));
                    assertNotNull(find(a.page, "0-day streak"));
                    assertNotNull(find(a.page, "0 exams this week"));

                    a.settings();
                    assertNotNull(find(a.page, "Appearance"));
                    assertNotNull(find(a.page, "Accent color"));
                    assertNotNull(find(a.page, "Study & exam defaults"));
                    assertNotNull(find(a.page, "2026"));
                    assertNotNull(find(a.page, "2027"));
                    assertNotNull(find(a.page, "2028"));
                    assertNotNull(find(a.page, "2029"));
                    assertNotNull(find(a.page, "App version & updates"));
                    assertNotNull(find(a.page, "Check for updates"));
                    assertNotNull(find(a.page, "Full profile & stats"));
                    control(a.page, "Accent Purple").performClick();
                    assertEquals(1, a.accentIdx);

                    a.frame("profile", "Your study progress", "", a::home);
                    Map<String, String> demoProg = new HashMap<>();
                    demoProg.put("c1", "mastered");
                    ProfileViews.renderProfile(a, demoProfile, demoCatalog, demoProg, new JSONArray(),
                            Collections.emptyList(), null, a::home, s -> {}, c -> {}, at -> {}, yr -> {}, a::settings, a::signOut);
                    assertNotNull(find(a.page, "Course completion"));
                    assertNotNull(find(a.page, "Subject completion"));
                    assertNotNull(find(a.page, "30-Day Attendance"));
                    assertNotNull(find(a.page, "Exam accuracy trend"));
                    assertNotNull(findByType(a.page, DashboardCharts.DonutChartView.class));
                    assertNotNull(findByType(a.page, DashboardCharts.AccuracyTrendView.class));

                    assertNull("Signed-out/student dock must hide Admin tab", control(a.page, "Admin"));
                    AirApi prevApi = a.api;
                    JSONObject prevProf = a.profile;
                    try {
                        a.profile = adminProfile;
                        a.api = new Fixture(a) {
                            @Override String currentUserId() { return "u-admin"; }
                        };
                        a.adminLoaded = true;
                        a.adminUsers = adminUsersArr;
                        a.adminChapters = demoCatalog;
                        a.adminReports = new JSONArray();
                        a.admin();
                        assertNotNull(find(a.page, "Admin Console"));
                        assertNotNull(find(a.page, "ADMIN"));
                        assertNotNull(find(a.page, "Overview"));
                        assertNotNull("Admin dock must show Admin tab", control(a.page, "Admin"));
                    } finally {
                        a.profile = prevProf;
                        a.api = prevApi;
                        a.adminLoaded = false;
                    }

                    a.home();
                } finally {
                    a.getSharedPreferences("appearance", Context.MODE_PRIVATE).edit()
                            .putInt("mode", original)
                            .putInt("accent_idx", 0)
                            .putInt("glass_style", 0)
                            .putInt("text_scale_idx", 1)
                            .putInt("font_family", 0)
                            .putBoolean("reduce_anim", false)
                            .putBoolean("haptics", true)
                            .apply();
                }
            });
        }
    }

    @Test public void rendersMermaidMindmapWithExactWebEngine() throws Exception {
        try (ActivityScenario<MainActivity> scene = launch()) {
            scene.onActivity(a -> {
                a.home();
                JSONArray maps = new JSONArray();
                try {
                    maps.put(new JSONObject().put("id", "m1")
                            .put("title", "Angiosperm Gametogenesis & Double Fertilization")
                            .put("type", "mermaid")
                            .put("code_or_json", "flowchart LR\n  A[\"Anther (Tapetum)\"] --> B[\"Microspore Tetrad\"] --> C[\"Pollen Grain\"] --> D[\"Generative Cell\"] --> E[\"Two Male Gametes\"] --> F[\"Double Fertilization\"]"));
                } catch (JSONException e) { throw new AssertionError(e); }
                MindmapView.render(a, a.body, maps);
            });
            waitFor(scene, "Angiosperm Gametogenesis & Double Fertilization");
            waitFor(scene, "Mermaid diagram · Pinch or use controls to zoom");
            waitFor(scene, "Fullscreen");

            AtomicReference<android.webkit.WebView> webRef = new AtomicReference<>();
            scene.onActivity(a -> webRef.set(findWebView(a.page)));
            android.webkit.WebView wv = webRef.get();
            assertNotNull("Mermaid mindmap must mount WebView canvas", wv);

            final String[] svgCheck = {null};
            for (int i = 0; i < 60; i++) {
                scene.onActivity(a -> wv.evaluateJavascript(
                        "(function(){ var s=document.querySelector('#content svg'); return s ? s.textContent : ''; })()",
                        val -> svgCheck[0] = val));
                if (svgCheck[0] != null && svgCheck[0].contains("Double Fertilization")) break;
                Thread.sleep(100);
            }
            assertNotNull("Mermaid SVG must render", svgCheck[0]);
            assertTrue("Rendered Mermaid SVG must include exact web text, got: " + svgCheck[0],
                    svgCheck[0].contains("Anther (Tapetum)") && svgCheck[0].contains("Double Fertilization"));

            final String[] initState = {null};
            scene.onActivity(a -> wv.evaluateJavascript(
                    "(function(){ return scale + ',' + tx + ',' + ((stage.clientWidth - bw * scale) / 2); })()",
                    val -> initState[0] = val));
            for (int i = 0; i < 20 && initState[0] == null; i++) Thread.sleep(50);
            assertNotNull("Initial mindmap transform expected", initState[0]);
            String[] parts = initState[0].replace("\"", "").split(",");
            double initScale = Double.parseDouble(parts[0].trim());
            double initTx = Double.parseDouble(parts[1].trim());
            double expTx = Double.parseDouble(parts[2].trim());
            assertTrue("Mindmap default zoom must be medium (>= 0.65), got: " + initScale, initScale >= 0.65);
            assertTrue("Mindmap must start centered on board (tx=" + initTx + ", expected=" + expTx + ")",
                    Math.abs(initTx - expTx) <= 2.5);

            final String[] zoomScale = {null};
            scene.onActivity(a -> wv.evaluateJavascript(
                    "(function(){ for(var i=0;i<8;i++) window.zoomBy(1.4); return String(scale); })()",
                    val -> zoomScale[0] = val));
            for (int i = 0; i < 20 && zoomScale[0] == null; i++) Thread.sleep(50);
            assertNotNull("Scale result expected", zoomScale[0]);
            double zVal = Double.parseDouble(zoomScale[0].replace("\"", "").trim());
            assertTrue("Maximum zoom must allow > 6x scale, got: " + zVal, zVal > 6.0);
        }
    }

    private static <T extends View> T findByType(View root, Class<T> cls) {
        if (cls.isInstance(root)) return cls.cast(root);
        if (root instanceof ViewGroup) {
            ViewGroup g = (ViewGroup) root;
            for (int i = 0; i < g.getChildCount(); i++) {
                T hit = findByType(g.getChildAt(i), cls);
                if (hit != null) return hit;
            }
        }
        return null;
    }

    private static android.webkit.WebView findWebView(View v) {
        if (v instanceof android.webkit.WebView) return (android.webkit.WebView) v;
        if (v instanceof ViewGroup) {
            ViewGroup g = (ViewGroup) v;
            for (int i = 0; i < g.getChildCount(); i++) {
                android.webkit.WebView hit = findWebView(g.getChildAt(i));
                if (hit != null) return hit;
            }
        }
        return null;
    }
}
