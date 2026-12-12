# AIR development handoff

**9 December 2026 · Native Android 0.2.0 · Build 3 · Package `dev.air.study`**

AIR is a NEET-UG study portal with a React web client and a native Android app backed by the same Supabase project. The Android debug APK was installed and tested on a physical Android 16 phone. The owner's design decision is to keep native Android screens and match the mobile website's appearance and navigation.

**Start in the original project folder.** At handoff, local `main` and its tracking branch `origin/main` both point to `3fd532b`, the web portal's Liquid Glass integration. The entire `android/` directory is untracked. A clone of that revision alone is missing the Android project. Use the original workspace or obtain the native source before continuing. [GitHub repository](https://github.com/bhaskararamkarri/AIR) · [Live portal](https://air-omega.vercel.app/)

## What works in the APK

| Area | Current behavior |
| --- | --- |
| Home and navigation | Home, Study, Exams and Profile share a bottom dock. Home has a two-column subject grid, catalog search and a shortcut to resume studying. The app uses Quicksand, subject artwork and three themes matching the portal. |
| Study library | Students browse Physics, Chemistry, Botany and Zoology, filter by class, and find chapters by name or indexed lesson and topic text. Chapter screens bring together contents, revision notes, slides and practice. |
| Reading and practice | Markwon renders notes. Android's PDF renderer displays protected chapter slides. Students can answer questions, review their choices and explicitly save an attempt. Scoring is +4 for correct, −1 for incorrect and 0 for unanswered. |
| Exams and profile | Students can practise chapter questions filtered by exam year and view saved attempts. Timed full-length papers and the admin content-management screens are available on the web. |
| Accounts | Google sign-in opens a system browser tab and returns to AIR through `dev.air.study://auth/callback` using PKCE. Email/password and SMS flows are also implemented. The app reads the signed-in user's database profile for the student or admin role. Both roles can access the native study screens. |

## Where to work

- For navigation and screen layout, start with `MainActivity.java`, `PortalViews.java` and `AirViews.java` under [the native source directory](../android/app/src/main/java/dev/air/study/). Compare screens against the [portal design system](portal-design-system.md), [mobile screen specifications](mobile-redesign/02-mobile-screens.md) and [web navigation](../src/components/layout/BottomNav.tsx).
- For authentication and data, start with `GoogleLogin.java`, `SessionVault.java` and `AirApi.java`. The catalog uses `get_study_catalog`. Role enforcement is documented in [the access rules](role-based-access.md).
- For slide failures, trace `Slides.java` through the [protected slide endpoint](../api/chapter-slides.mjs). For scoring, start with `Drill.java`. For regression coverage, see [the physical-device tests](../android/app/src/androidTest/java/dev/air/study/NativeFlowsTest.java).

## Verification record

| Check | Result |
| --- | --- |
| Local Android unit tests | 6 passed across `DrillTest` and `StudyScreenTest`. |
| Physical-device tests | 3 passed using isolated fixtures. Coverage included browsing, notes, practice and saving, PDF paging in both directions, navigation and theme switching. |
| Live account and content | The owner completed Google sign-in and reached Study. The session persisted on relaunch. The live catalog returned 79 published chapters at the time of testing. The first page of the 20-page *The Living World* deck rendered. Live second-page rendering and a live write to the owner's attempt history remain unverified. |
| Android lint | 0 errors and 1 warning for a long vector path in the Physics icon. |

These are the results from the development run. The unit-test and lint reports were inspected again for this handoff. Full visual parity across every browser screen and device size remains unverified.

## Reproduce the build and device checks

Use JDK 17, Android SDK Platform 35 and Build Tools 35.0.0. Configure the SDK path and supply `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` through the environment or the portal's local `.env`. The APK accepts a public anon or publishable key. The Google callback above must be allowed in the same Supabase project.

From the project root in PowerShell, with one unlocked, USB-authorized phone connected:

```powershell
cd android
.\gradlew.bat :app:assembleDebug :app:testDebugUnitTest :app:lintDebug
adb devices -l
adb install -r app/build/outputs/apk/debug/app-debug.apk
.\gradlew.bat :app:connectedDebugAndroidTest
adb shell am start -n dev.air.study/.MainActivity
```

The installed build uses the laptop's debug signing key. An in-place update needs the same signing identity. The local debug APK's SHA-256 is `A62369CB6B51FB2E3B6E26C2FC5F89DD111652DDE2F3BD50DB88CBA55033323F`. See the [Android README](../android/README.md) for setup details.

## Next steps for the receiving agent

1. Take delivery of the local native project first. When publishing the source, include the Gradle wrapper, app source, resources and tests. Keep local configuration, build outputs and signing keys out of Git.
2. For the next UI pass, compare Home, Study, a chapter, Exams and Profile on the same phone against the mobile portal using the same account, content and theme. Record remaining differences screen by screen.
3. If release distribution is requested, set up release signing and test that build separately. The current deliverable is a device-installed debug APK.
