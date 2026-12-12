package dev.air.study;

import android.app.AlertDialog;
import android.content.Intent;
import android.graphics.Typeface;
import android.net.Uri;
import android.os.Bundle;
import android.text.InputType;
import android.view.Gravity;
import android.view.View;
import android.widget.*;
import androidx.browser.customtabs.CustomTabsIntent;
import androidx.core.graphics.ColorUtils;
import io.noties.markwon.Markwon;
import io.noties.markwon.ext.tables.TablePlugin;
import java.text.SimpleDateFormat;
import java.util.*;
import java.util.concurrent.*;
import org.json.*;

public final class MainActivity extends PortalViews {
    private final ExecutorService worker = Executors.newCachedThreadPool();
    AirApi api;
    JSONObject profile, chapter;
    JSONArray catalog = new JSONArray();
    private JSONObject synopsis;
    private JSONArray mindmaps = new JSONArray();
    private final Map<String, String> progressMap = new HashMap<>();
    private final Set<String> bookmarkedIds = new HashSet<>();
    private final Set<String> mistakeIds = new HashSet<>();
    private List<String> studyDates = new ArrayList<>();
    private JSONArray recentAttempts = new JSONArray();
    private LinearLayout homeStatsHost;
    private boolean signalsHydrated;
    private Drill drill;
    private Markwon markdown;
    private GoogleLogin google;
    private String screen = "", subject = "", query = "", topicAnchor = "";
    private int level, generation, paperYear, selectedLesson = -1;
    private boolean saved, practicePicker, focusSearch, launchedUpdateCheck, openUpdateOnReady;
    boolean profileSaving, userSuspended, adminLoaded;
    int adminTab = 0;
    private static final int REQ_PICK_AVATAR = 4401;
    private static final int REQ_CAPTURE_AVATAR = 4402;
    private Uri pendingCaptureUri;
    String userTier = "free", suspendedReason = "", adminUserQuery = "", adminQBankChapterId = "", adminQBankLoadedId = "";
    JSONObject featureGates;
    JSONArray adminUsers = new JSONArray(), adminChapters = new JSONArray(), adminReports = new JSONArray(), adminQuestions = new JSONArray();
    private View activeTaskBanner, activeTaskSkeleton;
    private android.app.Dialog onboardingDialog;
    android.app.Dialog activeUpdateDialog;
    private final boolean[] recallState = {false};
    private Runnable back;
    static final String[] SUBJECTS = {"physics", "chemistry", "botany", "zoology"};
    private static final String[] COUNTRY_CODES = {"+91", "+1", "+44", "+971", "+65"};

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        recallState[0] = getSharedPreferences("study_prefs", MODE_PRIVATE).getBoolean("default_recall", false);
        font = Typeface.createFromAsset(getAssets(), "Quicksand-VariableFont_wght.ttf");
        markdown = Markwon.builder(this).usePlugin(TablePlugin.create(this)).build();
        api = new AirApi(this);
        google = new GoogleLogin(this);
        AppUpdates.schedulePeriodicChecks(this);
        if (getIntent() != null && getIntent().getBooleanExtra(AppUpdates.EXTRA_OPEN_UPDATE, false)) {
            openUpdateOnReady = true;
        }
        if (!handleGoogleReturn(getIntent())) resumeAccount();
    }

    @Override protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        if (intent != null && intent.getBooleanExtra(AppUpdates.EXTRA_OPEN_UPDATE, false)) {
            intent.removeExtra(AppUpdates.EXTRA_OPEN_UPDATE);
            AppUpdates.checkOnLaunch(this, true);
        }
        handleGoogleReturn(intent);
    }

    private boolean handleGoogleReturn(Intent intent) {
        Uri uri = intent == null ? null : intent.getData();
        if (!GoogleLogin.matches(uri)) return false;
        setIntent(new Intent(this, MainActivity.class));
        String verifier = google.consume();
        if (verifier == null) { resumeAccount(); return true; }
        String code = uri.getQueryParameter("code");
        if (code == null || code.isEmpty()) {
            login(false, "", false);
            label(body, "Google sign-in was cancelled or expired. You can try again.");
            return true;
        }
        frame("google", "Signing in with Google", "", null);
        button(body, "Back to sign-in", false, () -> login(false, "", false));
        task("Opening your AIR account…", () -> { api.exchangeGoogleCode(code, verifier); return true; }, ok -> loadAccount(), null);
        return true;
    }

    private void startGoogle() {
        try { new CustomTabsIntent.Builder().build().launchUrl(this, google.start()); }
        catch (Exception e) { google.consume(); label(body, "Could not open Google. Check that a browser is enabled on this phone."); }
    }

    private void resumeAccount() {
        frame("loading", "Opening AIR", "", null);
        task("Checking your account…", api::resume, exists -> { if (exists) loadAccount(); else login(false, "", false); }, this::resumeAccount);
    }

    void frame(String route, String title, String subtitle, Runnable up) {
        generation++;
        screen = route;
        back = up;
        String section;
        switch (route) {
            case "home": section = "Home"; break;
            case "profile": case "settings": section = "Profile"; break;
            case "admin": section = "Admin"; break;
            case "exams": case "papers": case "paper": case "practiceSetup": case "question": case "result":
                section = "Exams"; break;
            default: section = "Study";
        }
        boolean showDock = Arrays.asList("home", "study", "list", "chapter", "lesson", "revision", "slides", "practiceSetup", "exams", "papers", "paper", "profile", "settings", "admin").contains(route);
        if ((route.equals("list") || route.equals("practiceSetup")) && practicePicker) section = "Exams";
        portalLayout(title, subtitle, section, up, showDock, route.equals("login"));
    }

    <T> void runBg(Callable<T> work, java.util.function.Consumer<T> ok, java.util.function.Consumer<Exception> fail) {
        worker.execute(() -> {
            try {
                T res = work.call();
                runOnUiThread(() -> { if (!isDestroyed() && ok != null) ok.accept(res); });
            } catch (Exception e) {
                runOnUiThread(() -> { if (!isDestroyed() && fail != null) fail.accept(e); });
            }
        });
    }

    private <T> void task(String message, Callable<T> work, java.util.function.Consumer<T> done, Runnable retry) {
        final int ticket = ++generation;
        if (activeTaskBanner != null && activeTaskBanner.getParent() == body) body.removeView(activeTaskBanner);
        if (activeTaskSkeleton != null && activeTaskSkeleton.getParent() == body) body.removeView(activeTaskSkeleton);
        LinearLayout loaderHead = rowLayout();
        loaderHead.setGravity(Gravity.CENTER_VERTICAL);
        loaderHead.setPadding(dp(12), dp(10), dp(14), dp(10));
        loaderHead.setBackground(LiquidGlass.surfaceDrawable(this, mode, WHITE, LINE, 18, isDark() ? 0.72f : 0.80f, false));
        LiquidGlass.AirLogoMarkView logoLoader = new LiquidGlass.AirLogoMarkView(this, mode, BLUE, INK, true);
        loaderHead.addView(logoLoader, dp(32), dp(32));
        spaceRow(loaderHead, 10);
        TextView status = text(message, 15, INK, true);
        status.setAccessibilityLiveRegion(View.ACCESSIBILITY_LIVE_REGION_POLITE);
        loaderHead.addView(status, new LinearLayout.LayoutParams(0, -2, 1));
        body.addView(loaderHead, new LinearLayout.LayoutParams(-1, -2));

        LinearLayout skeletonWrap = column();
        for (int i = 0; i < 3; i++) {
            LiquidGlass.SkeletonView sk = new LiquidGlass.SkeletonView(this, mode, WHITE, LINE, 16);
            LinearLayout.LayoutParams slp = new LinearLayout.LayoutParams(-1, dp(i == 0 ? 74 : 58));
            slp.topMargin = dp(10);
            skeletonWrap.addView(sk, slp);
        }
        body.addView(skeletonWrap);
        activeTaskBanner = loaderHead;
        activeTaskSkeleton = skeletonWrap;

        worker.execute(() -> {
            try {
                T result = work.call();
                runOnUiThread(() -> {
                    if (isDestroyed() || ticket != generation) return;
                    logoLoader.setAnimating(false);
                    body.removeView(loaderHead);
                    body.removeView(skeletonWrap);
                    if (activeTaskBanner == loaderHead) activeTaskBanner = null;
                    if (activeTaskSkeleton == skeletonWrap) activeTaskSkeleton = null;
                    done.accept(result);
                });
            } catch (Exception e) {
                runOnUiThread(() -> {
                    if (isDestroyed() || ticket != generation) return;
                    logoLoader.setAnimating(false);
                    body.removeView(skeletonWrap);
                    if (activeTaskSkeleton == skeletonWrap) activeTaskSkeleton = null;
                    String reason = e instanceof java.net.UnknownHostException ? "Check your internet connection." : e.getLocalizedMessage();
                    status.setText(reason == null ? "The request could not be completed." : reason);
                    status.setTextColor(NEG);
                    if (e instanceof AirApi.Failure && ((AirApi.Failure) e).status == 401 && !screen.equals("login")) {
                        button(body, "Sign in again", true, () -> login(false, "", false));
                    } else if (retry != null) button(body, "Try again", false, retry);
                });
            }
        });
    }

    private boolean authPhoneMode = false, authSignUpMode = false;
    private String authPendingNumber = "";

    void login(boolean phone, String number, boolean signUp) {
        authPhoneMode = phone; authPendingNumber = number; authSignUpMode = signUp;
        frame("login", "Sign in to your study desk", "Sync your 79 NCERT chapters, daily streak, 2019–2025 PYQs, and performance guide across devices", null);
        LiquidGlass.glassButton(this, body, "Continue with Google", R.drawable.ic_external, false, true, this::startGoogle);
        space(body, 12);

        LinearLayout orRow = rowLayout();
        View l1 = new View(this); l1.setBackgroundColor(LINE);
        orRow.addView(l1, new LinearLayout.LayoutParams(0, dp(1), 1));
        TextView orTxt = text("  or continue with  ", 11, MUTED, false);
        orRow.addView(orTxt);
        View l2 = new View(this); l2.setBackgroundColor(LINE);
        orRow.addView(l2, new LinearLayout.LayoutParams(0, dp(1), 1));
        body.addView(orRow);

        segmentedTabs(body, new String[]{"Phone OTP", "Email"}, phone ? 0 : 1, idx -> login(idx == 0, "", false));

        if (phone) {
            boolean verify = !number.isEmpty();
            GlassControls.GlassSelect ccSelect = verify ? null : new GlassControls.GlassSelect(this, "Country code", COUNTRY_CODES, 0, null);
            if (ccSelect != null) {
                LinearLayout.LayoutParams clp = new LinearLayout.LayoutParams(-1, -2);
                clp.bottomMargin = dp(6);
                body.addView(ccSelect, clp);
            }
            EditText phoneOrOtp = field(body, verify ? "6-digit SMS code" : "Phone number", verify ? InputType.TYPE_CLASS_NUMBER : InputType.TYPE_CLASS_PHONE);
            if (verify) label(body, "6-digit verification code sent to " + number);
            Button submit = button(body, verify ? "Verify code" : "Send SMS code", true, () -> {});
            submit.setOnClickListener(v -> {
                String raw = phoneOrOtp.getText().toString().trim().replaceAll("[\\s()-]", "");
                if (raw.isEmpty()) { phoneOrOtp.setError("Complete this sign-in field."); return; }
                String formatted = verify ? raw : (raw.startsWith("+") ? raw : (ccSelect != null ? COUNTRY_CODES[ccSelect.getSelectedIndex()] : "+91") + raw.replaceAll("^0+", ""));
                if (!verify && !formatted.matches("\\+[1-9]\\d{6,14}")) { phoneOrOtp.setError("Enter a valid mobile number."); return; }
                if (verify && !formatted.matches("\\d{6}")) { phoneOrOtp.setError("Enter the six-digit code."); return; }
                hideKb(phoneOrOtp);
                submit.setEnabled(false);
                task("Contacting AIR…", () -> {
                    try {
                        if (verify) api.verifyCode(number, formatted); else api.requestCode(formatted);
                        return true;
                    } finally { runOnUiThread(() -> submit.setEnabled(true)); }
                }, ignored -> { if (!verify) login(true, formatted, false); else loadAccount(); }, null);
            });
            if (verify) button(body, "Change phone number", false, () -> login(true, "", false));
        } else {
            EditText nameField = signUp ? field(body, "Full name", InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_PERSON_NAME) : null;
            EditText emailField = field(body, "Email address", InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_EMAIL_ADDRESS);
            emailField.setAutofillHints(View.AUTOFILL_HINT_EMAIL_ADDRESS);
            EditText passField = field(body, "Password", InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_PASSWORD);
            passField.setAutofillHints(View.AUTOFILL_HINT_PASSWORD);

            Button submit = button(body, signUp ? "Create account" : "Sign in", true, () -> {});
            submit.setOnClickListener(v -> {
                String em = emailField.getText().toString().trim();
                String pw = passField.getText().toString();
                if (em.isEmpty() || pw.isEmpty()) { emailField.setError("Complete both sign-in fields."); return; }
                hideKb(emailField);
                submit.setEnabled(false);
                task("Contacting AIR…", () -> {
                    try {
                        if (signUp) return api.signUp(em, pw, nameField == null ? "" : nameField.getText().toString());
                        api.password(em, pw);
                        return true;
                    } finally { runOnUiThread(() -> submit.setEnabled(true)); }
                }, signedIn -> {
                    if (signedIn) loadAccount();
                    else { login(false, "", false); label(body, "Account created. Check your inbox or sign in directly."); }
                }, null);
            });
            button(body, signUp ? "Already have an account? Sign in" : "Create a new account", false, () -> login(false, "", !signUp));
            if (!signUp) {
                button(body, "Forgot password?", false, () -> {
                    String em = emailField.getText().toString().trim();
                    if (em.isEmpty()) { emailField.setError("Enter your email address above first."); return; }
                    task("Sending reset link…", () -> { api.resetPassword(em); return true; },
                            ok -> label(body, "Password reset link sent. Check your inbox."), null);
                });
            }
        }
    }

    private void hideKb(View v) {
        ((android.view.inputmethod.InputMethodManager) getSystemService(INPUT_METHOD_SERVICE)).hideSoftInputFromWindow(v.getWindowToken(), 0);
    }

    private void loadAccount() {
        frame("account", "Opening your library", "", null);
        button(body, "Switch account", false, this::signOut);
        task("Verifying your profile…", () -> {
            JSONObject p = api.profile();
            JSONObject ctx = null;
            try { ctx = api.fetchMyAccessContext(); } catch (Exception ignored) {}
            return new Object[]{p, ctx};
        }, res -> {
            profile = (JSONObject) res[0];
            applyAccessContext((JSONObject) res[1]);
            loadLibrary();
        }, this::loadAccount);
    }

    private void loadLibrary() {
        frame("loading", "Study library", "", this::account);
        task("Loading published chapters…", api::catalog, rows -> {
            catalog = rows;
            hydrateUserSignals();
            home();
        }, this::loadLibrary);
    }

    private void hydrateUserSignals() {
        if (api.currentUserId() == null) return;
        signalsHydrated = true;
        runBg(() -> {
            Map<String, String> prog = api.chapterProgress();
            JSONArray bms = api.bookmarks();
            List<String> dates = api.studyDates();
            JSONArray hist = api.history();
            return new Object[]{prog, bms, dates, hist};
        }, res -> {
            @SuppressWarnings("unchecked") Map<String, String> p = (Map<String, String>) res[0];
            JSONArray bms = (JSONArray) res[1];
            @SuppressWarnings("unchecked") List<String> dates = (List<String>) res[2];
            JSONArray hist = (JSONArray) res[3];
            progressMap.clear(); progressMap.putAll(p);
            bookmarkedIds.clear(); mistakeIds.clear();
            for (int i = 0; i < bms.length(); i++) {
                JSONObject b = bms.optJSONObject(i);
                if (b == null) continue;
                String qid = b.optString("question_id");
                bookmarkedIds.add(qid);
                if ("mistake".equals(b.optString("source"))) mistakeIds.add(qid);
            }
            studyDates = dates;
            recentAttempts = hist == null ? new JSONArray() : hist;
            if ("home".equals(screen) && homeStatsHost != null && homeStatsHost.isAttachedToWindow()) {
                renderHomeHeroHeader(homeStatsHost);
            }
        }, err -> {});
    }

    static String name(String s) { return s == null || s.isEmpty() ? "" : Character.toUpperCase(s.charAt(0)) + s.substring(1); }

    @Override void navigate(String section) {
        practicePicker = false;
        paperYear = 0;
        switch (section) {
            case "Home": home(); break;
            case "Study": directory(false); break;
            case "Exams": exams(); break;
            case "Profile": account(); break;
            case "Admin": admin(); break;
            default: throw new IllegalArgumentException(section);
        }
    }

    @Override void redrawScreen() {
        switch (screen) {
            case "login": login(authPhoneMode, authPendingNumber, authSignUpMode); break;
            case "study": directory(practicePicker); break;
            case "list": list(); break;
            case "chapter": chapter(false); break;
            case "lesson": renderChapterWithNotes(); break;
            case "revision": revision(); break;
            case "slides": loadSlides(); break;
            case "practiceSetup": practiceSetup(); break;
            case "exams": if (practicePicker) directory(true); else exams(); break;
            case "papers": papers(); break;
            case "paper": paper(paperYear); break;
            case "question": renderQuestion(); break;
            case "result": renderResultScreen(); break;
            case "profile": account(); break;
            case "settings": settings(); break;
            case "admin": admin(); break;
            default: home();
        }
    }

    @Override boolean isAdmin() {
        return profile != null
                && "admin".equals(profile.optString("role"))
                && api != null
                && api.currentUserId() != null
                && api.currentUserId().equals(profile.optString("id"))
                && !userSuspended;
    }

    void applyAccessContext(JSONObject ctx) {
        if (ctx == null) {
            userTier = "free";
            userSuspended = false;
            suspendedReason = "";
            featureGates = null;
            return;
        }
        userTier = ctx.optString("tier", "free");
        userSuspended = ctx.optBoolean("is_suspended", false);
        suspendedReason = ctx.optString("suspended_reason", "");
        featureGates = ctx.optJSONObject("feature_gates");
        if (profile != null && !ctx.optString("role", "").isEmpty()) {
            try { profile.put("role", ctx.optString("role")); } catch (JSONException ignored) {}
        }
    }

    private static int tierRank(String t) {
        if ("pro".equalsIgnoreCase(t)) return 2;
        if ("plus".equalsIgnoreCase(t)) return 1;
        return 0;
    }

    String requiredTierFor(String featureKey) {
        if (featureGates == null) return "free";
        return featureGates.optString(featureKey, "free");
    }

    boolean canAccessFeature(String featureKey) {
        if (isAdmin()) return true;
        return tierRank(userTier) >= tierRank(requiredTierFor(featureKey));
    }

    interface AdminAction { void run() throws Exception; }

    void admin() {
        if (!isAdmin()) {
            home();
            LiquidGlass.showToast(this, "Admin privileges required.", true);
            return;
        }
        frame("admin", "Admin Console", "Users, subscriptions, syllabus & access controls", this::home);
        AdminViews.renderAdminConsole(this);
    }

    void loadAdminWorkspace() {
        task("Loading admin workspace…", () -> {
            JSONArray users = api.adminListUsers();
            JSONArray chs = api.adminListChapters();
            JSONArray reps = api.adminListReports();
            JSONObject ctx = null;
            try { ctx = api.fetchMyAccessContext(); } catch (Exception ignored) {}
            return new Object[]{users, chs, reps, ctx};
        }, res -> {
            adminUsers = (JSONArray) res[0];
            adminChapters = (JSONArray) res[1];
            adminReports = (JSONArray) res[2];
            if (res[3] instanceof JSONObject) applyAccessContext((JSONObject) res[3]);
            adminLoaded = true;
            if ("admin".equals(screen)) admin();
        }, this::admin);
    }

    void loadAdminQBank(String chapterId) {
        task("Loading chapter MCQs…", () -> api.questions(chapterId), rows -> {
            adminQuestions = rows;
            adminQBankLoadedId = chapterId;
            if ("admin".equals(screen)) admin();
        }, () -> { adminQBankLoadedId = ""; admin(); });
    }

    void adminRunAction(String loadingMsg, AdminAction action, String successToast) {
        task(loadingMsg, () -> {
            action.run();
            JSONArray users = api.adminListUsers();
            JSONArray chs = api.adminListChapters();
            JSONArray reps = api.adminListReports();
            return new Object[]{users, chs, reps};
        }, res -> {
            adminUsers = (JSONArray) res[0];
            adminChapters = (JSONArray) res[1];
            adminReports = (JSONArray) res[2];
            adminLoaded = true;
            if ("admin".equals(screen)) admin();
            if (successToast != null && !successToast.isEmpty()) {
                LiquidGlass.showToast(this, successToast, false);
            }
        }, this::admin);
    }

    private void renderSuspendedScreen() {
        frame("login", "Account paused", "Your AIR access is currently suspended by an administrator.", null);
        LinearLayout box = card(body, 16, 18);
        box.addView(text("Account suspended", 16, NEG, true));
        space(box, 6);
        box.addView(text(suspendedReason.isEmpty()
                ? "Please contact your AIR administrator or switch to another account."
                : suspendedReason, 13, MUTED, false));
        space(box, 12);
        LiquidGlass.glassButton(this, box, "Sign out", 0, true, true, this::signOut);
    }

    private void renderLockedFeatureCard(String featureName, String tier) {
        LinearLayout lock = card(body, 16, 20);
        lock.addView(text(featureName + " locked", 16, INK, true));
        space(lock, 4);
        lock.addView(text("This resource currently requires AIR " + name(tier) + " plan.", 13, MUTED, false));
        space(lock, 10);
        LiquidGlass.glassButton(this, lock, "View Profile & Plan", 0, true, true, this::account);
    }

    private String profileDisplayName() {
        if (profile != null && !profile.isNull("full_name")) {
            String raw = profile.optString("full_name", "").trim();
            if (!raw.isEmpty()) return raw;
        }
        return "AIR Aspirant";
    }

    private String profileHandle() {
        String clean = profileDisplayName().toLowerCase(Locale.ROOT).replaceAll("[^a-z0-9]", "");
        return "@" + (clean.isEmpty() ? "airaspirant" : clean);
    }

    @Override String profileInitial() {
        String n = profileDisplayName();
        return n.isEmpty() ? "A" : String.valueOf(Character.toUpperCase(n.charAt(0)));
    }

    @Override void quickSearch() {
        focusSearch = true;
        practicePicker = false;
        paperYear = 0;
        openList("");
    }

    @Override void refreshCurrentScreen(Runnable onDone) {
        final String curRoute = screen;
        if (("chapter".equals(curRoute) || "lesson".equals(curRoute) || "revision".equals(curRoute)) && chapter != null) {
            final String chId = chapter.optString("id");
            runBg(() -> {
                JSONObject notes = api.notes(chId);
                JSONArray maps = "revision".equals(curRoute) ? api.mindmaps(chId) : mindmaps;
                Map<String, String> prog = api.currentUserId() != null ? api.chapterProgress() : progressMap;
                return new Object[]{notes, maps, prog};
            }, res -> {
                if (res[0] instanceof JSONObject) {
                    JSONObject n = (JSONObject) res[0];
                    try { n.put("_id", chId); } catch (JSONException ignored) {}
                    synopsis = n;
                }
                if (res[1] instanceof JSONArray) mindmaps = (JSONArray) res[1];
                if (res[2] instanceof Map) {
                    @SuppressWarnings("unchecked") Map<String, String> p = (Map<String, String>) res[2];
                    progressMap.clear();
                    progressMap.putAll(p);
                }
                if (onDone != null) onDone.run();
                if (curRoute.equals(screen)) redrawScreen();
            }, err -> {
                if (onDone != null) onDone.run();
                LiquidGlass.showToast(this, "Could not refresh chapter content.", true);
            });
            return;
        }
        if ("slides".equals(curRoute) && chapter != null) {
            final String chId = chapter.optString("id");
            runBg(() -> {
                java.io.File cached = new java.io.File(getCacheDir(), "slides_" + chId + ".pdf");
                if (cached.exists()) cached.delete();
                return true;
            }, ok -> {
                if (onDone != null) onDone.run();
                if ("slides".equals(screen)) loadSlides();
            }, err -> {
                if (onDone != null) onDone.run();
                LiquidGlass.showToast(this, "Could not reload slides.", true);
            });
            return;
        }
        runBg(() -> {
            JSONArray freshCatalog = api.catalog();
            JSONObject freshProfile = profile;
            Map<String, String> prog = progressMap;
            JSONArray bms = null;
            List<String> dates = studyDates;
            JSONArray hist = recentAttempts;
            if (api.currentUserId() != null) {
                try { freshProfile = api.profile(); } catch (Exception ignored) {}
                try { prog = api.chapterProgress(); } catch (Exception ignored) {}
                try { bms = api.bookmarks(); } catch (Exception ignored) {}
                try { dates = api.studyDates(); } catch (Exception ignored) {}
                try { hist = api.history(); } catch (Exception ignored) {}
            }
            return new Object[]{freshCatalog, freshProfile, prog, bms, dates, hist};
        }, res -> {
            if (res[0] instanceof JSONArray) catalog = (JSONArray) res[0];
            if (res[1] instanceof JSONObject) profile = (JSONObject) res[1];
            if (res[2] instanceof Map) {
                @SuppressWarnings("unchecked") Map<String, String> p = (Map<String, String>) res[2];
                progressMap.clear();
                progressMap.putAll(p);
            }
            if (res[3] instanceof JSONArray) {
                JSONArray bms = (JSONArray) res[3];
                bookmarkedIds.clear();
                mistakeIds.clear();
                for (int i = 0; i < bms.length(); i++) {
                    JSONObject b = bms.optJSONObject(i);
                    if (b == null) continue;
                    String qid = b.optString("question_id");
                    bookmarkedIds.add(qid);
                    if ("mistake".equals(b.optString("source"))) mistakeIds.add(qid);
                }
            }
            if (res[4] instanceof List) {
                @SuppressWarnings("unchecked") List<String> d = (List<String>) res[4];
                studyDates = d;
            }
            if (res[5] instanceof JSONArray) recentAttempts = (JSONArray) res[5];
            signalsHydrated = true;
            if (onDone != null) onDone.run();
            if (curRoute.equals(screen)) redrawScreen();
        }, err -> {
            if (onDone != null) onDone.run();
            LiquidGlass.showToast(this, "Check connection to reload.", true);
        });
    }

    @Override String resolvedAvatarUrl() {
        return api == null ? "" : api.resolvedAvatarUrl(profile);
    }

    @Override void openAccountMenu() {
        final android.app.Dialog[] ref = new android.app.Dialog[1];
        String displayName = profileDisplayName();
        String handle = profileHandle();
        int targetYear = profile == null ? 0 : profile.optInt("target_year", 0);
        String handleSub = handle + (targetYear > 0 ? " · NEET " + targetYear : "");

        ref[0] = GlassControls.showDialog(this, "Switch account", handleSub, box -> {
            LinearLayout activeRow = rowLayout();
            activeRow.setGravity(Gravity.CENTER_VERTICAL);
            activeRow.setPadding(dp(12), dp(12), dp(12), dp(12));
            activeRow.setBackground(LiquidGlass.surfaceDrawable(this, mode, WHITE, LINE, 16, 0.78f, false));
            FrameLayout av = AvatarHelper.makeAvatarView(this, resolvedAvatarUrl(), profileInitial(), 42, null, null);
            activeRow.addView(av, new LinearLayout.LayoutParams(dp(42), dp(42)));
            spaceRow(activeRow, 12);

            LinearLayout meta = column();
            meta.addView(text(displayName, 15, INK, true));
            meta.addView(text(handle, 12, MUTED, false));
            activeRow.addView(meta, new LinearLayout.LayoutParams(0, -2, 1));
            activeRow.addView(glyph(R.drawable.ic_check, BLUE), dp(20), dp(20));
            box.addView(activeRow, new LinearLayout.LayoutParams(-1, -2));

            space(box, 12);
            divider(box);
            space(box, 6);

            addAccountSheetRow(box, R.drawable.ic_add, "Add account", () -> {
                if (ref[0] != null) ref[0].dismiss();
                openSwitchConfirmDialog();
            });
            addAccountSheetRow(box, R.drawable.ic_manage_accounts, "Manage accounts", () -> {
                if (ref[0] != null) ref[0].dismiss();
                account();
            });
            if (isAdmin()) {
                addAccountSheetRow(box, R.drawable.ic_shield, "Admin Console", () -> {
                    if (ref[0] != null) ref[0].dismiss();
                    admin();
                });
            }
            addAccountSheetRow(box, R.drawable.ic_settings, "Settings", () -> {
                if (ref[0] != null) ref[0].dismiss();
                if (!"settings".equals(screen)) settingsReturn = screen;
                settings();
            });
        }, footer -> LiquidGlass.glassButton(this, footer, "Close", 0, false, true, () -> {
            if (ref[0] != null) ref[0].dismiss();
        }));
    }

    private void addAccountSheetRow(LinearLayout parent, int iconRes, String labelText, Runnable action) {
        LinearLayout row = rowLayout();
        row.setGravity(Gravity.CENTER_VERTICAL);
        row.setMinimumHeight(dp(50));
        row.setPadding(dp(10), dp(10), dp(10), dp(10));
        row.addView(glyph(iconRes, INK), dp(22), dp(22));
        spaceRow(row, 16);
        row.addView(text(labelText, 15, INK, true), new LinearLayout.LayoutParams(0, -2, 1));
        LiquidGlass.attachPressSwell(row, true, action);
        parent.addView(row, new LinearLayout.LayoutParams(-1, -2));
    }

    private String settingsReturn = "home";

    void settings() {
        frame("settings", "Settings", "Appearance, glass & study defaults", () -> {
            String dest = settingsReturn;
            if (dest == null || dest.equals("settings")) dest = "home";
            screen = dest;
            redrawScreen();
        });
        SettingsViews.renderSettings(
                this,
                profile,
                this::account,
                this::saveTargetYear,
                checked -> recallState[0] = checked);
    }

    private void saveTargetYear(int yr) {
        saveProfileUpdate(yr, null, () -> LiquidGlass.showToast(this, "Target exam year set to " + yr, false), null);
    }

    void saveDisplayName(String fullName, Runnable onDone, java.util.function.Consumer<String> onErr) {
        saveProfileNameAndBio(fullName, profile == null ? "" : profile.optString("bio", ""), onDone, onErr);
    }

    void saveProfileNameAndBio(String fullName, String bioVal, Runnable onDone, java.util.function.Consumer<String> onErr) {
        try {
            JSONObject patch = new JSONObject();
            patch.put("full_name", fullName.trim());
            patch.put("bio", bioVal == null ? "" : bioVal.trim());
            saveProfileFieldsPatch(patch, onDone, onErr, "Profile details saved");
        } catch (JSONException e) {
            if (onErr != null) onErr.accept("Invalid profile text.");
        }
    }

    void savePrepTrack(String track) {
        try {
            saveProfileFieldsPatch(new JSONObject().put("prep_track", track), null, null, "Preparation track updated");
        } catch (JSONException ignored) {}
    }

    void saveDailyGoal(int goal) {
        try {
            saveProfileFieldsPatch(new JSONObject().put("daily_goal", goal), null, null, "Daily target set to " + goal + " Q");
        } catch (JSONException ignored) {}
    }

    void saveProfileFieldsPatch(JSONObject patch, Runnable onDone, java.util.function.Consumer<String> onErr, String toastMsg) {
        if (profileSaving) return;
        if (profile == null) {
            LiquidGlass.showToast(this, "Sign in to update your profile.", false);
            return;
        }
        profileSaving = true;
        runBg(() -> {
            api.updateProfileFields(patch);
            return true;
        }, ok -> {
            profileSaving = false;
            try {
                java.util.Iterator<String> keys = patch.keys();
                while (keys.hasNext()) {
                    String k = keys.next();
                    profile.put(k, patch.get(k));
                }
            } catch (JSONException ignored) {}
            if ("profile".equals(screen) || "settings".equals(screen) || "home".equals(screen)) {
                int sy = scroll != null ? scroll.getScrollY() : 0;
                redrawScreen();
                if (scroll != null && sy > 0) scroll.post(() -> { if (scroll != null) scroll.scrollTo(0, sy); });
            }
            if (toastMsg != null && !toastMsg.isEmpty()) LiquidGlass.showToast(this, toastMsg, false);
            if (onDone != null) onDone.run();
        }, err -> {
            profileSaving = false;
            String reason = err instanceof java.net.UnknownHostException
                    ? "Check your internet connection."
                    : (err.getLocalizedMessage() == null || err.getLocalizedMessage().trim().isEmpty()
                    ? "Unable to save changes." : err.getLocalizedMessage());
            if (onErr != null) onErr.accept(reason);
            else LiquidGlass.showToast(this, reason, true);
        });
    }

    void pickProfileAvatar() {
        Intent pick = new Intent(Intent.ACTION_GET_CONTENT);
        pick.setType("image/*");
        pick.addCategory(Intent.CATEGORY_OPENABLE);
        try {
            startActivityForResult(Intent.createChooser(pick, "Choose profile picture"), REQ_PICK_AVATAR);
        } catch (Exception e) {
            LiquidGlass.showToast(this, "No image picker available on this device.", true);
        }
    }

    void captureProfileAvatar() {
        try {
            java.io.File dir = new java.io.File(getCacheDir(), "avatars");
            if (!dir.exists()) dir.mkdirs();
            java.io.File photoFile = new java.io.File(dir, "capture_" + System.currentTimeMillis() + ".jpg");
            pendingCaptureUri = androidx.core.content.FileProvider.getUriForFile(this, "dev.air.study.fileprovider", photoFile);
            Intent cam = new Intent(android.provider.MediaStore.ACTION_IMAGE_CAPTURE);
            cam.putExtra(android.provider.MediaStore.EXTRA_OUTPUT, pendingCaptureUri);
            cam.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
            startActivityForResult(cam, REQ_CAPTURE_AVATAR);
        } catch (Exception e) {
            LiquidGlass.showToast(this, "Camera unavailable on this device.", true);
        }
    }

    @Override protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (resultCode != RESULT_OK) return;
        Uri chosen = null;
        if (requestCode == REQ_PICK_AVATAR && data != null) {
            chosen = data.getData();
        } else if (requestCode == REQ_CAPTURE_AVATAR) {
            chosen = pendingCaptureUri;
        }
        if (chosen == null) return;
        AvatarHelper.showCropDialog(this, chosen, jpegBytes -> {
            if (profileSaving || profile == null) return;
            profileSaving = true;
            LiquidGlass.showToast(this, "Uploading profile picture…", false);
            runBg(() -> api.uploadAvatarBytes(jpegBytes), uploadedUrl -> {
                profileSaving = false;
                try {
                    String prev = profile.optString("avatar_url", "");
                    AvatarHelper.clearCache(prev);
                    profile.put("avatar_url", uploadedUrl);
                } catch (JSONException ignored) {}
                redrawScreen();
                LiquidGlass.showToast(this, "Profile picture updated", false);
            }, err -> {
                profileSaving = false;
                LiquidGlass.showToast(this, err.getLocalizedMessage() == null ? "Upload failed." : err.getLocalizedMessage(), true);
            });
        });
    }

    void removeProfileAvatar() {
        if (profileSaving || profile == null) return;
        profileSaving = true;
        runBg(() -> { api.removeCustomAvatar(); return true; }, ok -> {
            profileSaving = false;
            try {
                AvatarHelper.clearCache(profile.optString("avatar_url", ""));
                profile.put("avatar_url", "");
            } catch (JSONException ignored) {}
            redrawScreen();
            LiquidGlass.showToast(this, api.googleAvatarUrl().isEmpty()
                    ? "Profile picture removed" : "Reverted to Google photo", false);
        }, err -> {
            profileSaving = false;
            LiquidGlass.showToast(this, "Could not update profile picture.", true);
        });
    }

    void openSetPasswordDialog() {
        final android.app.Dialog[] ref = new android.app.Dialog[1];
        final EditText[] pwdIn = new EditText[1];
        final TextView[] errTv = new TextView[1];
        ref[0] = GlassControls.showDialog(this, "Set / change password", "Choose a password with at least 6 characters.", box -> {
            pwdIn[0] = GlassControls.glassInput(this, box, "New password (min 6 chars)",
                    InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_PASSWORD);
            errTv[0] = text("", 12, NEG, true);
            errTv[0].setVisibility(View.GONE);
            box.addView(errTv[0]);
        }, footer -> {
            LiquidGlass.glassButton(this, footer, "Update password", 0, true, true, () -> {
                String p = pwdIn[0].getText().toString();
                if (p.length() < 6) {
                    errTv[0].setText("Enter at least 6 characters.");
                    errTv[0].setVisibility(View.VISIBLE);
                    return;
                }
                if (profileSaving) return;
                profileSaving = true;
                runBg(() -> { api.updatePassword(p); return true; }, ok -> {
                    profileSaving = false;
                    if (ref[0] != null && ref[0].isShowing()) ref[0].dismiss();
                    LiquidGlass.showToast(this, "Password updated", false);
                }, err -> {
                    profileSaving = false;
                    errTv[0].setText(err.getLocalizedMessage() == null ? "Failed to update password." : err.getLocalizedMessage());
                    errTv[0].setVisibility(View.VISIBLE);
                });
            });
            LiquidGlass.glassButton(this, footer, "Cancel", 0, false, true, () -> {
                if (ref[0] != null) ref[0].dismiss();
            });
        });
    }

    void signOutAllDevices() {
        frame("logout", "Signing out everywhere", "", null);
        task("Revoking active sessions…", () -> { try { api.logoutAllDevices(); } catch (Exception ignored) {} return true; }, ok -> {
            signOut();
        }, null);
    }

    void saveProfileUpdate(Integer yr, String fullName, Runnable onDone, java.util.function.Consumer<String> onErr) {
        if (profileSaving) return;
        if (profile == null) {
            LiquidGlass.showToast(this, "Sign in to update your profile.", false);
            return;
        }
        profileSaving = true;
        if ("profile".equals(screen) || "settings".equals(screen)) {
            int sy = scroll != null ? scroll.getScrollY() : 0;
            redrawScreen();
            if (scroll != null && sy > 0) scroll.post(() -> { if (scroll != null) scroll.scrollTo(0, sy); });
        }
        runBg(() -> {
            if (yr != null && fullName == null) api.updateTargetYear(yr);
            else api.updateProfile(yr, fullName);
            return true;
        }, ok -> {
            profileSaving = false;
            try {
                if (yr != null) profile.put("target_year", yr);
                if (fullName != null) profile.put("full_name", fullName.trim());
            } catch (JSONException ignored) {}
            if ("profile".equals(screen) || "settings".equals(screen) || "home".equals(screen)) {
                int sy = scroll != null ? scroll.getScrollY() : 0;
                redrawScreen();
                if (scroll != null && sy > 0) scroll.post(() -> { if (scroll != null) scroll.scrollTo(0, sy); });
            }
            if (onDone != null) onDone.run();
        }, err -> {
            profileSaving = false;
            if ("profile".equals(screen) || "settings".equals(screen)) {
                int sy = scroll != null ? scroll.getScrollY() : 0;
                redrawScreen();
                if (scroll != null && sy > 0) scroll.post(() -> { if (scroll != null) scroll.scrollTo(0, sy); });
            }
            String reason = err instanceof java.net.UnknownHostException
                    ? "Check your internet connection."
                    : (err.getLocalizedMessage() == null || err.getLocalizedMessage().trim().isEmpty()
                    ? "Unable to save changes." : err.getLocalizedMessage());
            if (onErr != null) onErr.accept(reason);
            else LiquidGlass.showToast(this, reason, true);
        });
    }

    void sendAccountPasswordReset() {
        String email = api.currentUserEmail();
        if (email == null || email.trim().isEmpty() || profileSaving) return;
        profileSaving = true;
        runBg(() -> {
            api.resetPassword(email);
            return true;
        }, ok -> {
            profileSaving = false;
            LiquidGlass.showToast(this, "Password reset email sent to " + email, false);
        }, err -> {
            profileSaving = false;
            LiquidGlass.showToast(this, err.getLocalizedMessage() == null ? "Unable to send reset email." : err.getLocalizedMessage(), true);
        });
    }

    boolean needsTargetYearOnboarding() {
        if (api.currentUserId() == null || profile == null) return false;
        int yr = profile.isNull("target_year") ? 0 : profile.optInt("target_year", 0);
        return yr <= 0 || !api.isTargetYearSelected();
    }

    void maybeShowTargetYearOnboarding() {
        if (!needsTargetYearOnboarding()) return;
        if (onboardingDialog != null && onboardingDialog.isShowing()) return;
        openTargetYearOnboardingDialog();
    }

    void openTargetYearOnboardingDialog() {
        if (profile == null) return;
        int cur = profile.isNull("target_year") ? 0 : profile.optInt("target_year", 0);
        final int[] selectedYear = {cur >= 2026 && cur <= 2029 ? cur : 0};
        String existingName = profile.isNull("full_name") ? "" : profile.optString("full_name", "").trim();
        String phone = api.currentUserPhone();
        boolean missingName = existingName.isEmpty() || (!phone.isEmpty() && existingName.equals(phone));

        final android.app.Dialog[] ref = new android.app.Dialog[1];
        final EditText[] nameBox = new EditText[1];
        final TextView[] errView = new TextView[1];
        final LinearLayout[] ctaRef = new LinearLayout[1];

        ref[0] = GlassControls.showDialog(
                this,
                "",
                null,
                false,
                box -> {
                    LinearLayout brand = rowLayout();
                    brand.setGravity(Gravity.CENTER_VERTICAL);
                    brand.addView(new LiquidGlass.AirLogoMarkView(this, mode, BLUE, INK, false), dp(28), dp(28));
                    spaceRow(brand, 8);
                    brand.addView(text("AIR", 14, INK, true));
                    spaceRow(brand, 6);
                    brand.addView(mono("NEET-UG", 11, MUTED, false));
                    box.addView(brand);
                    space(box, 10);

                    box.addView(text("Which year are you preparing for NEET-UG?", 18, INK, true));
                    space(box, 4);
                    box.addView(text(
                            "This personalizes your study plan and goal tracking. You can update it anytime in Profile settings.",
                            12, MUTED, false));
                    space(box, 12);

                    if (missingName) {
                        box.addView(text("Your name (optional)", 12, MUTED, true));
                        space(box, 4);
                        nameBox[0] = GlassControls.glassInput(this, box, "Enter your name",
                                android.text.InputType.TYPE_CLASS_TEXT | android.text.InputType.TYPE_TEXT_VARIATION_PERSON_NAME);
                        nameBox[0].setText(existingName);
                    }

                    int[] yrs = SettingsViews.TARGET_YEARS;
                    String[] hints = {"Upcoming attempt", "Class 12 / Dropper", "Class 11 start", "Early foundation"};
                    LinearLayout[] tiles = new LinearLayout[yrs.length];
                    ImageView[] checks = new ImageView[yrs.length];

                    Runnable syncGrid = () -> {
                        for (int i = 0; i < yrs.length; i++) {
                            boolean active = selectedYear[0] == yrs[i];
                            tiles[i].setBackground(active
                                    ? strokeBg(ACCENT_SOFT, BLUE, 16)
                                    : LiquidGlass.surfaceDrawable(this, mode, WHITE, LINE, 16, 0.72f, false));
                            checks[i].setVisibility(active ? View.VISIBLE : View.INVISIBLE);
                        }
                    };

                    for (int r = 0; r < 2; r++) {
                        LinearLayout row = rowLayout();
                        for (int c = 0; c < 2; c++) {
                            int idx = r * 2 + c;
                            int yr = yrs[idx];
                            LinearLayout tile = column();
                            tile.setPadding(dp(12), dp(12), dp(12), dp(12));
                            tile.setContentDescription("Onboarding NEET " + yr);

                            LinearLayout top = rowLayout();
                            top.setGravity(Gravity.CENTER_VERTICAL);
                            top.addView(mono("NEET " + yr, 14, INK, true), new LinearLayout.LayoutParams(0, -2, 1));
                            ImageView ck = glyph(R.drawable.ic_check, BLUE);
                            checks[idx] = ck;
                            top.addView(ck, dp(18), dp(18));
                            tile.addView(top);
                            space(tile, 4);
                            tile.addView(text(hints[idx], 12, MUTED, false));
                            tiles[idx] = tile;

                            LiquidGlass.attachPressSwell(tile, true, () -> {
                                if (profileSaving) return;
                                selectedYear[0] = yr;
                                if (errView[0] != null) errView[0].setVisibility(View.GONE);
                                syncGrid.run();
                            });

                            LinearLayout.LayoutParams tlp = new LinearLayout.LayoutParams(0, -2, 1);
                            if (c > 0) tlp.leftMargin = dp(8);
                            row.addView(tile, tlp);
                        }
                        LinearLayout.LayoutParams rlp = new LinearLayout.LayoutParams(-1, -2);
                        if (r > 0) rlp.topMargin = dp(8);
                        box.addView(row, rlp);
                    }
                    syncGrid.run();

                    errView[0] = text("", 12, NEG, true);
                    errView[0].setPadding(0, dp(8), 0, 0);
                    errView[0].setVisibility(View.GONE);
                    box.addView(errView[0]);
                },
                footer -> ctaRef[0] = LiquidGlass.glassButton(this, footer, "Save & continue", 0, true, true, () -> {
                    if (profileSaving) return;
                    if (selectedYear[0] <= 0) {
                        errView[0].setText("Select the NEET-UG year you are preparing for.");
                        errView[0].setVisibility(View.VISIBLE);
                        return;
                    }
                    String typedName = nameBox[0] == null ? "" : nameBox[0].getText().toString().trim();
                    if (ctaRef[0] != null) ctaRef[0].setAlpha(0.55f);
                    saveProfileUpdate(selectedYear[0], typedName.isEmpty() ? null : typedName, () -> {
                        if (ref[0] != null && ref[0].isShowing()) ref[0].dismiss();
                        onboardingDialog = null;
                        LiquidGlass.showToast(this, "Target exam year set to NEET " + selectedYear[0], false);
                    }, msg -> {
                        if (ctaRef[0] != null) ctaRef[0].setAlpha(1f);
                        errView[0].setText(msg);
                        errView[0].setVisibility(View.VISIBLE);
                    });
                }));
        onboardingDialog = ref[0];
    }

    void openSwitchConfirmDialog() {
        final android.app.Dialog[] ref = new android.app.Dialog[1];
        ref[0] = GlassControls.showDialog(this, "Add or switch account?",
                "Sign out of this session to log in with another AIR account.", dBody -> {
            GlassControls.SlideToConfirm slide = new GlassControls.SlideToConfirm(
                    this, "Slide to switch account", "Signing out…", "Signed out", () -> {
                if (ref[0] != null) ref[0].dismiss();
                signOut();
            });
            dBody.addView(slide, new LinearLayout.LayoutParams(-1, -2));
        }, footer -> LiquidGlass.glassButton(this, footer, "Cancel", 0, false, true, () -> {
            if (ref[0] != null) ref[0].dismiss();
        }));
    }

    private void openSettingsDialog() {
        final android.app.Dialog[] ref = new android.app.Dialog[1];
        ref[0] = GlassControls.showDialog(this, "Settings", "Appearance & exam preferences", box -> {
            box.addView(text("Appearance", 13, MUTED, true));
            space(box, 8);
            String[] themeNames = {"Light", "Graphite", "OLED"};
            LinearLayout themeRow = rowLayout();
            for (int m = 0; m < 3; m++) {
                final int targetMode = m;
                boolean active = m == mode;
                TextView pill = text(themeNames[m], 12, active ? BLUE : INK, active);
                pill.setGravity(Gravity.CENTER);
                pill.setMinHeight(dp(42));
                pill.setPadding(dp(6), dp(6), dp(6), dp(6));
                pill.setBackground(active
                        ? LiquidGlass.tintedGlassDrawable(this, ColorUtils.setAlphaComponent(BLUE, 32), BLUE, 12)
                        : LiquidGlass.surfaceDrawable(this, mode, WHITE, LINE, 12, 0.78f, false));
                LiquidGlass.attachPressSwell(pill, true, () -> {
                    getSharedPreferences("appearance", MODE_PRIVATE).edit().putInt("mode", targetMode).apply();
                    if (ref[0] != null) ref[0].dismiss();
                    redrawScreen();
                });
                LinearLayout.LayoutParams plp = new LinearLayout.LayoutParams(0, -2, 1);
                if (m > 0) plp.leftMargin = dp(6);
                themeRow.addView(pill, plp);
            }
            box.addView(themeRow, new LinearLayout.LayoutParams(-1, -2));

            if (profile != null) {
                space(box, 14);
                box.addView(text("Target exam year", 13, MUTED, true));
                space(box, 8);
                int curYear = profile.optInt("target_year", 2026);
                String[] years = {"2026", "2027", "2028", "2029", "2030"};
                int idx = 0;
                for (int i = 0; i < years.length; i++) if (Integer.parseInt(years[i]) == curYear) { idx = i; break; }
                GlassControls.YearReel reel = new GlassControls.YearReel(this, years, idx, chosenIdx -> {
                    int yr = Integer.parseInt(years[chosenIdx]);
                    if (yr != profile.optInt("target_year", 2026)) {
                        task("Updating target year…", () -> { api.updateTargetYear(yr); return yr; },
                                savedYr -> {
                                    try { profile.put("target_year", savedYr); } catch (JSONException ignored) {}
                                    if (ref[0] != null && ref[0].isShowing()) ref[0].dismiss();
                                    redrawScreen();
                                    LiquidGlass.showToast(this, "Target exam year set to " + savedYr, false);
                                }, null);
                    }
                });
                box.addView(reel, new LinearLayout.LayoutParams(-1, -2));
            }
        }, footer -> {
            LiquidGlass.glassButton(this, footer, "Full profile & stats", 0, true, true, () -> {
                if (ref[0] != null) ref[0].dismiss();
                account();
            });
            LiquidGlass.glassButton(this, footer, "Close", 0, false, true, () -> {
                if (ref[0] != null) ref[0].dismiss();
            });
        });
    }

    private void searchEntry(LinearLayout parent, String scopeSubject) {
        String hint = practicePicker ? "Search practice chapters"
                : scopeSubject.isEmpty() ? "Search chapters and topics" : "Search " + name(scopeSubject);
        EditText search = searchField(parent, hint, "", term -> {});
        LinearLayout results = column();
        parent.addView(results);
        final int firstSection = parent.getChildCount();

        search.addTextChangedListener(new android.text.TextWatcher() {
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {}
            public void afterTextChanged(android.text.Editable s) {}
            public void onTextChanged(CharSequence value, int start, int before, int count) {
                String term = value.toString().trim().toLowerCase(Locale.ROOT);
                results.removeAllViews();
                for (int n = firstSection; n < parent.getChildCount(); n++)
                    parent.getChildAt(n).setVisibility(term.isEmpty() ? View.VISIBLE : View.GONE);
                if (term.isEmpty()) return;

                heading(results, "Search results");
                List<Runnable> rows = new ArrayList<>();
                for (int i = 0; i < catalog.length(); i++) {
                    JSONObject c = catalog.optJSONObject(i);
                    if (c == null) continue;
                    String sub = c.optString("subject");
                    if (!scopeSubject.isEmpty() && !scopeSubject.equals(sub)) continue;
                    if (practicePicker && chapterQuestionCount(c) == 0) continue;
                    String lesson = matchLesson(c.optJSONArray("lessons"), term);
                    String context = name(sub) + " / Class " + c.optInt("class_level");
                    if (!(c.optString("title") + " " + context).toLowerCase(Locale.ROOT).contains(term) && lesson.isEmpty()) continue;
                    rows.add(() -> listRow(results, lesson.isEmpty() ? c.optString("title") : lesson,
                            lesson.isEmpty() ? "Chapter · " + context : c.optString("title") + " · " + context,
                            0, INK, "", false, false, () -> {
                                chapter = c; subject = sub; level = c.optInt("class_level"); query = "";
                                hideKb(search);
                                if (practicePicker) practiceSetup();
                                else if (!lesson.isEmpty()) openChapterAtLesson(lesson);
                                else openChapterDefault();
                            }));
                }

                TextView status = text(rows.size() + " matches" + (scopeSubject.isEmpty() ? "" : " in " + name(scopeSubject)), 14, MUTED, false);
                results.addView(status);

                LinearLayout tools = rowLayout();
                tools.setPadding(0, dp(8), 0, dp(8));
                TextView clearBtn = text("Clear search", 13, INK, true);
                clearBtn.setPadding(dp(12), dp(8), dp(12), dp(8));
                clearBtn.setBackground(outline(WHITE, 10));
                interactive(clearBtn, () -> search.setText(""));
                tools.addView(clearBtn);
                if (!scopeSubject.isEmpty()) {
                    spaceRow(tools, 8);
                    TextView allBtn = text("Search all subjects", 13, BLUE, true);
                    allBtn.setPadding(dp(12), dp(8), dp(12), dp(8));
                    allBtn.setBackground(outline(WHITE, 10));
                    interactive(allBtn, () -> { subject = ""; level = 0; query = value.toString(); list(); });
                    tools.addView(allBtn);
                }
                results.addView(tools);

                for (Runnable r : rows) r.run();
                if (rows.isEmpty()) label(results, "No matches for “" + value + "”. Try a chapter name or a shorter phrase.");
            }
        });
    }

    private int chapterQuestionCount(JSONObject c) {
        if (c == null) return 0;
        if (paperYear > 0) {
            JSONObject years = c.optJSONObject("years");
            return years == null ? 0 : years.optInt(String.valueOf(paperYear));
        }
        return c.optInt("question_count");
    }

    private int count(String key) {
        int n = 0;
        for (int i = 0; i < catalog.length(); i++) {
            JSONObject c = catalog.optJSONObject(i);
            if (c != null && key.equals(c.optString("subject")) && (!practicePicker || chapterQuestionCount(c) > 0)) n++;
        }
        return n;
    }

    private void subjects(boolean counts) {
        heading(body, "Subjects");
        int columns = getResources().getConfiguration().screenWidthDp >= 768 ? 4 : 2;
        LinearLayout row = null;
        for (int i = 0; i < SUBJECTS.length; i++) {
            if (i % columns == 0) {
                if (i > 0) space(body, 12);
                row = new LinearLayout(this);
                row.setClipChildren(false);
                row.setClipToPadding(false);
                int extra = Math.round(34 * Math.max(0, getResources().getConfiguration().fontScale - 1));
                body.addView(row, -1, dp((counts ? 132 : 116) + extra));
            } else row.addView(new Space(this), dp(12), 1);
            String key = SUBJECTS[i];
            tile(row, i, name(key), counts ? count(key) + " chapters" : "", () -> openList(key));
        }
    }

    private void examRows(boolean withDescriptions) {
        listRow(body, "Previous-year papers", withDescriptions ? "Take a timed paper by year" : "Choose a paper by year", R.drawable.ic_calendar, "", this::papers);
        listRow(body, "Chapter practice", "Practise questions from one chapter", R.drawable.ic_list, "", () -> directory(true));
    }

    private JSONObject recentChapter() {
        String recent = profile == null ? "" : getSharedPreferences("reading", MODE_PRIVATE).getString(profile.optString("id"), "");
        for (int i = 0; i < catalog.length(); i++) {
            JSONObject ch = catalog.optJSONObject(i);
            if (ch != null && ch.optString("id").equals(recent)) return ch;
        }
        return null;
    }

    private static String timeGreeting() {
        int hour = Calendar.getInstance().get(Calendar.HOUR_OF_DAY);
        if (hour < 5 || hour >= 22) return "Late night";
        if (hour < 12) return "Good morning";
        if (hour < 17) return "Good afternoon";
        return "Good evening";
    }

    private int computeStreakDays() {
        Set<String> activeSet = new HashSet<>(studyDates);
        SimpleDateFormat fmt = new SimpleDateFormat("yyyy-MM-dd", Locale.US);
        Calendar walk = Calendar.getInstance();
        String todayKey = fmt.format(walk.getTime());
        if (!activeSet.contains(todayKey)) walk.add(Calendar.DAY_OF_YEAR, -1);
        int streak = 0;
        while (activeSet.contains(fmt.format(walk.getTime()))) {
            streak++;
            walk.add(Calendar.DAY_OF_YEAR, -1);
        }
        return streak;
    }

    private int computeWeeklyCompletedExams() {
        SimpleDateFormat fmt = new SimpleDateFormat("yyyy-MM-dd", Locale.US);
        Calendar cutoff = Calendar.getInstance();
        cutoff.add(Calendar.DAY_OF_YEAR, -6);
        String minDate = fmt.format(cutoff.getTime());
        int count = 0;
        for (int i = 0; i < recentAttempts.length(); i++) {
            JSONObject a = recentAttempts.optJSONObject(i);
            if (a == null) continue;
            String raw = a.optString("created_at", "");
            if (raw.length() >= 10) {
                String day = raw.substring(0, 10);
                if (day.compareTo(minDate) >= 0) count++;
            } else {
                count++;
            }
        }
        return count;
    }

    private String stackedDisplayName() {
        String raw = profileDisplayName().toUpperCase(Locale.ROOT);
        int sp = raw.indexOf(' ');
        if (sp > 0 && sp < raw.length() - 1) {
            return raw.substring(0, sp) + "\n" + raw.substring(sp + 1);
        }
        return raw;
    }

    int computeTodaySolvedQuestions() {
        String todayKey = new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
        int total = 0;
        for (int i = 0; i < recentAttempts.length(); i++) {
            JSONObject a = recentAttempts.optJSONObject(i);
            if (a == null) continue;
            String raw = a.optString("created_at", "");
            if (raw.length() >= 10 && todayKey.equals(raw.substring(0, 10))) {
                JSONObject resps = a.optJSONObject("responses");
                if (resps != null) {
                    Iterator<String> keys = resps.keys();
                    while (keys.hasNext()) {
                        JSONObject r = resps.optJSONObject(keys.next());
                        if (r != null && !r.isNull("selected_index")) total++;
                    }
                }
            }
        }
        return total;
    }

    private void renderHomeHeroHeader(LinearLayout host) {
        if (topHeroLeft != null) {
            topHeroLeft.removeAllViews();
            topHeroLeft.setVisibility(View.VISIBLE);
            topHeroLeft.setLayoutParams(new LinearLayout.LayoutParams(0, -2, 1));
            if (topHeroLeft.getParent() instanceof LinearLayout) {
                LinearLayout bar = (LinearLayout) topHeroLeft.getParent();
                for (int i = 0; i < bar.getChildCount(); i++) {
                    View child = bar.getChildAt(i);
                    if (child != topHeroLeft && child.getClass() == View.class) {
                        child.setVisibility(View.GONE);
                    }
                }
            }
            TextView greet = text(timeGreeting(), 14, BLUE, true);
            topHeroLeft.addView(greet);
            TextView userTitle = text(stackedDisplayName(), 28, INK, true);
            userTitle.setLetterSpacing(-.025f);
            userTitle.setLineSpacing(0f, 0.96f);
            topHeroLeft.addView(userTitle);
            String bio = profile == null ? "" : profile.optString("bio", "").trim();
            if (!bio.isEmpty()) {
                topHeroLeft.addView(text(bio, 12, MUTED, false));
            }
        }

        host.removeAllViews();
        HorizontalScrollView pillScroll = new HorizontalScrollView(this);
        pillScroll.setHorizontalScrollBarEnabled(false);
        LinearLayout pillsRow = rowLayout();

        int streak = computeStreakDays();
        int weekly = computeWeeklyCompletedExams();
        int todaySolved = computeTodaySolvedQuestions();
        int goal = profile == null ? 45 : Math.max(5, profile.optInt("daily_goal", 45));
        addHomeStatPill(pillsRow, R.drawable.ic_flame, streak + "-day streak", () -> account());
        spaceRow(pillsRow, 8);
        addHomeStatPill(pillsRow, R.drawable.ic_star,
                weekly + (weekly == 1 ? " exam this week" : " exams this week"), () -> account());
        spaceRow(pillsRow, 8);
        addHomeStatPill(pillsRow, R.drawable.ic_check,
                todaySolved + "/" + goal + " Q goal", () -> account());

        pillScroll.addView(pillsRow);
        host.addView(pillScroll, new LinearLayout.LayoutParams(-1, -2));

        LinearLayout subRow = rowLayout();
        subRow.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout.LayoutParams srlp = new LinearLayout.LayoutParams(-1, -2);
        srlp.topMargin = dp(10);
        TextView libTag = text("Study library", 13, MUTED, true);
        subRow.addView(libTag, new LinearLayout.LayoutParams(0, -2, 1));
        if (profile != null && profile.optInt("target_year") > 0) {
            TextView year = mono("NEET " + profile.optInt("target_year"), 12, BLUE, true);
            year.setPadding(dp(11), dp(5), dp(11), dp(5));
            year.setBackground(LiquidGlass.surfaceDrawable(this, mode, WHITE, LINE, 20, 0.78f, false));
            interactive(year, this::account);
            subRow.addView(year);
        }
        host.addView(subRow, srlp);
    }

    private void addHomeStatPill(LinearLayout parent, int iconRes, String labelText, Runnable onClick) {
        LinearLayout pill = rowLayout();
        pill.setGravity(Gravity.CENTER_VERTICAL);
        pill.setPadding(dp(8), dp(7), dp(14), dp(7));
        pill.setBackground(LiquidGlass.surfaceDrawable(this, mode, WHITE, LINE, 24, isDark() ? 0.72f : 0.76f, false));

        FrameLayout badge = new FrameLayout(this);
        android.graphics.drawable.GradientDrawable bg = new android.graphics.drawable.GradientDrawable();
        bg.setShape(android.graphics.drawable.GradientDrawable.OVAL);
        bg.setColor(ACCENT_SOFT);
        badge.setBackground(bg);
        badge.addView(glyph(iconRes, BLUE), new FrameLayout.LayoutParams(dp(14), dp(14), Gravity.CENTER));
        pill.addView(badge, new LinearLayout.LayoutParams(dp(24), dp(24)));

        spaceRow(pill, 8);
        TextView tv = text(labelText, 13, INK, true);
        tv.setSingleLine(true);
        pill.addView(tv);
        LiquidGlass.attachPressSwell(pill, true, onClick);
        parent.addView(pill, new LinearLayout.LayoutParams(-2, -2));
    }

    void home() {
        if (userSuspended && !isAdmin()) { renderSuspendedScreen(); return; }
        practicePicker = false;
        paperYear = 0;
        frame("home", "", "", null);
        homeStatsHost = column();
        body.addView(homeStatsHost);
        renderHomeHeroHeader(homeStatsHost);
        if (!signalsHydrated && api.currentUserId() != null) hydrateUserSignals();
        searchEntry(body, "");
        subjects(false);
        maybeShowTargetYearOnboarding();
        if (openUpdateOnReady) {
            openUpdateOnReady = false;
            AppUpdates.checkOnLaunch(this, true);
        } else if (!launchedUpdateCheck && (onboardingDialog == null || !onboardingDialog.isShowing())) {
            launchedUpdateCheck = true;
            AppUpdates.checkOnLaunch(this, false);
        }
        JSONObject recent = recentChapter();
        if (recent != null) {
            heading(body, "Continue studying");
            int sIdx = subjectIndex(recent.optString("subject"));
            int savedSlide = getSharedPreferences("reading", MODE_PRIVATE).getInt("slide_" + recent.optString("id"), 0);
            String detail = name(recent.optString("subject")) + (savedSlide > 0 ? " · Slide " + savedSlide : "");
            listRow(body, recent.optString("title"), detail, sIdx >= 0 ? SUBJECT_ICONS[sIdx] : R.drawable.ic_study,
                    subjectInk(sIdx), "", false, false, () -> {
                        subject = recent.optString("subject");
                        level = recent.optInt("class_level");
                        chapter = recent;
                        openChapterDefault();
                    });
        }
        heading(body, "Exams");
        examRows(false);
    }

    private void directory(boolean practice) {
        practicePicker = practice;
        if (!practice) paperYear = 0;
        Runnable up = practice ? (paperYear > 0 ? () -> paper(paperYear) : this::exams) : this::home;
        frame(practice ? "exams" : "study", practice ? "Chapter practice" : "Study", "", up);
        if (practice && paperYear > 0) {
            backChip(body, "NEET " + paperYear, 0, 0, () -> paper(paperYear));
            label(body, "Questions from NEET " + paperYear);
        } else if (practice) {
            backChip(body, "Exams", 0, 0, this::exams);
        }
        searchEntry(body, "");
        subjects(true);
    }

    private void exams() {
        practicePicker = false;
        paperYear = 0;
        frame("exams", "Exams", "", this::home);
        space(body, 6);
        examRows(true);
        divider(body);
        if (!bookmarkedIds.isEmpty()) {
            LinearLayout tools = rowLayout();
            LinearLayout.LayoutParams tlp = new LinearLayout.LayoutParams(-1, -2);
            tlp.topMargin = dp(16);
            body.addView(tools, tlp);

            TextView bmBtn = text("Bookmarks", 14, INK, true);
            bmBtn.setPadding(dp(16), dp(11), dp(16), dp(11));
            bmBtn.setMinimumHeight(dp(44));
            bmBtn.setGravity(Gravity.CENTER);
            bmBtn.setBackground(outline(WHITE, 12));
            interactive(bmBtn, () -> loadSpecialDrill("bookmarks", "Bookmarked questions", new ArrayList<>(bookmarkedIds)));
            tools.addView(bmBtn);

            if (!mistakeIds.isEmpty()) {
                spaceRow(tools, 10);
                TextView mkBtn = text("Mistakes", 14, INK, true);
                mkBtn.setPadding(dp(16), dp(11), dp(16), dp(11));
                mkBtn.setMinimumHeight(dp(44));
                mkBtn.setGravity(Gravity.CENTER);
                mkBtn.setBackground(outline(WHITE, 12));
                interactive(mkBtn, () -> loadSpecialDrill("mistakes", "Mistake notebook", new ArrayList<>(mistakeIds)));
                tools.addView(mkBtn);
            }
        }
    }

    private void papers() {
        practicePicker = true;
        paperYear = 0;
        frame("papers", "", "", this::exams);
        backChip(body, "Exams", 0, 0, this::exams);
        TextView h = text("Previous-year papers", 28, INK, true);
        h.setLetterSpacing(-.03f);
        body.addView(h);

        TreeMap<Integer, Map<String, Integer>> yearSubjects = new TreeMap<>(Collections.reverseOrder());
        for (int i = 0; i < catalog.length(); i++) {
            JSONObject ch = catalog.optJSONObject(i);
            JSONObject byYear = ch == null ? null : ch.optJSONObject("years");
            if (byYear == null) continue;
            Iterator<String> keys = byYear.keys();
            while (keys.hasNext()) {
                String key = keys.next();
                if (!key.matches("[0-9]{4}")) continue;
                int yr = Integer.parseInt(key);
                int cnt = byYear.optInt(key);
                if (cnt <= 0) continue;
                Map<String, Integer> map = yearSubjects.computeIfAbsent(yr, k -> new HashMap<>());
                JSONObject sections = ch.optJSONObject("paper_sections");
                JSONObject yrSec = sections == null ? null : sections.optJSONObject(key);
                if (yrSec != null) {
                    for (String s : SUBJECTS) map.merge(s, yrSec.optInt(s), Integer::sum);
                } else {
                    map.merge(ch.optString("subject"), cnt, Integer::sum);
                }
            }
        }

        List<int[]> timed = new ArrayList<>();
        List<int[]> partial = new ArrayList<>();
        for (Map.Entry<Integer, Map<String, Integer>> e : yearSubjects.entrySet()) {
            int sum = 0;
            boolean complete = true;
            for (int v : e.getValue().values()) sum += v;
            for (String s : SUBJECTS) if (e.getValue().getOrDefault(s, 0) < 45) { complete = false; break; }
            if (complete) timed.add(new int[]{e.getKey(), sum});
            else partial.add(new int[]{e.getKey(), sum});
        }

        heading(body, "Timed papers");
        for (int[] p : timed)
            inlineDetailRow(body, "NEET " + p[0], "180 questions", () -> paper(p[0]));
        if (!timed.isEmpty()) divider(body);
        else label(body, "No papers available in this section.");

        heading(body, "Partial papers");
        for (int[] p : partial)
            inlineDetailRow(body, "NEET " + p[0], p[1] + " available questions", () -> paper(p[0]));
        if (!partial.isEmpty()) divider(body);
        else label(body, "No papers available in this section.");
    }

    private void paper(int year) {
        paperYear = year;
        practicePicker = true;
        frame("paper", "", "", this::papers);
        backChip(body, "Previous-year papers", 0, 0, this::papers);
        TextView h = text("NEET " + year, 28, INK, true);
        h.setLetterSpacing(-.03f);
        body.addView(h);
        space(body, 12);
        divider(body);

        int totalYear = 0;
        Map<String, Integer> subTotals = new HashMap<>();
        for (int i = 0; i < catalog.length(); i++) {
            JSONObject ch = catalog.optJSONObject(i);
            JSONObject years = ch == null ? null : ch.optJSONObject("years");
            int count = years == null ? 0 : years.optInt(String.valueOf(year));
            if (count > 0) {
                totalYear += count;
                JSONObject sections = ch.optJSONObject("paper_sections");
                JSONObject yrSec = sections == null ? null : sections.optJSONObject(String.valueOf(year));
                if (yrSec != null) {
                    for (String s : SUBJECTS) subTotals.merge(s, yrSec.optInt(s), Integer::sum);
                } else {
                    subTotals.merge(ch.optString("subject"), count, Integer::sum);
                }
            }
        }
        if (totalYear == 0) {
            space(body, 12);
            label(body, "Paper unavailable.");
            return;
        }
        boolean complete = true;
        for (String s : SUBJECTS) if (subTotals.getOrDefault(s, 0) < 45) { complete = false; break; }

        LinearLayout detail = column();
        detail.setPadding(dp(4), dp(16), dp(4), dp(16));
        detail.addView(text(complete ? "Timed paper" : "Partial paper", 19, INK, true));
        space(detail, 6);
        detail.addView(text(complete ? "180 questions · 180 min · +4 / −1" : totalYear + " available questions", 15, MUTED, false));
        space(detail, 14);

        TextView cta = text(complete ? "Start timed paper" : "Practise available questions", 14, CTA_FG, true);
        cta.setGravity(Gravity.CENTER);
        cta.setMinHeight(dp(46));
        cta.setPadding(dp(20), dp(11), dp(20), dp(11));
        cta.setBackground(bg(CTA_BG, 14));
        interactive(cta, complete ? () -> startFullPyq(year) : () -> { paperYear = year; directory(true); });
        LinearLayout.LayoutParams clp = new LinearLayout.LayoutParams(-2, -2);
        detail.addView(cta, clp);
        body.addView(detail);
    }

    private void startFullPyq(int year) {
        if (!canAccessFeature("full_pyq_mocks")) {
            GlassControls.showPopover(this, "Full-Length PYQ Mocks",
                    "Full timed papers currently require AIR " + name(requiredTierFor("full_pyq_mocks")) + " plan.");
            return;
        }
        chapter = new JSONObject();
        try { chapter.put("id", String.valueOf(year)).put("title", "NEET-UG " + year + " Full PYQ Paper"); } catch (JSONException ignored) {}
        frame("question", "NEET " + year, "", () -> paper(year));
        task("Loading 180-question paper…", () -> api.fullPyqQuestions(year), rows -> {
            if (rows.length() == 0) { label(body, "Paper unavailable."); return; }
            drill = new Drill(String.valueOf(year), rows, false, "full_pyq");
            saved = false;
            renderQuestion();
        }, () -> startFullPyq(year));
    }

    private void appSpace(LinearLayout l, int dpVal) { space(l, dpVal); }

    private void openList(String key) { subject = key; level = key.isEmpty() ? 0 : 11; query = ""; list(); }

    private void list() {
        frame("list", "", "", () -> directory(practicePicker));
        if (!subject.isEmpty()) {
            backChip(body, "All subjects", 0, 0, () -> directory(practicePicker));
            int sIdx = subjectIndex(subject);
            LinearLayout head = rowLayout();
            if (sIdx >= 0) {
                head.addView(glyph(SUBJECT_ICONS[sIdx], subjectInk(sIdx)), dp(28), dp(28));
                spaceRow(head, 10);
            }
            TextView h = text(name(subject), 28, INK, true);
            h.setLetterSpacing(-.03f);
            head.addView(h);
            body.addView(head);
        } else {
            TextView h = text("Search the library", 28, INK, true);
            body.addView(h);
        }

        EditText search = searchField(body, subject.isEmpty() ? "Search chapters and topics" : "Search " + name(subject), query, q -> {});
        int c11 = 0, c12 = 0, cAll = 0;
        for (int i = 0; i < catalog.length(); i++) {
            JSONObject r = catalog.optJSONObject(i);
            if (r == null) continue;
            if (!subject.isEmpty() && !subject.equals(r.optString("subject"))) continue;
            if (practicePicker && chapterQuestionCount(r) == 0) continue;
            cAll++;
            if (r.optInt("class_level") == 11) c11++; else if (r.optInt("class_level") == 12) c12++;
        }

        int[] tabLevels = subject.isEmpty() ? new int[]{0, 11, 12} : new int[]{11, 12};
        String[] tabLabels = subject.isEmpty()
                ? new String[]{"All (" + cAll + ")", "Class 11 (" + c11 + ")", "Class 12 (" + c12 + ")"}
                : new String[]{"Class 11 (" + c11 + ")", "Class 12 (" + c12 + ")"};

        LinearLayout tabWrap = column();
        body.addView(tabWrap);
        LinearLayout statusWrap = column();
        body.addView(statusWrap);
        heading(body, "Chapters");
        LinearLayout results = column();
        body.addView(results);

        Runnable[] showRef = new Runnable[1];
        showRef[0] = () -> {
            tabWrap.removeAllViews();
            if (query.trim().isEmpty()) {
                int activeTab = 0;
                for (int i = 0; i < tabLevels.length; i++) if (tabLevels[i] == level) activeTab = i;
                segmentedTabs(tabWrap, tabLabels, activeTab, idx -> { level = tabLevels[idx]; showRef[0].run(); });
            }

            results.removeAllViews();
            statusWrap.removeAllViews();
            String term = query.trim().toLowerCase(Locale.ROOT);
            int matches = 0;
            for (int i = 0; i < catalog.length(); i++) {
                JSONObject row = catalog.optJSONObject(i);
                if (row == null) continue;
                String key = row.optString("subject"), title = row.optString("title"), slug = row.optString("slug");
                int grade = row.optInt("class_level");
                if ((!subject.isEmpty() && !subject.equals(key)) || (term.isEmpty() && level != 0 && grade != level)) continue;
                String context = name(key) + " · Class " + grade + " · Ch. " + row.optInt("chapter_number");
                String match = matchLesson(row.optJSONArray("lessons"), term);
                if (!term.isEmpty() && !(title + " " + context).toLowerCase(Locale.ROOT).contains(term) && match.isEmpty()) continue;
                if (practicePicker && chapterQuestionCount(row) == 0) continue;
                matches++;

                String st = progressMap.getOrDefault(row.optString("id"), "unread");
                boolean emptyMat = !row.optBoolean("has_slides") && !row.optBoolean("has_synopsis") && row.optInt("question_count") == 0 && row.optInt("mindmap_count") == 0;
                String detail = practicePicker ? chapterQuestionCount(row) + " questions"
                        : !match.isEmpty() ? match
                        : subject.isEmpty() ? context
                        : !"unread".equals(st) ? name(st)
                        : emptyMat ? "Material coming soon" : "";
                boolean isCell = "cell-the-unit-of-life".equals(slug) || "microbes-in-human-welfare".equals(slug);
                listRow(results, title, detail, 0, INK, String.format(Locale.ROOT, "%02d", row.optInt("chapter_number")),
                        !practicePicker && row.optBoolean("has_slides"), isCell, () -> {
                            chapter = row;
                            if (practicePicker) practiceSetup(); else openChapterDefault();
                        });
            }

            if (!term.isEmpty()) {
                statusWrap.addView(text(matches + " matches" + (subject.isEmpty() ? "" : " in " + name(subject)), 13, MUTED, false));
                if (!subject.isEmpty()) {
                    LinearLayout tools = rowLayout();
                    tools.setPadding(0, dp(6), 0, 0);
                    TextView allBtn = text("Search all subjects", 13, BLUE, true);
                    allBtn.setPadding(dp(12), dp(8), dp(12), dp(8));
                    allBtn.setBackground(outline(WHITE, 10));
                    interactive(allBtn, () -> { subject = ""; level = 0; list(); });
                    tools.addView(allBtn);
                    statusWrap.addView(tools);
                }
            }
            if (results.getChildCount() == 0) label(results, "No chapters match these filters.");
        };

        search.addTextChangedListener(new android.text.TextWatcher() {
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {}
            public void afterTextChanged(android.text.Editable s) {}
            public void onTextChanged(CharSequence s, int start, int before, int count) { query = s.toString(); showRef[0].run(); }
        });
        showRef[0].run();
        if (focusSearch) {
            focusSearch = false;
            search.requestFocus();
            search.post(() -> ((android.view.inputmethod.InputMethodManager) getSystemService(INPUT_METHOD_SERVICE)).showSoftInput(search, android.view.inputmethod.InputMethodManager.SHOW_IMPLICIT));
        }
    }

    private static String matchLesson(JSONArray lessons, String term) {
        if (lessons == null || term.isEmpty()) return "";
        for (int i = 0; i < lessons.length(); i++) {
            JSONObject l = lessons.optJSONObject(i);
            if (l == null) continue;
            if (l.optString("label").toLowerCase(Locale.ROOT).contains(term)) return l.optString("label");
            String hit = matchLesson(l.optJSONArray("topics"), term);
            if (!hit.isEmpty()) return hit;
        }
        return "";
    }

    private Runnable[] chapterTabs() {
        return new Runnable[]{() -> chapter(true), this::revision, this::loadSlides, this::practiceSetup};
    }

    private void openChapterDefault() {
        recordOpenStudyDay();
        if (chapter.optBoolean("has_synopsis")) {
            chapter(true);
        } else if (chapter.optInt("mindmap_count") > 0) {
            revision();
        } else if (chapter.optInt("question_count") > 0) {
            practiceSetup();
        } else {
            chapter(true);
        }
    }

    private void recordOpenStudyDay() {
        if (profile == null || api.currentUserId() == null) return;
        String today = new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
        runBg(() -> { api.recordStudyActivity(today, 0); return true; }, ok -> {}, err -> {});
    }

    private void chapter(boolean resetLesson) {
        if (resetLesson) { selectedLesson = -1; topicAnchor = ""; }
        if (profile != null) getSharedPreferences("reading", MODE_PRIVATE).edit().putString(profile.optString("id"), chapter.optString("id")).apply();
        if (selectedLesson >= 0) { renderChapterWithNotes(); return; }

        frame("chapter", "", "", this::list);
        ChapterViews.renderHeaderAndTabs(this, chapter, 0, this::list, chapterTabs());
        String id = chapter.optString("id");
        List<ChapterViews.LessonSection> lessons = ChapterViews.parseLessons(chapter, synopsis != null && id.equals(synopsis.optString("_id")) ? synopsis.optString("markdown_content") : "");
        if (lessons.isEmpty() && chapter.optBoolean("has_synopsis")) {
            task("Loading lessons…", () -> api.notes(id), n -> {
                try { n.put("_id", id); } catch (JSONException ignored) {}
                synopsis = n;
                renderChapterWithNotes();
            }, () -> chapter(true));
        } else {
            ChapterViews.renderContents(this, chapter, lessons, -1, "", recallState, markdown, progressMap,
                    () -> { selectedLesson = -1; chapter(true); },
                    idx -> { selectedLesson = idx; openLessonNotes(); });
        }
    }

    private void openChapterAtLesson(String lessonLabel) {
        topicAnchor = lessonLabel;
        selectedLesson = 0;
        String id = chapter.optString("id");
        JSONArray ls = chapter.optJSONArray("lessons");
        if (ls != null) {
            for (int i = 0; i < ls.length(); i++) {
                JSONObject l = ls.optJSONObject(i);
                if (l != null && (l.optString("label").equalsIgnoreCase(lessonLabel) || !matchLesson(new JSONArray().put(l), lessonLabel.toLowerCase(Locale.ROOT)).isEmpty())) {
                    selectedLesson = i;
                    break;
                }
            }
        }
        openLessonNotes();
    }

    private void openLessonNotes() {
        String id = chapter.optString("id");
        if (synopsis != null && id.equals(synopsis.optString("_id"))) {
            renderChapterWithNotes();
            return;
        }
        frame("lesson", "", "", () -> { selectedLesson = -1; chapter(true); });
        ChapterViews.renderHeaderAndTabs(this, chapter, 0, this::list, chapterTabs());
        task("Loading lesson…", () -> api.notes(id), n -> {
            try { n.put("_id", id); } catch (JSONException ignored) {}
            synopsis = n;
            renderChapterWithNotes();
        }, this::openLessonNotes);
    }

    private void renderChapterWithNotes() {
        String id = chapter.optString("id");
        frame(selectedLesson >= 0 ? "lesson" : "chapter", "", "", selectedLesson >= 0 ? () -> { selectedLesson = -1; chapter(true); } : this::list);
        ChapterViews.renderHeaderAndTabs(this, chapter, 0, this::list, chapterTabs());
        List<ChapterViews.LessonSection> lessons = ChapterViews.parseLessons(chapter, synopsis == null ? "" : synopsis.optString("markdown_content"));
        ChapterViews.renderContents(this, chapter, lessons, selectedLesson, topicAnchor, recallState, markdown, progressMap,
                () -> { selectedLesson = -1; chapter(true); },
                idx -> { selectedLesson = idx; openLessonNotes(); });
    }

    private void revision() {
        frame("revision", "", "", this::list);
        ChapterViews.renderHeaderAndTabs(this, chapter, 1, this::list, chapterTabs());
        String id = chapter.optString("id");
        task("Loading revision cards…", () -> new Object[]{api.notes(id), api.mindmaps(id)}, res -> {
            JSONObject n = (JSONObject) res[0];
            try { n.put("_id", id); } catch (JSONException ignored) {}
            synopsis = n;
            mindmaps = canAccessFeature("mindmaps") ? (JSONArray) res[1] : new JSONArray();
            ChapterViews.renderRevision(this, synopsis, mindmaps, markdown);
            if (!canAccessFeature("mindmaps")) {
                renderLockedFeatureCard("Interactive Mindmaps", requiredTierFor("mindmaps"));
            }
        }, this::revision);
    }

    private void loadSlides() {
        String id = chapter.optString("id");
        frame("slides", "", "", this::list);
        ChapterViews.renderHeaderAndTabs(this, chapter, 2, this::list, chapterTabs());
        if (!canAccessFeature("slides")) {
            renderLockedFeatureCard("Chapter PDF Slides", requiredTierFor("slides"));
            ChapterViews.renderProgressSelector(this, id, progressMap);
            return;
        }
        task("Checking for a published PDF…", () -> {
            java.io.File file = api.slide(getCacheDir(), id);
            JSONObject meta = null;
            if (file != null) {
                try { meta = api.slideMeta(id); } catch (Exception ignored) {}
            }
            return new Object[]{file, meta};
        }, res -> {
            java.io.File file = (java.io.File) res[0];
            JSONObject meta = (JSONObject) res[1];
            if (file == null) {
                label(body, "Slides for this chapter are coming soon.");
            } else {
                boolean allowDl = meta != null && meta.optBoolean("allow_download", false);
                String fname = meta == null ? chapter.optString("slug", "slides") + ".pdf" : meta.optString("filename", "slides.pdf");
                int initialPage = Math.max(1, getSharedPreferences("reading", MODE_PRIVATE).getInt("slide_" + id, 1));
                try {
                    Slides.show(this, file, chapter.optString("title"), initialPage, allowDl, fname,
                            p -> getSharedPreferences("reading", MODE_PRIVATE).edit().putInt("slide_" + id, p).apply());
                } catch (Exception e) {
                    label(body, "Could not open this PDF.");
                }
            }
            ChapterViews.renderProgressSelector(this, id, progressMap);
        }, this::loadSlides);
    }

    private void practiceSetup() {
        String id = chapter.optString("id");
        Runnable up = practicePicker ? this::practiceBack : this::list;
        frame("practiceSetup", "", "", up);
        ChapterViews.renderHeaderAndTabs(this, chapter, 3, up, chapterTabs());
        if (!canAccessFeature("unlimited_practice") && chapter.optInt("chapter_number", 1) > 1) {
            renderLockedFeatureCard("Unlimited Chapter Practice", requiredTierFor("unlimited_practice"));
            return;
        }
        task("Loading questions…", () -> api.questions(id), rows -> {
            if (rows.length() == 0) { label(body, "No published questions yet."); return; }
            ChapterViews.renderPracticeSetup(this, chapter, rows, paperYear > 0 ? paperYear : null, cfg -> {
                drill = new Drill(id, cfg.questions, cfg.instant);
                saved = false;
                renderQuestion();
            });
        }, this::practiceSetup);
    }

    private void loadSpecialDrill(String refId, String title, List<String> ids) {
        chapter = new JSONObject();
        try { chapter.put("id", refId).put("title", title); } catch (JSONException ignored) {}
        frame("question", title, "", this::exams);
        task("Loading questions…", () -> api.questionsByIds(ids), rows -> {
            if (rows.length() == 0) { label(body, "No questions available."); return; }
            drill = new Drill(refId, rows, true);
            saved = false;
            renderQuestion();
        }, () -> loadSpecialDrill(refId, title, ids));
    }

    private void renderQuestion() {
        generation++;
        screen = "question";
        back = this::leaveDrill;
        if (cbtHeader == null || cbtFooter == null) {
            cbtLayout();
        } else {
            body.removeAllViews();
            if (scroll != null) scroll.scrollTo(0, 0);
        }
        DrillViews.renderQuestion(this, drill, chapter == null ? "Practice" : chapter.optString("title"),
                bookmarkedIds, markdown, this::renderQuestion, this::confirmFinishDrill, this::renderResultScreen);
    }

    private void confirmFinishDrill() {
        DrillViews.showSubmitDialog(this, drill, this::renderResultScreen);
    }

    private void leaveDrill() {
        final android.app.Dialog[] dlgRef = new android.app.Dialog[1];
        dlgRef[0] = GlassControls.showDialog(this, "Leave this practice?", "Your unfinished answers will be discarded.", box -> {
            LinearLayout btns = rowLayout();
            TextView cont = text("Continue", 13, INK, true);
            cont.setGravity(Gravity.CENTER);
            cont.setMinHeight(dp(44));
            cont.setBackground(LiquidGlass.surfaceDrawable(this, mode, WHITE, LINE, 14, 0.78f, false));
            interactive(cont, () -> { if (dlgRef[0] != null) dlgRef[0].dismiss(); });
            btns.addView(cont, new LinearLayout.LayoutParams(0, -2, 1));
            spaceRow(btns, 10);

            TextView leave = text("Leave", 13, 0xFFFFFFFF, true);
            leave.setGravity(Gravity.CENTER);
            leave.setMinHeight(dp(44));
            leave.setBackground(LiquidGlass.tintedGlassDrawable(this, NEG, 0xFFFFFFFF, 14));
            interactive(leave, () -> { if (dlgRef[0] != null) dlgRef[0].dismiss(); practiceBack(); });
            btns.addView(leave, new LinearLayout.LayoutParams(0, -2, 1));
            box.addView(btns);
        });
    }

    private void practiceBack() {
        if (paperYear > 0) paper(paperYear);
        else if (practicePicker) list();
        else chapter(true);
    }

    private void renderResultScreen() {
        try {
            JSONObject summary = drill.result();
            frame("result", "Practice result", chapter == null ? "" : chapter.optString("title"), this::practiceBack);
            DrillViews.renderResult(this, chapter == null ? "Chapter practice" : chapter.optString("title"),
                    drill.rows, drill.answers, summary, saved, true, markdown, () -> saveResult(summary));
        } catch (JSONException e) {
            label(body, "This question could not be scored.");
        }
    }

    private void saveResult(JSONObject result) {
        frame("saving", "Saving attempt", "", this::renderResultScreen);
        task("Saving your score…", () -> {
            api.save(result);
            String today = new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
            try { api.recordStudyActivity(today, drill.rows.length()); } catch (Exception ignored) {}
            if (!studyDates.contains(today)) studyDates.add(today);
            try { recentAttempts.put(new JSONObject(result.toString()).put("created_at", today)); } catch (Exception ignored) {}
            for (int i = 0; i < drill.rows.length(); i++) {
                JSONObject q = drill.rows.optJSONObject(i);
                if (q != null && drill.answers[i] >= 0 && drill.answers[i] != q.optInt("correct_index", -1)) {
                    String qid = q.optString("id");
                    if (!qid.isEmpty()) {
                        try { api.setBookmark(qid, "mistake", true); } catch (Exception ignored) {}
                        mistakeIds.add(qid);
                        bookmarkedIds.add(qid);
                    }
                }
            }
            return true;
        }, ok -> {
            saved = true;
            renderResultScreen();
            LiquidGlass.showToast(this, "Attempt saved to your AIR account", false);
        }, () -> saveResult(result));
    }

    private void account() {
        if (profile == null) { login(false, "", false); return; }
        frame("profile", "Your study progress", "", this::home);
        task("Loading your study dashboard…", () -> new Object[]{
                api.history(), api.chapterProgress(), api.studyDates()
        }, res -> {
            JSONArray attempts = (JSONArray) res[0];
            @SuppressWarnings("unchecked") Map<String, String> prog = (Map<String, String>) res[1];
            @SuppressWarnings("unchecked") List<String> dates = (List<String>) res[2];
            progressMap.clear(); progressMap.putAll(prog); studyDates = dates;
            recentAttempts = attempts == null ? new JSONArray() : attempts;
            ProfileViews.renderProfile(this, profile, catalog, progressMap, attempts, studyDates, recentChapter(),
                    () -> directory(false),
                    this::openList,
                    ch -> { chapter = ch; subject = ch.optString("subject"); level = ch.optInt("class_level"); openChapterDefault(); },
                    this::reviewAttempt,
                    this::saveTargetYear,
                    () -> { settingsReturn = "profile"; settings(); },
                    this::signOut);
        }, this::account);
    }

    private void reviewAttempt(JSONObject attempt) {
        JSONObject responses = attempt.optJSONObject("responses");
        if (responses == null || responses.length() == 0) {
            frame("result", "Attempt review", "", this::account);
            label(body, "Detailed answers were not recorded for this attempt.");
            return;
        }
        List<String> ids = new ArrayList<>();
        Iterator<String> it = responses.keys();
        while (it.hasNext()) ids.add(it.next());
        ids.sort(Comparator.comparingInt(id -> responses.optJSONObject(id) == null ? 0 : responses.optJSONObject(id).optInt("position", 0)));

        frame("result", "Attempt review", "", this::account);
        task("Loading attempt solutions…", () -> api.questionsByIds(ids), rows -> {
            Map<String, JSONObject> qMap = new HashMap<>();
            for (int i = 0; i < rows.length(); i++) {
                JSONObject q = rows.optJSONObject(i);
                if (q != null) qMap.put(q.optString("id"), q);
            }
            JSONArray ordered = new JSONArray();
            int[] ans = new int[ids.size()];
            int pos = 0;
            for (String qid : ids) {
                JSONObject q = qMap.get(qid);
                if (q == null) continue;
                ordered.put(q);
                JSONObject r = responses.optJSONObject(qid);
                ans[pos++] = (r == null || r.isNull("selected_index")) ? -1 : r.optInt("selected_index", -1);
            }
            int[] trimmedAns = Arrays.copyOf(ans, ordered.length());
            Map<String, JSONObject> chById = new HashMap<>();
            for (int i = 0; i < catalog.length(); i++) {
                JSONObject c = catalog.optJSONObject(i);
                if (c != null) chById.put(c.optString("id"), c);
            }
            DrillViews.renderResult(this, ProfileViews.resolveAttemptTitle(attempt, chById),
                    ordered, trimmedAns, attempt, true, false, markdown, () -> {});
        }, () -> reviewAttempt(attempt));
    }

    void signOut() {
        frame("logout", "Signing out", "", null);
        task("Closing this session…", () -> { try { api.logout(); } catch (Exception ignored) {} return true; }, ok -> {
            catalog = new JSONArray(); chapter = null; profile = null; drill = null; synopsis = null;
            progressMap.clear(); bookmarkedIds.clear(); mistakeIds.clear();
            studyDates = new ArrayList<>(); recentAttempts = new JSONArray(); signalsHydrated = false;
            userTier = "free"; userSuspended = false; suspendedReason = ""; featureGates = null;
            adminLoaded = false; adminTab = 0; adminUserQuery = ""; adminQBankChapterId = ""; adminQBankLoadedId = "";
            adminUsers = new JSONArray(); adminChapters = new JSONArray(); adminReports = new JSONArray(); adminQuestions = new JSONArray();
            login(false, "", false);
        }, null);
    }

    @Override public void onBackPressed() { if (back != null) back.run(); else super.onBackPressed(); }
    @Override public void onDestroy() { generation++; worker.shutdownNow(); super.onDestroy(); }
}
