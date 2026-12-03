# AIR mobile redesign · Implementation and release checks

Start with [the content hierarchy and URL contract](01-navigation-and-content.md). Build the [phone layouts](02-mobile-screens.md) in the following order. Ship a complete Home → chapter journey before expanding the other screens.

## 1. Make chapter links reliable

The app uses React Router's `BrowserRouter` in `src/App.tsx`. Configure the Vercel deployment to serve the SPA entry document on direct requests for the app's client routes, including nested chapter and exam URLs. Preserve actual static assets, downloads and any API routes. Verify on a preview deployment. Clicking links inside Vite alone cannot reproduce the production failure.

Update `src/components/layout/MobileShell.tsx` so a direct-entry chapter has a real Up link to its subject and class. Browser Back should restore the previous screen when there is one. Replace the invalid-subject fallback to Botany in `src/pages/SubjectBrowserPage.tsx` with a clear route back to the Study directory.

## 2. Deliver discovery from Home through a chapter

- Update `src/components/layout/BottomNav.tsx` and the desktop shell labels together. Reorder `src/pages/HomePage.tsx` as specified. Reuse the subject metadata in `src/types/database.ts`, the existing last-read helper and the existing theme variables in `src/index.css`.
- Refactor `src/pages/SubjectBrowserPage.tsx` into the directory and the scoped chapter picker. Reuse the picker for practice. Keep sorting by numeric chapter number within subject and class. Derive counts from published records in the active data source. Loading, empty, pending-content and failed requests need distinct states. Support retry and guard against stale responses when switching subjects quickly.
- Share one lightweight search index between Study and `src/components/layout/CommandSpotlight.tsx`. Index published titles, parent paths, aliases and section IDs. Include result type in each key. Serve or cache compact outline records. Do not download the full question bank, every mind map or all chapter bodies to search from Home.

## 3. Add real lesson and topic destinations

The current model has a chapter, a chapter-level Markdown synopsis, revision data, maps and questions. There is no first-class lesson or topic in `src/types/database.ts`. A chapter already has a stable slug, and questions, attempts and mastery reference existing IDs. Keep those identities.

1. Add an ordered chapter outline with lesson ID, label, source section reference and child topics. Each topic needs an ID, label and source block reference. Scope lesson IDs to the chapter and topic IDs to the lesson. Keep the synopsis as the source of the reading text. A chapter resource or untagged question can stay at chapter level.
2. Derive initial lessons from actual Markdown heading nodes. Preserve preambles, nested headings, unheaded paragraphs, tables, math and fenced blocks. Never split a document on a raw `##` string. Where no useful headings exist, provide one “Chapter notes” lesson containing the whole body. A chapter with only maps or questions opens directly to its available resources. Where a lesson has no specific topics, open its body without an empty topic picker.
3. Seed Units and Measurements from `src/lib/data/physics.ts` using the mapping in document 01. Use source headings as default labels. Let an editor set shorter labels, anchors and order. Store explicit IDs once assigned. Handle duplicate headings, edits and retired anchors predictably. If an anchor no longer resolves, keep the full notes reachable and flag the mapping for editorial repair.
4. Expose outline summaries and the selected lesson through `src/lib/api.ts`. Support the existing demo backend in `src/lib/demoData.ts` and the Supabase backend. If adding persisted outline metadata, make the migration additive and re-runnable, keep legacy synopses readable, and apply the same parent publication and admin-only write policies as the existing content. Index summaries must obey the same visibility rules. Refresh them after publishing, editing or unpublishing.
5. In `src/pages/ChapterWorkspacePage.tsx` render the contents first. Reuse `SynopsisViewer`, `MindmapViewer` and `MarkdownMath` for their existing strengths. Resolve the lesson and topic after content loads, then focus and scroll to the passage below the app header. Save an optional last-read lesson/topic alongside the chapter. Read old chapter-only records and fall back when the saved destination is unavailable.

## 4. Separate year papers from practice

Update `src/pages/TestsHubPage.tsx` and the exam entry links in Home and Spotlight. Present details before launch. Use the same question selection rules for preview counts and engine initialization. The current full-paper loader in `src/lib/api.ts` takes up to 45 questions per subject. With the current configuration, completeness requires 45 **available** questions in each of the four subjects. A raw year total of 180 can conceal a missing section.

For a partial year, offer chapter practice filtered to that year. Reuse the practice picker, show only chapters with matching year questions, and forward `year` to the existing chapter drill route. For an old full-paper URL pointing to a partial year, show the partial-year details before starting any new session. Preserve historical attempts and resume any previously started session under its original rules. This approach uses the existing drill timer and scoring and keeps partial practice out of new full-mock statistics.

Retain `/test/chapter_drill/bookmarks`, `/test/chapter_drill/mistakes`, chapter IDs and the `instant`, `year` and `difficulty` query parameters. The timer, answer palette, submit confirmation, saved responses and results in `src/pages/TestEnginePage.tsx` remain part of the regression suite.

## 5. Finish Profile and editorial workflows

Reorder `src/pages/ProfilePage.tsx` around resume, recent attempts and subject progress. Keep legacy mastery, bookmarks, mistakes and history usable for demo and authenticated accounts. In `src/pages/AdminPage.tsx` and `src/components/admin/`, make chapter selection precede editing. Reuse the existing chapter, synopsis, map and question tools. Validate section references in the preview and use the same renderer a student sees. A failed save keeps the draft and displays a retry action.

## Acceptance checklist

Use a fresh demo session for first-visit cases, a populated session for returning-student cases, and an authorized test account for Supabase publication checks. Run the mobile journeys at 360 × 740 and 390 × 844. Repeat the core browse journey at 320 px wide and check the desktop shell at 1024 px or wider.

| Check | Passing result |
| --- | --- |
| New student, known subject | At 360 × 740 all four subjects and search are visible on Home. Tap Physics, then Units and Measurements. The chapter opens in two taps without scrolling past other subjects. |
| Class and long title | From Physics choose Class 12. Find Semiconductor Electronics, read its full title and return. The selected class, list position and subject are restored. |
| Same title, different subjects | Search “thermodynamics”. Physics and Chemistry are separately labeled. Each opens its own stable slug. Back restores the query. A nonexistent query offers recovery. |
| Find a concept | Search “rounding add”. Open the addition/subtraction passage in Units and Measurements. Copy the URL into a fresh tab and refresh. The same passage is visible and focused. |
| Legacy and unusual content | Open an old chapter URL, an unheaded synopsis, a maps-only chapter, a duplicate-heading fixture and a stale topic anchor. Each has a readable destination. No content vanishes. |
| Full and partial exams | A complete year starts its timed session only after Start. A year with five questions and a fixture with 180 unevenly distributed questions both appear as partial. Partial-year practice includes only the selected year and chapter. |
| Attempt integrity | Start a drill with year and difficulty, answer, refresh and submit. Answers, timer and scoring survive. Check bookmarks, mistakes and one pre-existing attempt in history. |
| Published content | Publish, rename, reorder and unpublish a test lesson or its parent using a test account. Student views and search match the publication model; stale links recover. A student cannot use admin writes. |
| Mobile interaction | Keyboard and touch can operate search, all tabs, disclosures and dialogs. At 200% text size no page-wide sideways scroll, clipped actions or hidden last row. Math tables can scroll locally. Focus returns to the opener when a dialog closes. |
| Real deployment | Open Home, a copied chapter/topic, Exams, Profile and Admin directly on preview. Refresh each. Authorized routes render the correct screen; restricted routes render their access screen. A real asset still returns its proper content type. |

Extend the existing tests in `src/pages/__tests__/portalFlows.test.tsx`, `src/lib/__tests__/syllabus.test.ts` and `src/components/cbt/__tests__/cbtState.test.tsx` where they exercise these behaviors. Run `npm test` and `npm run build`. Attach a phone-width recording of Home → chapter → topic → Back and one of Exams → partial year → practice. Record the preview URLs used for the direct-entry checks.

## Verification · 3 December 2026

The production build succeeded and all 34 automated tests passed. Mobile Chrome opened a chapter from Home in two taps at 320, 360 and 390 CSS pixels wide. The same journey worked at 1024 pixels. At 360 × 740 all four subjects fit above the bottom navigation. At 320 CSS pixels the Class 12 list fit the viewport with text enlarged to 200%.

The connected Supabase catalogue contained 79 published chapters, 249 lessons and 725 linked topics. A rolled-back verification transaction checked draft visibility, publication, a renamed and reordered outline, student write restrictions and unpublication. The verification chapter was absent after rollback. A guest browser answered a filtered question, refreshed, submitted and reopened the saved result from Profile.

**Vercel preview.** A mobile browser opened each of the following routes directly through the project's existing preview protection. The chapter link also retained focus on the addition/subtraction topic after refresh. The preview served the app's JavaScript asset with its correct content type.

- [Home](https://air-bulb7if1m-bhaskararamkarris-projects.vercel.app/)
- [Physics](https://air-bulb7if1m-bhaskararamkarris-projects.vercel.app/subjects/physics)
- [Rounding in addition and subtraction](https://air-bulb7if1m-bhaskararamkarris-projects.vercel.app/chapter/units-and-measurements?lesson=significant-figures#rounding-add-sub)
- [Exams](https://air-bulb7if1m-bhaskararamkarris-projects.vercel.app/tests)
- [Profile](https://air-bulb7if1m-bhaskararamkarris-projects.vercel.app/profile)
- [Admin access screen](https://air-bulb7if1m-bhaskararamkarris-projects.vercel.app/admin)

**Phone recordings** were captured at 390 × 844 against the local production build using the published catalogue.

- [Chapter, lesson, topic and Back](verification/chapter-topic.webm)
- [Partial year to chapter practice](verification/partial-paper-practice.webm)
