# PROJECT BLUEPRINT: NEET-UG All-in-One Mobile-First Student Portal

> **Status:** Approved Architecture Blueprint (Phase 0)  
> **Target Audience:** NEET-UG Aspirants (Public Student Portal + NTA-Style CBT Engine + Admin CMS)  
> **Primary Viewport:** 360px–430px Mobile Browsers (iOS Safari & Android Chrome), responsive up to Tablet & Desktop

---

## 1. Product Overview & Mobile-First UX Strategy

### 1.1 Vision & Core Pillars
The **NEET-UG All-in-One Portal** unifies three mission-critical study workflows into a single zero-friction mobile web application:
1. **High-Yield NCERT Synopses & Dual Mindmaps (Module A):** Rapid chapter revision with KaTeX math/chemistry rendering, NCERT trap lines, 2-minute revision capsules, and interactive (`mermaid` / `@xyflow/react`) + static (`react-zoom-pan-pinch`) mindmaps.
2. **NTA-Style Mobile CBT Mock Test Engine (Module B):** Authentic latest-pattern 180-question compulsory Full PYQ Mock Tests (Physics 45, Chemistry 45, Biology 90 — no Section B, `+4 / -1 / 0`) and Chapter-wise PYQ Drills with optional Instant Solution mode.
3. **Built-in Mobile-Usable Admin CMS (Module C):** Protected `/admin` dashboard enabling instant publishing of chapters, Markdown synopses (with live 375px mobile preview), dual-mode mindmaps, and validated Bulk PYQ JSON imports.

### 1.2 Mobile-First Ergonomics & Design Tokens
- **Viewport Discipline:** Engineered for `360px–430px` screens with zero page-level horizontal overflow (`overflow-x: hidden`). Wide Markdown comparison tables, KaTeX display equations, and diagrams are wrapped in contained `overflow-x-auto` or pinch-zoom containers.
- **Thumb-Zone Ergonomics:**
  - **Fixed Bottom Navigation Bar** (4 tabs: `Home`, `Subjects`, `Mock Tests`, `Profile`) anchored within easy thumb reach (`64px` height + `env(safe-area-inset-bottom)`).
  - **Sticky Compact Top Header** (`52px`) containing contextual Back button, page title, quick Search trigger, and 1-tap Light/Dark Theme toggle.
  - **CBT Bottom Action Bar:** `Clear`, `Mark for Review`, `Prev`, and `Save & Next` pinned at the bottom during exams so students never reach to the top corners for primary actions.
- **Minimum Tap Targets:** Every interactive control (buttons, tabs, option radio cards, palette grid cells, accordion headers) enforces `min-h-[44px]` and `min-w-[44px]` with generous spacing (`gap-2` / `gap-3`).
- **Swipe & Drawer Patterns:**
  - **CBT Question Palette Bottom Sheet:** Slides up smoothly from the bottom on tap, showing color-coded status across all questions (`Not Visited`, `Answered`, `Marked for Review`, `Answered & Marked`) with instant jump.
  - **Fullscreen Mindmap Modal:** 1-tap expand for complex biological pathways and physics/chemistry flowcharts.
- **Theme System (High-Contrast Dark Default + 1-Tap Light Mode):**
  - **Dark Mode (Default):** Canvas `#0F172A` (Deep Navy), Elevated Card `#1E293B`, Border `#334155`, Primary Accent `#22C55E` (Electric Green), Text Primary `#F8FAFC`, Text Muted `#94A3B8`.
  - **Light Mode (Daytime Textbook):** Canvas `#F8FAFC`, Elevated Card `#FFFFFF`, Border `#E2E8F0`, Primary Accent `#16A34A`, Text Primary `#0F172A`, Text Muted `#475569`.
  - Persisted in `localStorage` (`neet_portal_theme`).
- **Offline-Friendly Reading & Demo Resilience:**
  - Last-visited chapter, recent mock attempts, and in-progress CBT exam state (`sessionStorage`) persist locally so flaky mobile networks or accidental refreshes do not erase exam progress.
  - When Supabase credentials (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) are not configured, the portal automatically runs in **Demo Mode** preloaded with the complete *Biotechnology: Principles and Processes* chapter and sample PYQs.

---

## 2. Complete Folder & File Tree

```text
NEET/
├── PROJECT_BLUEPRINT.md                 # Phase 0 master architecture blueprint
├── .env.example                         # VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY template
├── index.html                           # Mobile viewport meta, theme-color, KaTeX & Google Fonts
├── package.json                         # Dependencies & scripts (dev, build, test, lint)
├── tsconfig.json                        # Strict TypeScript config
├── vite.config.ts                       # Vite + React + Tailwind + Vitest config
├── supabase/
│   ├── schema.sql                       # PostgreSQL tables, indexes, triggers, storage buckets, RLS
│   └── seed.sql                         # Complete sample chapter (Biotechnology) + 5 PYQs
└── src/
    ├── main.tsx                         # App entry point + CSS/KaTeX imports
    ├── index.css                        # Tailwind v4 + CSS theme tokens + KaTeX mobile overflow rules
    ├── App.tsx                          # BrowserRouter + route tree + Auth/Theme providers
    ├── types/
    │   └── database.ts                  # Exact TS types for all 6 tables, CBT & Admin schemas
    ├── contexts/
    │   ├── ThemeContext.tsx             # Dark/Light theme state & toggle
    │   └── AuthContext.tsx              # Supabase Auth (Email/Google) + profiles.role + Demo user
    ├── lib/
    │   ├── supabase.ts                  # Supabase client & configuration detector
    │   ├── demoData.ts                  # In-memory/localStorage seed data matching seed.sql
    │   ├── api.ts                       # Unified data & Storage API (Supabase + Demo fallback)
    │   ├── scoring.ts                   # Pure NEET +4/-1/0 scoring & accuracy engine
    │   ├── pyqValidator.ts              # Pure Bulk PYQ JSON array validator
    │   └── __tests__/
    │       ├── scoring.test.ts          # Unit tests for NEET scoring & filtering
    │       └── pyqValidator.test.ts     # Unit tests for Bulk PYQ JSON validation
    ├── components/
    │   ├── layout/
    │   │   ├── MobileShell.tsx          # Sticky compact header + main container + bottom nav
    │   │   └── BottomNav.tsx            # Fixed 4-tab mobile navigation bar
    │   ├── portal/
    │   │   ├── SubjectCard.tsx          # Home subject tile (Physics/Chemistry/Botany/Zoology)
    │   │   ├── SynopsisViewer.tsx       # Markdown + KaTeX + Trap Lines accordion + Capsule cards
    │   │   ├── MindmapViewer.tsx        # Unified dual mindmap switcher + fullscreen modal
    │   │   ├── MermaidCanvas.tsx        # Mermaid renderer + error boundary + zoom wrapper
    │   │   ├── ReactFlowCanvas.tsx      # Interactive @xyflow/react node mindmap viewer
    │   │   └── StaticMindmapCanvas.tsx  # PNG/SVG (react-zoom-pan-pinch) & PDF responsive viewer
    │   ├── cbt/
    │   │   ├── PaletteDrawer.tsx        # Mobile bottom-sheet question status palette
    │   │   ├── QuestionCard.tsx         # Question prompt + KaTeX + image zoom + A/B/C/D options
    │   │   ├── TestResultView.tsx       # Score/720, subject accuracy, wrong/unattempted review
    │   │   └── __tests__/
    │   │       └── cbtState.test.tsx    # Palette status & CBT interaction tests
    │   └── admin/
    │       ├── ChaptersManager.tsx      # Create/edit/publish chapters CRUD
    │       ├── SynopsisUploader.tsx     # Markdown + Trap/Capsule editor + live 375px preview
    │       ├── MindmapUploader.tsx      # Dual-mode (Mermaid/ReactFlow + Storage File upload)
    │       └── BulkPyqImporter.tsx      # JSON paste + schema validator + 1-click bulk insert
    └── pages/
        ├── HomePage.tsx                 # Quick-continue, subjects, full PYQ launch, recent score
        ├── SubjectBrowserPage.tsx       # Class 11/12 pills, search, chapter availability badges
        ├── ChapterWorkspacePage.tsx     # Sticky 3-tab workspace (Synopsis / Mindmaps / PYQs)
        ├── TestsHubPage.tsx             # Full PYQ papers & Chapter-wise drill selector
        ├── TestEnginePage.tsx           # Full-screen NTA mobile CBT mock test runner
        ├── ProfilePage.tsx              # Sign-in/up, target year, attempt history, admin link
        └── AdminPage.tsx                # Role-gated 4-tab Admin CMS
```

---

## 3. Full Supabase PostgreSQL Schema + Storage + RLS Policies

### 3.1 Tables & Columns
1. **`public.profiles`**
   - `id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE`
   - `full_name TEXT`
   - `role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin'))`
   - `target_year INT CHECK (target_year >= 2024 AND target_year <= 2035)`
   - `created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`
2. **`public.chapters`**
   - `id UUID PRIMARY KEY DEFAULT gen_random_uuid()`
   - `subject TEXT NOT NULL CHECK (subject IN ('physics', 'chemistry', 'botany', 'zoology'))`
   - `class_level INT NOT NULL CHECK (class_level IN (11, 12))`
   - `chapter_number INT NOT NULL CHECK (chapter_number > 0)`
   - `title TEXT NOT NULL`
   - `slug TEXT NOT NULL UNIQUE`
   - `is_published BOOLEAN NOT NULL DEFAULT FALSE`
3. **`public.synopses`**
   - `id UUID PRIMARY KEY DEFAULT gen_random_uuid()`
   - `chapter_id UUID NOT NULL UNIQUE REFERENCES public.chapters(id) ON DELETE CASCADE`
   - `markdown_content TEXT NOT NULL`
   - `trap_lines JSONB NOT NULL DEFAULT '[]'::jsonb`
   - `revision_capsule JSONB NOT NULL DEFAULT '[]'::jsonb`
   - `updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`
4. **`public.mindmaps`**
   - `id UUID PRIMARY KEY DEFAULT gen_random_uuid()`
   - `chapter_id UUID NOT NULL REFERENCES public.chapters(id) ON DELETE CASCADE`
   - `title TEXT NOT NULL`
   - `type TEXT NOT NULL CHECK (type IN ('mermaid', 'reactflow', 'image', 'pdf'))`
   - `code_or_json TEXT`
   - `file_url TEXT`
   - `created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`
5. **`public.questions`**
   - `id UUID PRIMARY KEY DEFAULT gen_random_uuid()`
   - `chapter_id UUID NOT NULL REFERENCES public.chapters(id) ON DELETE CASCADE`
   - `subject TEXT NOT NULL CHECK (subject IN ('physics', 'chemistry', 'botany', 'zoology'))`
   - `pyq_year INT`
   - `question_text TEXT NOT NULL`
   - `image_url TEXT`
   - `options JSONB NOT NULL CHECK (jsonb_typeof(options) = 'array' AND jsonb_array_length(options) = 4)`
   - `correct_index INT NOT NULL CHECK (correct_index BETWEEN 0 AND 3)`
   - `explanation TEXT NOT NULL`
   - `difficulty TEXT NOT NULL DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard'))`
6. **`public.test_attempts`**
   - `id UUID PRIMARY KEY DEFAULT gen_random_uuid()`
   - `user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE`
   - `mode TEXT NOT NULL CHECK (mode IN ('full_pyq', 'chapter_drill'))`
   - `reference_id TEXT NOT NULL`
   - `score INT NOT NULL`
   - `max_score INT NOT NULL`
   - `accuracy NUMERIC(5,2) NOT NULL`
   - `time_taken_sec INT NOT NULL`
   - `responses JSONB NOT NULL DEFAULT '{}'::jsonb`
   - `created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`

### 3.2 Indexes & Auth Trigger
- `idx_chapters_subject_class_pub` on `chapters(subject, class_level, is_published)`
- `idx_questions_chapter` on `questions(chapter_id)`
- `idx_questions_pyq_year` on `questions(pyq_year) WHERE pyq_year IS NOT NULL`
- `idx_test_attempts_user_created` on `test_attempts(user_id, created_at DESC)`
- Trigger `on_auth_user_created` calling `public.handle_new_user()` (`SECURITY DEFINER`) to automatically insert a default `'student'` row in `public.profiles`.
- Helper function `public.is_admin()` (`SECURITY DEFINER`, `STABLE`) returning `EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')`.

### 3.3 Storage Buckets
- **`mindmaps`** (`public = true`): Stores uploaded static PNG/SVG/JPG/WebP/PDF mindmaps.
- **`question-images`** (`public = true`): Stores optional diagram images referenced by `questions.image_url`.

### 3.4 Row Level Security (RLS) Matrix
| Table / Bucket | Public (`anon` / `authenticated`) | Authenticated Owner | Admin (`is_admin()`) |
|---|---|---|---|
| `chapters` | `SELECT` where `is_published = true` | Same | Full `ALL` (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) |
| `synopses` | `SELECT` where parent chapter `is_published = true` | Same | Full `ALL` |
| `mindmaps` | `SELECT` where parent chapter `is_published = true` | Same | Full `ALL` |
| `questions` | `SELECT` where parent chapter `is_published = true` | Same | Full `ALL` |
| `profiles` | None | `SELECT`, `INSERT`, `UPDATE` own row (`role` locked unless admin) | Full `ALL` |
| `test_attempts` | None | `SELECT`, `INSERT` where `auth.uid() = user_id` | `SELECT` all |
| `storage.objects` (`mindmaps`, `question-images`) | `SELECT` public | None | `INSERT`, `UPDATE`, `DELETE` |

---

## 4. Exact JSON & Markdown Schemas

### 4.1 Synopsis Schema (`synopses`)
- `markdown_content` (Markdown + GFM Tables + `$...$` / `$$...$$` KaTeX math/chemistry):
```markdown
## Restriction Enzymes (Molecular Scissors)
EcoRI recognizes the palindromic sequence $5'\text{-GAATTC-}3'$ and cuts between **G** and **A**.

| Feature | Exonuclease | Endonuclease |
|---|---|---|
| Cut Site | Ends of DNA | Specific internal sites |
```
- `trap_lines` (`JSONB` array of strings):
```json
[
  "EcoRI cuts between G and A (not after A) leaving sticky ends 5'-AATT-3'.",
  "pBR322 has rop coding for proteins involved in plasmid replication, NOT antibiotic resistance."
]
```
- `revision_capsule` (`JSONB` array of strings):
```json
[
  "Restriction enzymes belong to class Hydrolases (specifically nucleases).",
  "DNA fragments move toward the ANODE (+) in agarose gel electrophoresis because DNA is negatively charged."
]
```

### 4.2 Dual Mindmaps Schema (`mindmaps`)
- **Mermaid (`type = "mermaid"`):** `code_or_json` stores valid Mermaid syntax:
```mermaid
flowchart TD
  A["Isolate Genomic DNA"] --> B["Cut with Restriction Endonuclease"]
  B --> C["Amplify Gene via PCR"]
```
- **React Flow (`type = "reactflow"`):** `code_or_json` stores JSON `{ "nodes": Node[], "edges": Edge[] }`:
```json
{
  "nodes": [
    { "id": "1", "position": { "x": 120, "y": 20 }, "data": { "label": "rDNA Technology" } },
    { "id": "2", "position": { "x": 120, "y": 120 }, "data": { "label": "Restriction Enzymes" } }
  ],
  "edges": [
    { "id": "e1-2", "source": "1", "target": "2", "animated": true }
  ]
}
```
- **Static (`type = "image" | "pdf"`):** `file_url` stores public Supabase Storage URL from `mindmaps` bucket.

### 4.3 Bulk PYQ JSON Schema (`questions` import array)
```json
[
  {
    "subject": "botany",
    "pyq_year": 2023,
    "question_text": "Given below are two statements regarding **EcoRI** recognition sequence $5'\\text{-GAATTC-}3'$...",
    "image_url": null,
    "options": [
      "Between G and A on both strands",
      "Between A and A on both strands",
      "Between T and C on both strands",
      "At the 3' blunt end"
    ],
    "correct_index": 0,
    "explanation": "NCERT Class 12 Ch.11: EcoRI cuts the DNA strands between bases G and A only when the sequence GAATTC is present.",
    "difficulty": "easy"
  }
]
```
Validation rules enforced by `pyqValidator.ts`:
- Top-level value must be a non-empty JSON array.
- Each item must have: `subject` in `['physics','chemistry','botany','zoology']`, non-empty `question_text`, `options` array of exact length `4` with non-empty strings, integer `correct_index` in `0..3`, non-empty `explanation`, `difficulty` in `['easy','medium','hard']`, and optional `pyq_year` (`1988..2030` or `null`) + `image_url` (`string | null`).

---

## 5. Screen-by-Screen Mobile Wireframe Specs (360px–430px)

### 5.1 Student Portal (Module A)
- **Home (`/`):**
  - Sticky Header: Brand badge (`NEETPrep`), Search icon, Theme Toggle.
  - Hero Quick-Continue Card: Last opened chapter + `Resume Reading ->` button (`48px` height).
  - 2×2 Subject Grid: Physics (Blue accent), Chemistry (Amber accent), Botany (Emerald accent), Zoology (Rose accent) with published chapter counts.
  - Full PYQ Quick-Launch Card: Latest NEET Full Mock (`180 Qs • 180 Min • +4/-1`) + `Launch Paper ->`.
  - Recent Test Score Summary Card: Score `/720` (or drill), accuracy badge, `Review Mistakes ->`.
- **Subject Browser (`/subjects/:subject`):**
  - Horizontal filter pills: `All`, `Class 11`, `Class 12` + full-width instant search input (`44px` height).
  - Vertical Chapter List: Chapter number pill, title, availability chips (`Synopsis`, `Mindmap`, `N PYQs`).
- **Chapter Workspace (`/chapter/:slug`):**
  - Sticky 3-Tab Switcher (`Synopsis` | `Mindmaps` | `PYQs`), `44px` tab buttons.
  - Tab 1: Scrollable Markdown/KaTeX prose + contained horizontal-scroll tables + Collapsible "Top 10 NCERT Trap Lines" accordion + "2-Minute Revision Capsule" cards.
  - Tab 2: Mindmap selector pills (when >1 mindmap exists), interactive Mermaid/ReactFlow canvas or pinch-zoom static image/PDF viewer, and Fullscreen modal toggle.
  - Tab 3: Chapter PYQ stats (total count, Easy/Med/Hard distribution, Instant Solution toggle) + full-width `Start Chapter PYQ Drill` CTA.

### 5.2 NTA-Style Mobile CBT Mock Test Engine (Module B)
- **Tests Hub (`/tests`):**
  - Segment switch (`Full PYQ Papers` | `Chapter Drills`), year cards showing uploaded count (`N / 180 Qs`), and chapter drill cards with optional "Instant Solution" toggle.
- **Test Runner (`/test/:mode/:id`):**
  - Top Sticky Bar: Countdown Timer (`MM:SS` / `HH:MM:SS`, red pulse < 5m), Question Counter (`Q 1/180`), `Palette` Drawer Button, `Submit` button.
  - Subject Switcher Bar (Full PYQ mode): `PHY` | `CHEM` | `BIO` tabs jumping directly to the first question of that section.
  - Main Scroll Area: Question card (PYQ Year badge, Difficulty badge, KaTeX prompt, optional tap-to-zoom diagram), 4 large radio option cards (`A`, `B`, `C`, `D` with `min-h-[52px]`), and Instant Solution reveal card (when enabled in Chapter Drill).
  - Bottom Sticky Action Bar: `Clear` | `Mark` | `Prev` | `Save & Next`.
  - **Palette Drawer (Bottom Sheet):** Legend (`Not Visited`, `Answered`, `Marked`, `Answered & Marked`) + 5-column responsive grid of numbered `44px` buttons.
- **Result & Mistake Tracker (Post-submit view):**
  - Score Card (`score / max_score`), Accuracy %, Correct / Wrong / Unattempted counts, Negative Marks Lost (`-X`), Subject-wise breakdown bar.
  - Filter toggle: `Wrong & Unattempted Only` (1-tap default focus) vs `All Questions`, displaying full NCERT explanation + user answer vs correct answer highlights.

### 5.3 Built-in Admin Dashboard (Module C — `/admin`)
- Protected by `profiles.role === 'admin'` (renders informative access status + sign-in/demo helper if unauthorized).
- 4 responsive tabs (`Chapters`, `Synopsis`, `Mindmaps`, `Bulk PYQs`):
  1. **Chapters Manager:** Add/edit chapter form + list with Publish/Unpublish toggle switch.
  2. **Synopsis Uploader:** Chapter dropdown, Markdown textarea, Trap Lines & Revision Capsule editors (supports JSON array or newline input), live `375px` mobile preview pane with KaTeX, Save button.
  3. **Mindmap Uploader:** Mode toggle (`Interactive: Mermaid / ReactFlow` vs `Static File: PNG / SVG / PDF`), live preview canvas, Save button.
  4. **Bulk PYQ Importer:** Chapter selector, JSON textarea + "Load Sample JSON" helper, real-time schema validator badge (`Valid: N rows` / exact line/row errors), `Bulk Insert Questions` CTA.

---

## 6. Phased Build & Verification Checklist

| Phase | Scope | Verification Criteria |
|---|---|---|
| **Phase 0** | `PROJECT_BLUEPRINT.md` | All 6 architecture sections documented in root `PROJECT_BLUEPRINT.md` |
| **Phase 1** | Vite + React + TS + Tailwind + Supabase SQL & Seed | Dependencies installed; `supabase/schema.sql` & `supabase/seed.sql` complete |
| **Phase 2** | Design system, `types`, `api.ts`, `scoring.ts`, `pyqValidator.ts` | `npx vitest run` passes scoring & validator unit tests |
| **Phase 3** | Module C: Admin Dashboard (`/admin`) | All 4 admin tabs compile & handle CRUD/preview/validation cleanly |
| **Phase 4** | Module A: Student Portal (`/`, `/subjects/:subject`, `/chapter/:slug`, `/profile`) | KaTeX, Trap Lines, Revision Capsule, Dual Mindmaps & Theme toggle verified |
| **Phase 5** | Module B: Mobile CBT Mock Test Engine (`/tests`, `/test/:mode/:id`) | Full PYQ & Chapter Drill modes, Palette drawer, Timer, Result & Mistake review verified |
| **Phase 6** | Full Verification & Mobile Viewport Audit | `npx vitest run`, `npx tsc --noEmit`, `npm run build` pass with 0 errors; 375px mobile browser check passes with 0 horizontal overflow |
