package dev.air.study;

import android.content.Context;
import android.content.SharedPreferences;
import android.net.Uri;
import android.util.Base64;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;

/** PKCE verifier is private to this install and is consumed once, including after process recreation. */
final class GoogleLogin {
    static final String CALLBACK = "dev.air.study://auth/callback";
    private static final int FLAGS = Base64.URL_SAFE | Base64.NO_WRAP | Base64.NO_PADDING;
    private final SharedPreferences pending;
    GoogleLogin(Context context) { pending = context.getSharedPreferences("google_login", Context.MODE_PRIVATE); }

    Uri start() throws Exception {
        byte[] random = new byte[48];
        new SecureRandom().nextBytes(random);
        String verifier = Base64.encodeToString(random, FLAGS);
        String challenge = Base64.encodeToString(MessageDigest.getInstance("SHA-256")
                .digest(verifier.getBytes(StandardCharsets.US_ASCII)), FLAGS);
        pending.edit().putString("proof", verifier).putLong("created", System.currentTimeMillis()).apply();
        return Uri.parse(BuildConfig.ENDPOINT + "/auth/v1/authorize").buildUpon()
                .appendQueryParameter("provider", "google")
                .appendQueryParameter("redirect_to", CALLBACK)
                .appendQueryParameter("code_challenge", challenge)
                .appendQueryParameter("code_challenge_method", "s256").build();
    }
    static boolean matches(Uri uri) {
        return uri != null && uri.isHierarchical() && CALLBACK.equals(uri.buildUpon().clearQuery().fragment(null).build().toString());
    }
    String consume() {
        String verifier = pending.getString("proof", null);
        long age = System.currentTimeMillis() - pending.getLong("created", 0);
        pending.edit().clear().apply();
        return age >= 0 && age < 600000 ? verifier : null;
    }
}
