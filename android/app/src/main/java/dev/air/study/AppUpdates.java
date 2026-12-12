package dev.air.study;

import android.Manifest;
import android.app.Dialog;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import android.view.Gravity;
import android.view.View;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import androidx.browser.customtabs.CustomTabsIntent;
import androidx.core.content.FileProvider;
import androidx.core.graphics.ColorUtils;
import java.io.BufferedReader;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import javax.net.ssl.HttpsURLConnection;
import org.json.JSONArray;
import org.json.JSONObject;

final class AppUpdates {
    static final String MANIFEST_URL = "https://air-omega.vercel.app/android-version.json";
    static final String GITHUB_RELEASE_URL = "https://api.github.com/repos/bhaskararamkarri/AIR/releases/latest";
    static final String EXTRA_OPEN_UPDATE = "dev.air.study.OPEN_UPDATE";
    private static final String PREFS = "app_updates";
    private static final String CHANNEL_ID = "air_app_updates";
    private static final int NOTIFICATION_ID = 9001;
    private static final int JOB_ID = 9012;
    private static final long JOB_INTERVAL_MS = 12L * 60L * 60L * 1000L;

    private AppUpdates() {}

    static final class ReleaseInfo {
        final int versionCode;
        final String versionName;
        final String apkUrl;
        final List<String> changelog;
        final boolean forceUpdate;

        ReleaseInfo(int versionCode, String versionName, String apkUrl, List<String> changelog, boolean forceUpdate) {
            this.versionCode = versionCode;
            this.versionName = versionName;
            this.apkUrl = apkUrl;
            this.changelog = changelog == null ? Collections.emptyList() : Collections.unmodifiableList(changelog);
            this.forceUpdate = forceUpdate;
        }
    }

    static ReleaseInfo parseManifestJson(String raw) {
        if (raw == null || raw.trim().isEmpty()) return null;
        try {
            JSONObject obj = new JSONObject(raw);
            int code = obj.optInt("versionCode", 0);
            String name = obj.optString("versionName", "").trim();
            String url = obj.optString("apkUrl", "").trim();
            boolean force = obj.optBoolean("forceUpdate", false);
            if (code <= 0 || name.isEmpty() || !url.startsWith("https://")) return null;
            List<String> notes = new ArrayList<>();
            JSONArray arr = obj.optJSONArray("changelog");
            if (arr != null) {
                for (int i = 0; i < arr.length() && notes.size() < 6; i++) {
                    String item = arr.optString(i, "").trim();
                    if (!item.isEmpty()) notes.add(item);
                }
            }
            if (notes.isEmpty()) notes.add("Performance improvements and bug fixes.");
            return new ReleaseInfo(code, name, url, notes, force);
        } catch (Exception ignored) {
            return null;
        }
    }

    static ReleaseInfo parseGitHubReleaseJson(String raw) {
        if (raw == null || raw.trim().isEmpty()) return null;
        try {
            JSONObject obj = new JSONObject(raw);
            if (obj.optBoolean("draft", false)) return null;
            String tag = obj.optString("tag_name", "").trim();
            String ver = tag.replaceFirst("^[vV]", "").trim();
            if (ver.isEmpty()) return null;

            String body = obj.optString("body", "");
            int code = BuildConfig.VERSION_CODE;
            Matcher m = Pattern.compile("Build\\s+(\\d+)", Pattern.CASE_INSENSITIVE).matcher(body);
            if (m.find()) {
                try { code = Integer.parseInt(m.group(1)); } catch (NumberFormatException ignored) {}
            } else if (compareSemver(ver, BuildConfig.VERSION_NAME) > 0) {
                code = BuildConfig.VERSION_CODE + 1;
            }

            String url = obj.optString("html_url", "").trim();
            JSONArray assets = obj.optJSONArray("assets");
            if (assets != null) {
                for (int i = 0; i < assets.length(); i++) {
                    JSONObject a = assets.optJSONObject(i);
                    if (a == null) continue;
                    String dl = a.optString("browser_download_url", "").trim();
                    if (dl.toLowerCase(Locale.ROOT).endsWith(".apk") && dl.startsWith("https://")) {
                        url = dl;
                        break;
                    }
                }
            }
            if (!url.startsWith("https://")) return null;

            List<String> notes = new ArrayList<>();
            for (String line : body.split("\\r?\\n")) {
                String t = line.trim();
                if (t.startsWith("- ") || t.startsWith("* ") || t.startsWith("• ")) {
                    String cleaned = t.substring(2).trim();
                    if (!cleaned.isEmpty()) notes.add(cleaned);
                    if (notes.size() >= 5) break;
                }
            }
            if (notes.isEmpty()) notes.add("Latest AIR release (" + ver + ").");
            return new ReleaseInfo(code, ver, url, notes, false);
        } catch (Exception ignored) {
            return null;
        }
    }

    static int compareSemver(String a, String b) {
        String[] pa = a.split("\\.");
        String[] pb = b.split("\\.");
        int max = Math.max(pa.length, pb.length);
        for (int i = 0; i < max; i++) {
            int va = i < pa.length ? parseIntSafe(pa[i]) : 0;
            int vb = i < pb.length ? parseIntSafe(pb[i]) : 0;
            if (va != vb) return Integer.compare(va, vb);
        }
        return 0;
    }

    private static int parseIntSafe(String raw) {
        String digits = raw.replaceAll("[^0-9].*$", "");
        if (digits.isEmpty()) return 0;
        try { return Integer.parseInt(digits); } catch (NumberFormatException e) { return 0; }
    }

    static boolean isUpdateAvailable(ReleaseInfo info) {
        return info != null && info.versionCode > BuildConfig.VERSION_CODE;
    }

    static ReleaseInfo fetchLatestRelease() throws IOException {
        try {
            String raw = httpGet(MANIFEST_URL);
            ReleaseInfo info = parseManifestJson(raw);
            if (info != null) return info;
        } catch (IOException ignored) {}
        String gh = httpGet(GITHUB_RELEASE_URL);
        ReleaseInfo info = parseGitHubReleaseJson(gh);
        if (info == null) throw new IOException("Could not read AIR update feed.");
        return info;
    }

    private static String httpGet(String urlStr) throws IOException {
        HttpsURLConnection c = (HttpsURLConnection) new URL(urlStr).openConnection();
        try {
            c.setConnectTimeout(10000);
            c.setReadTimeout(12000);
            c.setRequestProperty("Accept", "application/json");
            int code = c.getResponseCode();
            if (code < 200 || code >= 300) throw new IOException("HTTP " + code);
            StringBuilder sb = new StringBuilder();
            try (BufferedReader in = new BufferedReader(new InputStreamReader(c.getInputStream(), StandardCharsets.UTF_8))) {
                String line;
                while ((line = in.readLine()) != null) sb.append(line).append('\n');
            }
            return sb.toString();
        } finally {
            c.disconnect();
        }
    }

    static void cacheLatest(Context ctx, ReleaseInfo info) {
        if (info == null) return;
        JSONArray notes = new JSONArray();
        for (String s : info.changelog) notes.put(s);
        ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
                .putInt("cached_code", info.versionCode)
                .putString("cached_name", info.versionName)
                .putString("cached_url", info.apkUrl)
                .putBoolean("cached_force", info.forceUpdate)
                .putString("cached_notes", notes.toString())
                .putLong("last_check_ms", System.currentTimeMillis())
                .apply();
    }

    static ReleaseInfo readCachedUpdate(Context ctx) {
        SharedPreferences sp = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        int code = sp.getInt("cached_code", 0);
        if (code <= BuildConfig.VERSION_CODE) return null;
        String name = sp.getString("cached_name", "");
        String url = sp.getString("cached_url", "");
        if (name.isEmpty() || url.isEmpty()) return null;
        boolean force = sp.getBoolean("cached_force", false);
        List<String> notes = new ArrayList<>();
        try {
            JSONArray arr = new JSONArray(sp.getString("cached_notes", "[]"));
            for (int i = 0; i < arr.length(); i++) {
                String s = arr.optString(i, "").trim();
                if (!s.isEmpty()) notes.add(s);
            }
        } catch (Exception ignored) {}
        return new ReleaseInfo(code, name, url, notes, force);
    }

    static void markSkipped(Context ctx, int versionCode) {
        ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
                .putInt("skipped_code", versionCode)
                .apply();
    }

    static boolean isSkipped(Context ctx, int versionCode) {
        return ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getInt("skipped_code", 0) == versionCode;
    }

    static boolean canPostNotifications(Context ctx) {
        if (Build.VERSION.SDK_INT >= 33) {
            return ctx.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED;
        }
        return true;
    }

    static void requestNotificationPermissionIfHelpful(MainActivity app) {
        if (Build.VERSION.SDK_INT < 33 || "robolectric".equalsIgnoreCase(Build.FINGERPRINT)) return;
        if (canPostNotifications(app)) return;
        SharedPreferences sp = app.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        if (sp.getBoolean("asked_notify", false)) return;
        sp.edit().putBoolean("asked_notify", true).apply();
        app.requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 4102);
    }

    static void schedulePeriodicChecks(Context ctx) {
        if ("robolectric".equalsIgnoreCase(Build.FINGERPRINT)) return;
        try {
            JobScheduler js = (JobScheduler) ctx.getSystemService(Context.JOB_SCHEDULER_SERVICE);
            if (js == null || js.getPendingJob(JOB_ID) != null) return;
            JobInfo info = new JobInfo.Builder(JOB_ID, new ComponentName(ctx, UpdateCheckJobService.class))
                    .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
                    .setPeriodic(JOB_INTERVAL_MS)
                    .setPersisted(true)
                    .build();
            js.schedule(info);
        } catch (Throwable ignored) {}
    }

    static void postUpdateNotification(Context ctx, ReleaseInfo info) {
        if (info == null || !isUpdateAvailable(info) || !canPostNotifications(ctx)) return;
        NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        NotificationChannel ch = new NotificationChannel(
                CHANNEL_ID, "App updates", NotificationManager.IMPORTANCE_DEFAULT);
        ch.setDescription("Alerts when a new AIR Study release is published");
        nm.createNotificationChannel(ch);

        Intent open = new Intent(ctx, MainActivity.class)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP)
                .putExtra(EXTRA_OPEN_UPDATE, true);
        PendingIntent pi = PendingIntent.getActivity(
                ctx, NOTIFICATION_ID, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        String summary = info.changelog.isEmpty()
                ? ("v" + info.versionName + " is ready — tap to update")
                : ("v" + info.versionName + " is ready — " + info.changelog.get(0));
        Notification n = new Notification.Builder(ctx, CHANNEL_ID)
                .setSmallIcon(R.drawable.air_mark)
                .setContentTitle("AIR Study · Update available")
                .setContentText(summary)
                .setStyle(new Notification.BigTextStyle().bigText(summary))
                .setContentIntent(pi)
                .setAutoCancel(true)
                .build();
        nm.notify(NOTIFICATION_ID, n);
        ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
                .putInt("notified_code", info.versionCode)
                .apply();
    }

    static void checkOnLaunch(MainActivity app, boolean forceOpenIfCached) {
        if (forceOpenIfCached) {
            ReleaseInfo cached = readCachedUpdate(app);
            if (isUpdateAvailable(cached)) {
                showUpdateDialog(app, cached, true);
                return;
            }
        }
        if ("robolectric".equalsIgnoreCase(Build.FINGERPRINT)) return;
        schedulePeriodicChecks(app);
        app.runBg(() -> {
            ReleaseInfo latest = fetchLatestRelease();
            cacheLatest(app, latest);
            return latest;
        }, info -> {
            if (!isUpdateAvailable(info)) return;
            if (!info.forceUpdate && !forceOpenIfCached && isSkipped(app, info.versionCode)) return;
            postUpdateNotification(app, info);
            if (app.activeUpdateDialog == null || !app.activeUpdateDialog.isShowing()) {
                showUpdateDialog(app, info, forceOpenIfCached);
            }
        }, err -> {});
    }

    static void checkManually(MainActivity app) {
        requestNotificationPermissionIfHelpful(app);
        if ("robolectric".equalsIgnoreCase(Build.FINGERPRINT)) {
            ReleaseInfo cached = readCachedUpdate(app);
            if (isUpdateAvailable(cached)) showUpdateDialog(app, cached, true);
            else LiquidGlass.showToast(app, "You are on the latest version (v" + BuildConfig.VERSION_NAME + ")", false);
            return;
        }
        LiquidGlass.showToast(app, "Checking for AIR updates…", false);
        app.runBg(() -> {
            ReleaseInfo latest = fetchLatestRelease();
            cacheLatest(app, latest);
            return latest;
        }, info -> {
            if (isUpdateAvailable(info)) {
                showUpdateDialog(app, info, true);
            } else {
                LiquidGlass.showToast(app, "You are on the latest version (v" + BuildConfig.VERSION_NAME + ")", false);
            }
        }, err -> LiquidGlass.showToast(app, "Could not check for updates right now.", true));
    }

    static Dialog showUpdateDialog(MainActivity app, ReleaseInfo info, boolean manual) {
        if (app.activeUpdateDialog != null && app.activeUpdateDialog.isShowing()) {
            return app.activeUpdateDialog;
        }
        final Dialog[] ref = new Dialog[1];
        final LinearLayout[] progressWrap = new LinearLayout[1];
        final TextView[] progressText = new TextView[1];
        final DownloadProgressView[] progressBar = new DownloadProgressView[1];
        final LinearLayout[] updateBtnRef = new LinearLayout[1];
        final LinearLayout[] laterBtnRef = new LinearLayout[1];
        final boolean[] downloading = {false};

        ref[0] = GlassControls.showDialog(
                app,
                "",
                null,
                !info.forceUpdate,
                box -> {
                    LinearLayout head = app.rowLayout();
                    head.setGravity(Gravity.CENTER_VERTICAL);

                    FrameLayout logoBadge = new FrameLayout(app);
                    GradientDrawable bg = new GradientDrawable();
                    bg.setCornerRadius(app.dp(12));
                    bg.setColor(app.BLUE);
                    logoBadge.setBackground(bg);
                    ImageView mk = app.glyph(R.drawable.air_mark, Color.WHITE);
                    logoBadge.addView(mk, new FrameLayout.LayoutParams(app.dp(24), app.dp(24), Gravity.CENTER));
                    head.addView(logoBadge, new LinearLayout.LayoutParams(app.dp(42), app.dp(42)));
                    app.spaceRow(head, 12);

                    LinearLayout titles = app.column();
                    titles.addView(app.text("Update available", 18, app.INK, true));
                    titles.addView(app.text("Current: v" + BuildConfig.VERSION_NAME, 12, app.MUTED, false));
                    head.addView(titles, new LinearLayout.LayoutParams(0, -2, 1));

                    head.addView(new LiquidGlass.BadgeView(
                            app,
                            "v" + info.versionName + " · Build " + info.versionCode,
                            app.BLUE,
                            app.ACCENT_SOFT,
                            app.BLUE));
                    box.addView(head);
                    app.space(box, 14);

                    LinearLayout notesCard = app.column();
                    notesCard.setPadding(app.dp(14), app.dp(12), app.dp(14), app.dp(12));
                    notesCard.setBackground(LiquidGlass.surfaceDrawable(
                            app, app.mode, app.WHITE, app.LINE, 16, app.isDark() ? 0.56f : 0.68f, false));
                    notesCard.addView(app.text("What's new", 14, app.INK, true));
                    app.space(notesCard, 8);
                    for (String line : info.changelog) {
                        LinearLayout row = app.rowLayout();
                        row.setGravity(Gravity.TOP);
                        TextView dot = app.text("•", 13, app.BLUE, true);
                        row.addView(dot);
                        app.spaceRow(row, 8);
                        TextView tv = app.text(line, 13, app.INK, false);
                        tv.setLineSpacing(app.dp(2), 1.05f);
                        row.addView(tv, new LinearLayout.LayoutParams(0, -2, 1));
                        LinearLayout.LayoutParams rlp = new LinearLayout.LayoutParams(-1, -2);
                        rlp.bottomMargin = app.dp(4);
                        notesCard.addView(row, rlp);
                    }
                    box.addView(notesCard, new LinearLayout.LayoutParams(-1, -2));

                    progressWrap[0] = app.column();
                    progressWrap[0].setPadding(0, app.dp(12), 0, 0);
                    progressWrap[0].setVisibility(View.GONE);
                    progressText[0] = app.text("Downloading update… 0%", 12, app.MUTED, true);
                    progressWrap[0].addView(progressText[0]);
                    app.space(progressWrap[0], 6);
                    int trackCol = ColorUtils.setAlphaComponent(app.INK, app.isDark() ? 38 : 24);
                    progressBar[0] = new DownloadProgressView(app, app.BLUE, trackCol);
                    progressWrap[0].addView(progressBar[0], new LinearLayout.LayoutParams(-1, app.dp(12)));
                    box.addView(progressWrap[0], new LinearLayout.LayoutParams(-1, -2));
                },
                footer -> {
                    LinearLayout row = app.rowLayout();
                    if (!info.forceUpdate) {
                        laterBtnRef[0] = LiquidGlass.glassButton(app, null, "Later", 0, false, true, () -> {
                            if (downloading[0]) return;
                            markSkipped(app, info.versionCode);
                            if (ref[0] != null) ref[0].dismiss();
                            app.activeUpdateDialog = null;
                        });
                        row.addView(laterBtnRef[0], new LinearLayout.LayoutParams(0, -2, 1));
                        app.spaceRow(row, 10);
                    }

                    updateBtnRef[0] = LiquidGlass.glassButton(app, null, "Update now", R.drawable.ic_download, true, true, () -> {
                        if (downloading[0]) return;
                        downloading[0] = true;
                        if (laterBtnRef[0] != null) laterBtnRef[0].setAlpha(0.45f);
                        if (updateBtnRef[0] != null) updateBtnRef[0].setAlpha(0.65f);
                        progressWrap[0].setVisibility(View.VISIBLE);
                        progressText[0].setText("Preparing download…");
                        downloadAndInstall(
                                app,
                                info,
                                pct -> {
                                    if (app.isDestroyed()) return;
                                    progressBar[0].setProgress(pct);
                                    progressText[0].setText("Downloading update… " + pct + "%");
                                },
                                err -> {
                                    downloading[0] = false;
                                    if (laterBtnRef[0] != null) laterBtnRef[0].setAlpha(1f);
                                    if (updateBtnRef[0] != null) updateBtnRef[0].setAlpha(1f);
                                    progressWrap[0].setVisibility(View.GONE);
                                    LiquidGlass.showToast(app, err, true);
                                },
                                () -> {
                                    downloading[0] = false;
                                    if (ref[0] != null && ref[0].isShowing() && !info.forceUpdate) ref[0].dismiss();
                                });
                    });
                    row.addView(updateBtnRef[0], new LinearLayout.LayoutParams(0, -2, 1));
                    footer.addView(row, new LinearLayout.LayoutParams(-1, -2));
                });
        ref[0].setOnDismissListener(d -> {
            if (app.activeUpdateDialog == ref[0]) app.activeUpdateDialog = null;
        });
        app.activeUpdateDialog = ref[0];
        return ref[0];
    }

    private static void downloadAndInstall(
            MainActivity app,
            ReleaseInfo info,
            java.util.function.IntConsumer onProgress,
            java.util.function.Consumer<String> onError,
            Runnable onDone) {
        if (!info.apkUrl.toLowerCase(Locale.ROOT).contains(".apk")) {
            openExternalUrl(app, info.apkUrl);
            onDone.run();
            return;
        }
        app.runBg(() -> {
            File dir = new File(app.getCacheDir(), "updates");
            if (!dir.exists()) dir.mkdirs();
            File target = new File(dir, "air-update-" + info.versionCode + ".apk");
            String url = info.apkUrl;
            HttpURLConnection conn = null;
            for (int hop = 0; hop < 5; hop++) {
                conn = (HttpURLConnection) new URL(url).openConnection();
                conn.setConnectTimeout(15000);
                conn.setReadTimeout(30000);
                conn.setInstanceFollowRedirects(false);
                int status = conn.getResponseCode();
                if (status >= 300 && status < 400) {
                    String next = conn.getHeaderField("Location");
                    conn.disconnect();
                    if (next == null || !next.startsWith("https://")) {
                        throw new IOException("Invalid download redirect.");
                    }
                    url = next;
                    continue;
                }
                break;
            }
            if (conn == null) throw new IOException("Unable to reach update server.");
            try {
                int status = conn.getResponseCode();
                if (status < 200 || status >= 300) throw new IOException("Download failed (" + status + ")");
                String ct = String.valueOf(conn.getContentType()).toLowerCase(Locale.ROOT);
                if (ct.contains("text/html")) return null;
                long total = conn.getContentLengthLong();
                long downloaded = 0;
                int lastPct = -1;
                byte[] buf = new byte[16384];
                try (InputStream in = conn.getInputStream(); FileOutputStream out = new FileOutputStream(target)) {
                    int n;
                    while ((n = in.read(buf)) != -1) {
                        out.write(buf, 0, n);
                        downloaded += n;
                        int pct = total > 0 ? Math.min(100, (int) (downloaded * 100L / total)) : 50;
                        if (pct != lastPct) {
                            lastPct = pct;
                            int showPct = pct;
                            app.runOnUiThread(() -> onProgress.accept(showPct));
                        }
                    }
                }
                return target;
            } finally {
                conn.disconnect();
            }
        }, apkFile -> {
            if (apkFile == null) {
                openExternalUrl(app, info.apkUrl);
                onDone.run();
                return;
            }
            onProgress.accept(100);
            if (!app.getPackageManager().canRequestPackageInstalls()) {
                LiquidGlass.showToast(app, "Allow AIR to install updates, then tap Update now again.", false);
                try {
                    app.startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                            Uri.parse("package:" + app.getPackageName())));
                } catch (Exception e) {
                    openExternalUrl(app, info.apkUrl);
                }
                onDone.run();
                return;
            }
            try {
                Uri contentUri = FileProvider.getUriForFile(app, "dev.air.study.fileprovider", apkFile);
                Intent install = new Intent(Intent.ACTION_VIEW)
                        .setDataAndType(contentUri, "application/vnd.android.package-archive")
                        .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
                app.startActivity(install);
                onDone.run();
            } catch (Exception e) {
                openExternalUrl(app, info.apkUrl);
                onDone.run();
            }
        }, err -> onError.accept(err.getLocalizedMessage() == null ? "Download failed." : err.getLocalizedMessage()));
    }

    private static void openExternalUrl(MainActivity app, String url) {
        try {
            new CustomTabsIntent.Builder().build().launchUrl(app, Uri.parse(url));
        } catch (Exception e) {
            try {
                app.startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
            } catch (Exception ex) {
                LiquidGlass.showToast(app, "Open this link to update: " + url, true);
            }
        }
    }

    static final class DownloadProgressView extends View {
        private final int accentColor;
        private final int topColor;
        private final int trackColor;
        private final float d;
        private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint rimPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF rect = new RectF();
        private LinearGradient shader;
        private int cachedW = -1;
        private int progress = 0;

        DownloadProgressView(Context ctx, int accentColor, int trackColor) {
            super(ctx);
            this.d = ctx.getResources().getDisplayMetrics().density;
            this.accentColor = accentColor;
            this.topColor = ColorUtils.blendARGB(accentColor, Color.WHITE, 0.22f);
            this.trackColor = trackColor;
            paint.setStyle(Paint.Style.FILL);
            rimPaint.setStyle(Paint.Style.STROKE);
            rimPaint.setStrokeWidth(Math.max(1f, d));
            rimPaint.setColor(0x40FFFFFF);
        }

        void setProgress(int pct) {
            progress = Math.max(0, Math.min(100, pct));
            invalidate();
        }

        int getProgress() {
            return progress;
        }

        @Override protected void onDraw(Canvas canvas) {
            super.onDraw(canvas);
            int w = getWidth(), h = getHeight();
            if (w <= 0 || h <= 0) return;
            float r = h * 0.5f;
            paint.setShader(null);
            paint.setColor(trackColor);
            rect.set(0, 0, w, h);
            canvas.drawRoundRect(rect, r, r, paint);

            if (progress > 0) {
                if (shader == null || cachedW != w) {
                    cachedW = w;
                    shader = new LinearGradient(0f, 0f, w, 0f, accentColor, topColor, Shader.TileMode.CLAMP);
                }
                float fillW = Math.max(h, w * (progress / 100f));
                rect.set(0, 0, fillW, h);
                paint.setShader(shader);
                canvas.drawRoundRect(rect, r, r, paint);
                canvas.drawRoundRect(rect, r, r, rimPaint);
            }
        }
    }

    public static final class UpdateCheckJobService extends JobService {
        @Override public boolean onStartJob(JobParameters params) {
            new Thread(() -> {
                try {
                    ReleaseInfo latest = fetchLatestRelease();
                    cacheLatest(getApplicationContext(), latest);
                    int notified = getSharedPreferences(PREFS, MODE_PRIVATE).getInt("notified_code", 0);
                    if (isUpdateAvailable(latest) && notified != latest.versionCode) {
                        postUpdateNotification(getApplicationContext(), latest);
                    }
                } catch (Exception ignored) {
                } finally {
                    jobFinished(params, false);
                }
            }, "AIR UpdateJob").start();
            return true;
        }

        @Override public boolean onStopJob(JobParameters params) {
            return true;
        }
    }
}
