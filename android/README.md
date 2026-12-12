# AIR for Android

The Android app uses native views, Markwon for study notes, Android's PDF renderer for slides, and the same Supabase project as the AIR portal. Students can browse published chapters, search the catalog, read notes, practise chapter questions, review answers, and save an attempt to their account. Both student and admin accounts can use the study screens. Content administration and timed full-length papers are available in the web portal.

## Build and install

Use JDK 17, Android SDK Platform 35 and Build Tools 35.0.0. Set `ANDROID_HOME` or configure the SDK location in Android Studio. The build reads `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from the environment or the portal's local `.env`. Only a public anon or publishable key is accepted.

From this directory on Windows:

```powershell
.\gradlew.bat :app:assembleDebug :app:testDebugUnitTest :app:lintDebug
adb install -r app/build/outputs/apk/debug/app-debug.apk
adb shell am start -n dev.air.study/.MainActivity
```

The debug APK is signed with the local Android debug key. Updates installed over it need the same signing key. The app supports Android 8.0 and newer.

## Account and device testing

Google sign-in uses a system browser tab and a single-use PKCE verifier. The exact redirect URL in Supabase Authentication settings must include `dev.air.study://auth/callback`. The APK also supports email/password and SMS sign-in for existing accounts.

Run `:app:connectedDebugAndroidTest` with one unlocked Android device connected. The physical-device tests exercise chapter filters, notes, practice scoring and native PDF page navigation with isolated data. The account owner completes the live Google sign-in on the device. No account credentials are needed by the fixture tests.
