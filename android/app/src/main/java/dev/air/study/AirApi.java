package dev.air.study;

import android.content.Context;
import org.json.*;
import java.io.*;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.*;
import javax.net.ssl.HttpsURLConnection;

class AirApi {
    static class Failure extends IOException {
        final int status;
        Failure(int status, String message) { super(message); this.status = status; }
    }

    final SessionVault vault;
    private String access, userId, userEmail = "", userPhone = "";
    private JSONObject userMeta;
    private boolean userMetaLoaded;
    private long expires;

    AirApi(Context context) { vault = new SessionVault(context); }

    String currentUserId() { return userId; }
    String currentUserEmail() { return userEmail; }
    String currentUserPhone() { return userPhone; }

    String googleAvatarUrl() {
        if (userMeta == null) return "";
        String url = userMeta.isNull("avatar_url") ? "" : userMeta.optString("avatar_url", "").trim();
        if (url.isEmpty() && !userMeta.isNull("picture")) url = userMeta.optString("picture", "").trim();
        return url.startsWith("https://") ? url : "";
    }

    String resolvedAvatarUrl(JSONObject profile) {
        if (profile != null && !profile.isNull("avatar_url")) {
            String custom = profile.optString("avatar_url", "").trim();
            if (!custom.isEmpty()) return custom;
        }
        return googleAvatarUrl();
    }

    boolean isTargetYearSelected() {
        return !userMetaLoaded || (userMeta != null
                && userMeta.optBoolean("target_year_selected", false)
                && userMeta.optInt("target_year", 0) > 0);
    }

    private String call(String method, String path, JSONObject payload, String bearer, String prefer) throws Exception {
        HttpsURLConnection c = (HttpsURLConnection) new URL(BuildConfig.ENDPOINT + path).openConnection();
        try {
            c.setConnectTimeout(12000);
            c.setReadTimeout(20000);
            c.setInstanceFollowRedirects(false);
            c.setRequestProperty("apikey", BuildConfig.PUBLIC_KEY);
            if (bearer != null) c.setRequestProperty("Authorization", "Bearer " + bearer);
            if (prefer != null) c.setRequestProperty("Prefer", prefer);
            if ("PATCH".equals(method) || "DELETE".equals(method) || "PUT".equals(method)) {
                c.setRequestMethod(method);
            } else if (payload != null) {
                c.setRequestMethod("POST");
            }
            if (payload != null) {
                c.setDoOutput(true);
                c.setRequestProperty("Content-Type", "application/json");
                try (OutputStream out = c.getOutputStream()) {
                    out.write(payload.toString().getBytes(StandardCharsets.UTF_8));
                }
            }
            int status = c.getResponseCode();
            InputStream stream = status < 300 ? c.getInputStream() : c.getErrorStream();
            StringBuilder text = new StringBuilder();
            if (stream != null) try (BufferedReader in = new BufferedReader(new InputStreamReader(stream, StandardCharsets.UTF_8))) {
                String line;
                while ((line = in.readLine()) != null) text.append(line).append('\n');
            }
            if (status < 200 || status >= 300) {
                JSONObject err;
                try { err = new JSONObject(text.toString()); } catch (JSONException e) { err = new JSONObject(); }
                throw new Failure(status, err.optString("msg", err.optString("message", err.optString("error_description", "Request failed (" + status + ")."))));
            }
            return text.toString();
        } finally { c.disconnect(); }
    }

    private String call(String path, JSONObject payload, String bearer, String prefer) throws Exception {
        return call(payload == null ? "GET" : "POST", path, payload, bearer, prefer);
    }

    private void applyAuthUser(JSONObject u) {
        if (u == null) return;
        userEmail = u.isNull("email") ? "" : u.optString("email", "").trim();
        userPhone = u.isNull("phone") ? "" : u.optString("phone", "").trim();
        userMeta = u.optJSONObject("user_metadata");
        userMetaLoaded = true;
    }

    private void accept(String body) throws Exception {
        JSONObject session = new JSONObject(body);
        JSONObject u = session.getJSONObject("user");
        String id = UUID.fromString(u.getString("id")).toString();
        String token = session.getString("access_token");
        vault.write(session.getString("refresh_token"));
        access = token;
        userId = id;
        applyAuthUser(u);
        expires = System.currentTimeMillis() + session.optLong("expires_in", 3600) * 1000;
    }

    boolean resume() throws Exception {
        String token = vault.read();
        if (token == null) return false;
        try {
            accept(call("/auth/v1/token?grant_type=refresh_token", new JSONObject().put("refresh_token", token), null, null));
        } catch (Failure err) {
            if (err.status != 400 && err.status != 401 && err.status != 403) throw err;
            forget();
            return false;
        }
        return true;
    }

    void password(String email, String password) throws Exception {
        accept(call("/auth/v1/token?grant_type=password", new JSONObject().put("email", email).put("password", password), null, null));
    }

    boolean signUp(String email, String password, String fullName) throws Exception {
        JSONObject payload = new JSONObject().put("email", email).put("password", password);
        if (fullName != null && !fullName.trim().isEmpty()) {
            payload.put("data", new JSONObject().put("full_name", fullName.trim()));
        }
        String res = call("/auth/v1/signup", payload, null, null);
        JSONObject json = new JSONObject(res);
        if (json.has("access_token")) {
            accept(res);
            return true;
        }
        return false;
    }

    void resetPassword(String email) throws Exception {
        call("/auth/v1/recover", new JSONObject().put("email", email), null, null);
    }

    void exchangeGoogleCode(String code, String verifier) throws Exception {
        accept(call("/auth/v1/token?grant_type=pkce", new JSONObject().put("auth_code", code)
                .put("code_verifier", verifier), null, null));
    }

    void requestCode(String phone) throws Exception {
        call("/auth/v1/otp", new JSONObject().put("phone", phone).put("create_user", false), null, null);
    }

    void verifyCode(String phone, String code) throws Exception {
        accept(call("/auth/v1/verify", new JSONObject().put("phone", phone).put("token", code).put("type", "sms"), null, null));
    }

    void forget() {
        access = null;
        userId = null;
        userEmail = "";
        userPhone = "";
        userMeta = null;
        userMetaLoaded = false;
        expires = 0;
        vault.clear();
    }
    void logout() throws Exception {
        try {
            if (access != null) call("/auth/v1/logout?scope=local", new JSONObject(), access, null);
        } finally { forget(); }
    }

    void logoutAllDevices() throws Exception {
        try {
            if (access != null) call("/auth/v1/logout?scope=global", new JSONObject(), access, null);
        } finally { forget(); }
    }

    void updatePassword(String newPassword) throws Exception {
        if (userId == null || newPassword == null || newPassword.length() < 6)
            throw new IOException("Password must be at least 6 characters.");
        callAuth("PUT", "/auth/v1/user", new JSONObject().put("password", newPassword));
    }

    private String accessToken() throws Exception {
        if ((access == null || expires < System.currentTimeMillis() + 30000) && !resume())
            throw new Failure(401, "Please sign in again.");
        return access;
    }

    File slide(File cache, String chapterId) throws Exception {
        try { return Slides.load(cache, chapterId, accessToken()); }
        catch (Failure e) {
            if (e.status != 401 || !resume()) throw e;
            return Slides.load(cache, chapterId, access);
        }
    }

    JSONObject slideMeta(String chapterId) throws Exception {
        String raw = data("chapter_slides?select=chapter_id,path,filename,page_count,allow_download&chapter_id=eq." + UUID.fromString(chapterId), null, null);
        if (raw.trim().isEmpty()) return null;
        JSONArray arr = new JSONArray(raw);
        return arr.optJSONObject(0);
    }

    private String data(String method, String path, JSONObject payload, String prefer) throws Exception {
        try { return call(method, "/rest/v1/" + path, payload, accessToken(), prefer); }
        catch (Failure e) {
            if (e.status != 401 || !resume()) throw e;
            return call(method, "/rest/v1/" + path, payload, access, prefer);
        }
    }

    private String data(String path, JSONObject payload, String prefer) throws Exception {
        return data(payload == null ? "GET" : "POST", path, payload, prefer);
    }

    private String callAuth(String method, String path, JSONObject payload) throws Exception {
        try { return call(method, path, payload, accessToken(), null); }
        catch (Failure e) {
            if (e.status != 401 || !resume()) throw e;
            return call(method, path, payload, access, null);
        }
    }

    JSONObject profile() throws Exception {
        JSONArray result = new JSONArray(data("profiles?select=id,role,full_name,target_year,avatar_url,bio,prep_track,daily_goal,is_suspended,suspended_reason&id=eq." + userId, null, null));
        JSONObject profile = result.optJSONObject(0);
        if (profile == null || !userId.equals(profile.optString("id")) ||
            !("admin".equals(profile.optString("role")) || "student".equals(profile.optString("role"))))
            throw new IOException("Your AIR profile could not be verified.");
        if (userMeta != null) {
            if (userMeta.optBoolean("target_year_selected", false) && userMeta.optInt("target_year", 0) > 0) {
                profile.put("target_year", userMeta.optInt("target_year"));
            }
            String metaName = userMeta.isNull("full_name") ? "" : userMeta.optString("full_name", "").trim();
            if (!metaName.isEmpty()) profile.put("full_name", metaName);
        }
        return profile;
    }

    void updateTargetYear(int year) throws Exception {
        updateProfile(year, null);
    }

    void updateProfile(Integer targetYear, String fullName) throws Exception {
        JSONObject patch = new JSONObject();
        if (targetYear != null) patch.put("target_year", targetYear);
        if (fullName != null) patch.put("full_name", fullName.trim());
        updateProfileFields(patch);
    }

    void updateProfileFields(JSONObject patch) throws Exception {
        if (userId == null || patch == null || patch.length() == 0) return;
        JSONObject metaData = new JSONObject();
        if (patch.has("target_year")) {
            metaData.put("target_year", patch.optInt("target_year"));
            metaData.put("target_year_selected", true);
        }
        if (patch.has("full_name")) {
            metaData.put("full_name", patch.optString("full_name", "").trim());
        }
        boolean authUpdated = false;
        if (metaData.length() > 0) {
            String authRaw = callAuth("PUT", "/auth/v1/user", new JSONObject().put("data", metaData));
            if (!authRaw.trim().isEmpty()) {
                JSONObject authRes = new JSONObject(authRaw);
                applyAuthUser(authRes.has("user") ? authRes.optJSONObject("user") : authRes);
                authUpdated = true;
            }
        }
        try {
            data("PATCH", "profiles?id=eq." + userId, patch, "return=minimal");
        } catch (Failure e) {
            String low = e.getMessage() == null ? "" : e.getMessage().toLowerCase(Locale.ROOT);
            boolean rlsFallback = e.status == 401 || e.status == 403
                    || low.contains("row-level security")
                    || low.contains("permission denied")
                    || low.contains("infinite recursion");
            if (!authUpdated || !rlsFallback) throw e;
        }
    }

    String uploadAvatarBytes(byte[] jpegBytes) throws Exception {
        if (userId == null) throw new IOException("Sign in to upload a profile picture.");
        if (jpegBytes == null || jpegBytes.length == 0) throw new IOException("Empty image data.");
        String token = accessToken();
        String path = "/storage/v1/object/avatars/" + userId + "/avatar.jpg";
        HttpsURLConnection c = (HttpsURLConnection) new URL(BuildConfig.ENDPOINT + path).openConnection();
        try {
            c.setConnectTimeout(12000);
            c.setReadTimeout(25000);
            c.setRequestMethod("POST");
            c.setDoOutput(true);
            c.setRequestProperty("apikey", BuildConfig.PUBLIC_KEY);
            c.setRequestProperty("Authorization", "Bearer " + token);
            c.setRequestProperty("x-upsert", "true");
            c.setRequestProperty("Content-Type", "image/jpeg");
            try (OutputStream out = c.getOutputStream()) {
                out.write(jpegBytes);
            }
            int status = c.getResponseCode();
            if (status < 200 || status >= 300) {
                throw new Failure(status, "Avatar upload failed (" + status + ").");
            }
        } finally {
            c.disconnect();
        }
        String publicUrl = BuildConfig.ENDPOINT + "/storage/v1/object/public/avatars/" + userId + "/avatar.jpg?v=" + System.currentTimeMillis();
        updateProfileFields(new JSONObject().put("avatar_url", publicUrl));
        return publicUrl;
    }

    void removeCustomAvatar() throws Exception {
        if (userId == null) return;
        try {
            call("DELETE", "/storage/v1/object/avatars/" + userId + "/avatar.jpg", null, accessToken(), null);
        } catch (Exception ignored) {}
        updateProfileFields(new JSONObject().put("avatar_url", ""));
    }

    JSONArray catalog() throws Exception { return new JSONArray(data("rpc/get_study_catalog", new JSONObject(), null)); }

    JSONObject notes(String id) throws Exception {
        JSONArray result = new JSONArray(data("synopses?select=markdown_content,revision_capsule,trap_lines&chapter_id=eq." + UUID.fromString(id), null, null));
        return result.length() == 0 ? new JSONObject() : result.getJSONObject(0);
    }

    JSONArray mindmaps(String id) throws Exception {
        String raw = data("mindmaps?select=id,chapter_id,title,type,code_or_json,file_url&chapter_id=eq." + UUID.fromString(id) + "&order=created_at.asc", null, null);
        return raw.trim().isEmpty() ? new JSONArray() : new JSONArray(raw);
    }

    JSONArray questions(String id) throws Exception {
        return new JSONArray(data("questions?select=id,chapter_id,subject,question_text,options,correct_index,explanation,pyq_year,image_url,difficulty&chapter_id=eq." +
            UUID.fromString(id) + "&order=pyq_year.desc.nullslast,id.asc", null, null));
    }

    JSONArray fullPyqQuestions(int year) throws Exception {
        String raw = data("questions?select=id,chapter_id,subject,question_text,options,correct_index,explanation,pyq_year,image_url,difficulty,chapters!inner(is_published)&chapters.is_published=eq.true&pyq_year=eq." + year + "&order=id.asc", null, null);
        JSONArray all = new JSONArray(raw);
        JSONArray ordered = new JSONArray();
        for (String s : new String[]{"physics", "chemistry", "botany", "zoology"}) {
            int count = 0;
            for (int i = 0; i < all.length() && count < 45; i++) {
                JSONObject q = all.optJSONObject(i);
                if (q != null && s.equals(q.optString("subject"))) {
                    ordered.put(q);
                    count++;
                }
            }
        }
        return ordered;
    }

    void reportQuestion(String questionId, String reason, String details) throws Exception {
        JSONObject body = new JSONObject()
                .put("question_id", UUID.fromString(questionId).toString())
                .put("reason", reason)
                .put("details", details == null ? "" : details.trim());
        if (userId != null) body.put("user_id", userId);
        data("POST", "question_reports", body, "return=minimal");
    }

    JSONArray questionsByIds(List<String> ids) throws Exception {
        if (ids == null || ids.isEmpty()) return new JSONArray();
        StringBuilder joined = new StringBuilder();
        for (int i = 0; i < ids.size(); i++) {
            if (i > 0) joined.append(',');
            joined.append(UUID.fromString(ids.get(i)));
        }
        String inFilter = URLEncoder.encode("(" + joined + ")", "UTF-8");
        return new JSONArray(data("questions?select=id,chapter_id,subject,question_text,options,correct_index,explanation,pyq_year,image_url,difficulty&id=in." + inFilter, null, null));
    }

    JSONArray history() throws Exception {
        if (userId == null) return new JSONArray();
        return new JSONArray(data("test_attempts?select=id,mode,reference_id,score,max_score,accuracy,time_taken_sec,responses,created_at&user_id=eq." + userId + "&order=created_at.desc&limit=50", null, null));
    }

    void save(JSONObject result) throws Exception {
        result.put("user_id", userId);
        data("test_attempts?on_conflict=id", result, "resolution=ignore-duplicates,return=minimal");
    }

    Map<String, String> chapterProgress() throws Exception {
        Map<String, String> map = new HashMap<>();
        if (userId == null) return map;
        String raw = data("chapter_progress?select=chapter_id,status&user_id=eq." + userId, null, null);
        if (raw.trim().isEmpty()) return map;
        JSONArray rows = new JSONArray(raw);
        for (int i = 0; i < rows.length(); i++) {
            JSONObject r = rows.optJSONObject(i);
            if (r != null) map.put(r.optString("chapter_id"), r.optString("status"));
        }
        return map;
    }

    void setChapterProgress(String chapterId, String status) throws Exception {
        if (userId == null) return;
        UUID cid = UUID.fromString(chapterId);
        if ("unread".equals(status)) {
            data("DELETE", "chapter_progress?user_id=eq." + userId + "&chapter_id=eq." + cid, null, "return=minimal");
        } else {
            data("POST", "chapter_progress?on_conflict=user_id,chapter_id",
                new JSONObject().put("user_id", userId).put("chapter_id", cid.toString()).put("status", status),
                "resolution=merge-duplicates,return=minimal");
        }
    }

    JSONArray bookmarks() throws Exception {
        if (userId == null) return new JSONArray();
        String raw = data("question_bookmarks?select=question_id,source,created_at&user_id=eq." + userId + "&order=created_at.desc", null, null);
        return raw.trim().isEmpty() ? new JSONArray() : new JSONArray(raw);
    }

    void setBookmark(String questionId, String source, boolean add) throws Exception {
        if (userId == null) return;
        UUID qid = UUID.fromString(questionId);
        if (add) {
            data("POST", "question_bookmarks?on_conflict=user_id,question_id",
                new JSONObject().put("user_id", userId).put("question_id", qid.toString()).put("source", source),
                "resolution=ignore-duplicates,return=minimal");
        } else {
            data("DELETE", "question_bookmarks?user_id=eq." + userId + "&question_id=eq." + qid, null, "return=minimal");
        }
    }

    List<String> studyDates() throws Exception {
        List<String> dates = new ArrayList<>();
        if (userId == null) return dates;
        String raw = data("study_activity?select=activity_date&user_id=eq." + userId + "&order=activity_date.desc&limit=90", null, null);
        if (raw.trim().isEmpty()) return dates;
        JSONArray rows = new JSONArray(raw);
        for (int i = 0; i < rows.length(); i++) {
            JSONObject r = rows.optJSONObject(i);
            if (r != null) {
                String d = r.optString("activity_date");
                if (d.length() >= 10) dates.add(d.substring(0, 10));
            }
        }
        return dates;
    }

    void recordStudyActivity(String dateKey, int questionsPracticed) throws Exception {
        if (userId == null) return;
        data("POST", "rpc/record_daily_study_activity",
            new JSONObject().put("p_date", dateKey).put("p_questions", Math.max(0, questionsPracticed)), null);
    }

    JSONObject fetchMyAccessContext() throws Exception {
        String raw = data("POST", "rpc/get_my_access_context", new JSONObject(), null);
        return raw.trim().isEmpty() ? new JSONObject() : new JSONObject(raw);
    }

    JSONArray adminListUsers() throws Exception {
        String raw = data("POST", "rpc/admin_list_users", new JSONObject(), null);
        return raw.trim().isEmpty() ? new JSONArray() : new JSONArray(raw);
    }

    JSONObject adminSetSubscription(String targetUserId, String tier, String status, int daysValid, String notes) throws Exception {
        JSONObject body = new JSONObject()
                .put("p_user_id", UUID.fromString(targetUserId).toString())
                .put("p_tier", tier)
                .put("p_status", status)
                .put("p_notes", notes == null ? "" : notes.trim());
        if (daysValid > 0) body.put("p_days_valid", daysValid);
        else body.put("p_days_valid", JSONObject.NULL);
        String raw = data("POST", "rpc/admin_set_subscription", body, null);
        return raw.trim().isEmpty() ? new JSONObject() : new JSONObject(raw);
    }

    JSONObject adminSetUserAccess(String targetUserId, String role, boolean suspended, String reason) throws Exception {
        JSONObject body = new JSONObject()
                .put("p_user_id", UUID.fromString(targetUserId).toString())
                .put("p_role", role)
                .put("p_suspended", suspended)
                .put("p_reason", reason == null ? "" : reason.trim());
        String raw = data("POST", "rpc/admin_set_user_access", body, null);
        return raw.trim().isEmpty() ? new JSONObject() : new JSONObject(raw);
    }

    JSONObject adminSetFeatureGate(String featureKey, String requiredTier) throws Exception {
        JSONObject body = new JSONObject()
                .put("p_feature_key", featureKey)
                .put("p_required_tier", requiredTier);
        String raw = data("POST", "rpc/admin_set_feature_gate", body, null);
        return raw.trim().isEmpty() ? new JSONObject() : new JSONObject(raw);
    }

    JSONArray adminUserAttempts(String targetUserId) throws Exception {
        String raw = data("test_attempts?select=id,mode,reference_id,score,max_score,accuracy,time_taken_sec,created_at&user_id=eq."
                + UUID.fromString(targetUserId) + "&order=created_at.desc&limit=20", null, null);
        return raw.trim().isEmpty() ? new JSONArray() : new JSONArray(raw);
    }

    JSONArray adminListChapters() throws Exception {
        String raw = data("POST", "rpc/admin_list_chapters", new JSONObject(), null);
        return raw.trim().isEmpty() ? new JSONArray() : new JSONArray(raw);
    }

    void adminSaveChapter(String chapterIdOrNull, String sub, int classLevel, int chapterNumber, String title, boolean isPublished) throws Exception {
        String slug = title.toLowerCase(Locale.ROOT).replaceAll("[^a-z0-9]+", "-").replaceAll("(^-|-$)", "");
        if (slug.isEmpty()) slug = "chapter-" + chapterNumber;
        JSONObject body = new JSONObject()
                .put("subject", sub)
                .put("class_level", classLevel)
                .put("chapter_number", chapterNumber)
                .put("title", title.trim())
                .put("slug", slug)
                .put("is_published", isPublished);
        if (chapterIdOrNull == null || chapterIdOrNull.isEmpty()) {
            data("POST", "chapters", body, "return=minimal");
        } else {
            data("PATCH", "chapters?id=eq." + UUID.fromString(chapterIdOrNull), body, "return=minimal");
        }
    }

    void adminDeleteChapter(String chapterId) throws Exception {
        data("DELETE", "chapters?id=eq." + UUID.fromString(chapterId), null, "return=minimal");
    }

    void adminSaveSynopsis(String chapterId, String markdownContent, String revisionCapsule, String trapLines) throws Exception {
        JSONObject body = new JSONObject()
                .put("chapter_id", UUID.fromString(chapterId).toString())
                .put("markdown_content", markdownContent == null ? "" : markdownContent)
                .put("revision_capsule", revisionCapsule == null ? "" : revisionCapsule)
                .put("trap_lines", trapLines == null ? "" : trapLines);
        data("POST", "synopses?on_conflict=chapter_id", body, "resolution=merge-duplicates,return=minimal");
    }

    void adminSaveQuestion(String qIdOrNull, String chapterId, String sub, String text, JSONArray options,
                           int correctIdx, String explanation, Integer pyqYear, String difficulty) throws Exception {
        JSONObject body = new JSONObject()
                .put("chapter_id", UUID.fromString(chapterId).toString())
                .put("subject", sub)
                .put("question_text", text.trim())
                .put("options", options)
                .put("correct_index", Math.max(0, Math.min(3, correctIdx)))
                .put("explanation", explanation == null ? "" : explanation.trim())
                .put("difficulty", difficulty == null || difficulty.isEmpty() ? "medium" : difficulty);
        if (pyqYear != null && pyqYear > 0) body.put("pyq_year", pyqYear);
        else body.put("pyq_year", JSONObject.NULL);
        if (qIdOrNull == null || qIdOrNull.isEmpty()) {
            data("POST", "questions", body, "return=minimal");
        } else {
            data("PATCH", "questions?id=eq." + UUID.fromString(qIdOrNull), body, "return=minimal");
        }
    }

    int adminBulkImportQuestions(String chapterId, JSONArray questions) throws Exception {
        JSONObject body = new JSONObject()
                .put("p_chapter_id", UUID.fromString(chapterId).toString())
                .put("p_questions", questions);
        String raw = data("POST", "rpc/admin_bulk_import_questions", body, null);
        JSONObject res = raw.trim().isEmpty() ? new JSONObject() : new JSONObject(raw);
        return res.optInt("inserted", 0);
    }

    void adminDeleteQuestion(String questionId) throws Exception {
        data("DELETE", "questions?id=eq." + UUID.fromString(questionId), null, "return=minimal");
    }

    JSONArray adminListReports() throws Exception {
        String raw = data("question_reports?select=id,user_id,question_id,reason,details,status,created_at&order=created_at.desc&limit=50", null, null);
        return raw.trim().isEmpty() ? new JSONArray() : new JSONArray(raw);
    }

    void adminResolveReport(String reportId, String newStatus) throws Exception {
        data("PATCH", "question_reports?id=eq." + UUID.fromString(reportId),
                new JSONObject().put("status", newStatus), "return=minimal");
    }
}
