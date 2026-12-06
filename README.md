# AIR — NEET-UG Study & CBT Portal

AIR is a student-focused NEET-UG preparation workspace combining the **79 NCERT syllabus chapters** (Class 11 & 12 across Physics, Chemistry, Botany, and Zoology) with **1,265 verified Previous Year Questions (PYQs)**, **7 full-length 180-question NEET-UG papers (2019–2025)**, an NTA-style **CBT exam engine**, and everyday **streak, consistency, and weakness-coaching telemetry**.

It runs out of the box in **Local Demo Mode** (using browser `localStorage`) and seamlessly connects to **Supabase** (Postgres, Auth, RLS policies, and RPCs) when environment credentials are provided.

---

## Key Features

- **Authentication & Target Year Onboarding**
  - Required login gate when Supabase is configured, supporting **Google OAuth**, **Phone Number + 6-digit OTP** (`+91` default E.164 normalization), and **Email + Password** (sign-in, account creation, and password reset).
  - First-time post-sign-in modal asking *"Which year are you preparing for NEET-UG?"* (`2026`, `2027`, `2028`, `2029`), persisted across `profiles` and Supabase Auth metadata.
- **Home & Daily Study Desk (`/`)**
  - Clean Daylight (`#FBFBFD`), Obsidian Dark, and Warm Parchment themes with crisp vector growth-chart AIR branding (`public/icon.svg`).
  - Quick subject directory, instant topic search, target exam badge, and one-click resume to the last chapter read.
- **Syllabus Browser (`/subjects/:subject`)**
  - Cross-subject (`All`, `PHY`, `CHE`, `BOT`, `ZOO`) filtering by Class (`11` / `12`), readiness, and search.
  - Displays per-chapter mastery status and chapter PYQ drill attempt counts.
- **Chapter Study Workspace (`/chapter/:slug`)**
  - **Synopsis:** NCERT-aligned notes rendered with KaTeX math (`remark-math` + `rehype-katex`), interactive **2-Minute Revision Capsule** flashcards (Deck & Grid view), and **Top 10 NCERT Trap Lines**.
  - **Mindmaps:** Interactive Mermaid diagrams, React Flow node maps, or pan/zoom image mindmaps.
  - **Mastery Tracker & PYQs:** Track progress (`To Read` → `Reading` → `Revised` → `Mastered`), filter chapter PYQs by year/difficulty, and launch chapter drills.
- **NEET-UG CBT Exam Engine (`/tests`, `/test/:mode/:id`)**
  - Authentic `+4 / -1` marking scheme, desktop split-pane layout & mobile question palette drawer, visited / answered / marked-for-review states, submit confirmation dialog, and optional instant explanation mode for chapter drills.
  - Automatically logs wrong answers to the **Mistake Notebook** and lets students bookmark or report questions.
- **Student Performance & Coaching Hub (`/profile`)**
  - **Daily Streak & Consistency:** Current streak, longest streak, 30-day consistency percentage, and 14-day attendance strip (`study_activity` table + `record_daily_study_activity` RPC).
  - **Overall Score Telemetry:** Total tests attempted, overall accuracy, best/average full mock score (`/ 720`), negative marks lost, and chapters completed (`/ 79`).
  - **What to Improve Guide:** Actionable priority coaching cards linking straight to weak subjects, mistake drills, and unread chapters.
  - **Subject & Chapter Ledger:** Per-subject accuracy and completion bars plus a filterable chapter ledger showing drill attempts and mastery status.
  - **Attempt History:** Reopen any past full mock or chapter drill in full solution-review mode.
- **Global Spotlight Command Search (`Cmd/Ctrl + K`)**
  - Powered by `cmdk` + Radix Dialog for instant navigation across all 79 chapters, subjects, and 2019–2025 full papers.
- **Admin CMS (`/admin`)**
  - Role-gated dashboard (or Demo Admin toggle) for managing chapters, Markdown synopses, Mermaid/React Flow mindmaps, bulk JSON PYQ imports, Question Bank edits, and student issue reports.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6, React Router v7
- **Styling & Motion:** Tailwind CSS v4 (`@tailwindcss/vite`), Motion (`motion/react`), Lucide icons
- **UI Primitives:** Radix UI Dialog (`@radix-ui/react-dialog`), `cmdk`
- **Content & Diagrams:** `react-markdown`, `remark-gfm`, `remark-math`, `rehype-katex`, `katex`, `mermaid`, `@xyflow/react`, `react-zoom-pan-pinch`
- **Backend & Auth:** Supabase (`@supabase/supabase-js`) with Postgres schema, Row Level Security, and RPC functions
- **Testing:** Vitest 3, Testing Library (`@testing-library/react`), `jsdom`

---

## Application Routes

| Route | View |
| --- | --- |
| `/` | Landing Hero & Daily Study Desk |
| `/subjects/:subject` | Syllabus Browser (`all`, `physics`, `chemistry`, `botany`, `zoology`) |
| `/chapter/:slug` | Chapter Synopsis, Capsules, Mindmaps & PYQs |
| `/tests` | Full PYQ Papers (2019–2025), Mistake & Bookmark Drills |
| `/test/:mode/:id` | CBT Test Engine & Solution Review |
| `/profile` | Student Streak, Performance Analytics, Coaching Guide & Account |
| `/admin` | Admin CMS & Question Bank |

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment (Optional for Demo Mode)

Without Supabase credentials, visitors can browse the bundled study material and practise locally. To use the development-only demo role switcher, set `VITE_ENABLE_DEMO_ROLES=true` when running the dev server without Supabase. Production login requires Supabase.

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Fill in your project credentials in `.env`:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```
3. Run [`supabase/schema.sql`](supabase/schema.sql) followed by [`supabase/seed.sql`](supabase/seed.sql) in the Supabase SQL Editor to create tables, RLS policies, RPCs, and seed the 79 NCERT chapters and PYQs.

For an existing installation, use the [role migration](supabase/migrations/20261203185415_air_login_roles.sql) and the [account access rollout instructions](docs/role-based-access.md#rollout-and-operation). The migration and frontend belong in the same release.

### Chapter slides

After the base schema and role migration, apply [the chapter slides migration](supabase/migrations/20261206180000_chapter_slides.sql) in each Supabase environment. It creates a private `chapter-slides` bucket and an optional attachment record for each chapter. Configure `SUPABASE_SERVICE_ROLE_KEY` as a server-only Vercel environment variable for that same Supabase project. The function also uses the existing Supabase URL and anonymous key. Redeploy after configuring environment variables.

1. Sign in as an admin, open **Admin → Chapters**, and edit an existing chapter. Save a new chapter before attaching its first PDF.
2. Under **Chapter Slides (PDF)**, choose a PDF up to 25 MiB, check the preview, and save. Enable downloads before saving if students should see a download button. The server checks the actual PDF and counts its pages before replacing the previous version.
3. Sign in as a student, open the published chapter, and choose **Slides**. Move a few pages, return Home, and use **Continue studying** to reopen the same slide. Progress is saved per account and chapter in the current browser.
4. To replace a deck, select another PDF in the same field. To remove it, use the delete control and confirm. A chapter without a deck shows “Slides for this chapter are coming soon.”

Run `node --test scripts/verify-chapter-slides.mjs` for the isolated HTTP lifecycle check. For a deployment smoke test, upload a small PDF to a draft chapter, preview it as an admin, then publish and open it as a student at phone width. Test the server endpoint through Vercel or `vercel dev`. Plain Vite serves the frontend only. Download visibility controls the in-app button. A browser displaying a PDF necessarily receives its contents.

### 3. Run Locally

```bash
npm run dev
```

### 4. Test & Production Build

```bash
# Run unit & end-to-end integration tests
npm test

# Type-check (tsc --noEmit) and create production bundle
npm run build
```

---

## Project Structure

```text
├── public/                 # PWA manifest, service worker, app icon
├── src/
│   ├── components/
│   │   ├── admin/          # Chapter, Synopsis, Mindmap, Bulk PYQ & Question Bank CMS
│   │   ├── cbt/            # QuestionCard, PaletteDrawer, TestResultView, ReportDialog
│   │   ├── layout/         # Desktop rail / MobileShell, BottomNav, CommandSpotlight
│   │   ├── portal/         # SynopsisViewer, MindmapViewer, Mermaid & ReactFlow canvases
│   │   └── shared/         # MarkdownMath (KaTeX), ErrorBanner
│   ├── contexts/           # AuthContext, ThemeContext
│   ├── lib/
│   │   ├── data/           # 79 NCERT chapters, synopses, mindmaps & 2019–2025 PYQs
│   │   ├── analytics.ts    # Streak, consistency, performance & coaching computation
│   │   ├── api.ts          # Supabase + local Demo Mode persistence layer
│   │   ├── pyqValidator.ts # JSON schema validation for bulk PYQ import
│   │   └── scoring.ts      # NEET +4/-1 scoring & palette state helpers
│   ├── pages/              # Route views and end-to-end integration tests
│   └── types/              # Shared TypeScript definitions
└── supabase/
    ├── schema.sql          # Tables, indexes, RLS policies & RPCs
    └── seed.sql            # 79 chapters & PYQ seed dataset
```
