# AIR mobile redesign · Screen specifications

Use [the navigation contract](01-navigation-and-content.md) for labels, hierarchy and destinations. The sketches show reading order at 390 px. Brackets indicate interactive controls. Copy and counts shown in examples must come from the selected content in production.

## Home and Study

```text
Home                              [Theme]

[ Search chapters and topics            ]

Subjects
[ Physics       › ]  [ Chemistry      › ]
[ Botany        › ]  [ Zoology        › ]

Continue studying                         ← returning student only
[ Units and Measurements                › ]
  Physics · Class 11

Exams
[ Previous-year papers                  › ]
[ Chapter practice                      › ]

 Home        Study        Exams       Profile
```

Replace the first-visit statistics panel and “Enter Study Desk” button with a search field and four subject links. At 360 × 740 all four links should fit above the bottom navigation at default text size. Each subject tile gets its full name, a consistent subject color and a distinct icon or symbol. Use the existing four subject colors. Avoid miniature progress bars on a new account. A returning student gets a single resume link showing the last valid destination. With no history, move Exams up.

Study opens the same subject directory, with a “Search all chapters and topics” field. Keep all four choices visible. Selecting Physics opens the chapter list below. On a wider screen, the directory can become a left column with the selected list on the right. Use the same URLs and back behavior at both widths.

```text
[‹ Study]                         [Search]
Physics
[ Class 11 • selected ]    [ Class 12 ]

Chapters
01   Units and Measurements             ›
02   Motion in a Straight Line          ›
03   Motion in a Plane                  ›
```

Use a full-width link for each chapter. Put the title first in the accessible name. Allow long names to wrap, including “Semiconductor Electronics: Materials, Devices and Simple Circuits.” Within the selected subject and class, show chapter number and at most one useful status such as “Reading.” Show resource availability inside the chapter. A published chapter awaiting material still has a usable overview and a link back to its siblings.

## Search

The Home field, Study field and existing header search use the same result index. Prioritize an exact chapter title, then title prefixes, then matching lesson or topic labels. Match case-insensitively and treat punctuation and repeated spaces consistently. Show the type and parent path. For identical titles, retain every distinct result.

| Query | Example result | Tap destination |
| --- | --- | --- |
| thermodynamics | **Thermodynamics** · Chapter · Physics / Class 11 | Physics chapter |
| thermodynamics | **Thermodynamics** · Chapter · Chemistry / Class 11 | Chemistry chapter |
| rounding | **Significant Figures & Rounding Rules** · Lesson · Physics / Class 11 / Units and Measurements | Start of lesson |
| rounding add | **Rounding in addition and subtraction** · Topic · Units and Measurements / Significant Figures & Rounding Rules | Named passage |

A search within one subject shows its scope beside the field and offers “Search all subjects.” Keep the existing shortcut to search papers in the header, grouped under Exams. An empty result shows the query, a Clear search action, and a way to widen scope if filtered. Keep focus in the input while typing. When a result opens, dismiss the keyboard and focus the destination heading.

## Chapter and lesson reader

```text
[‹ Physics · Class 11]
Units and Measurements
[Contents]       [Revision]       [Practice]

Lessons
1  SI Base & Supplementary Quantities   ›
2  Significant Figures & Rounding Rules ›
3  High-Yield Dimensional Formulae      ›
4  Vernier Callipers & Screw Gauge      ›

Chapter progress                 [Reading ▾]
```

- **Contents** opens first. Tapping a lesson opens its notes and a compact “Topics in this lesson” disclosure. A topic link opens and focuses its passage. Offer “All lessons” and previous/next lesson controls in syllabus order. On the first and last lesson, show only valid destinations.
- **Revision** contains the existing capsule, common mistakes (current “trap lines”) and mind maps. Show available resource names with counts. Open one resource at a time. Keep the existing deck/list controls and zoomable map viewer.
- **Practice** names the chapter, shows available questions, and preserves year, difficulty and instant explanations. Recalculate the available count after filtering. If it reaches zero, offer Clear filters. Enter the test engine only after Start practice.
- Keep a single labeled progress control with the existing four mastery states. A failed save restores the previous value and gives the student an actionable message.
- Place the full chapter or lesson title in the page body, where it can wrap. Keep long tables in a labeled, locally scrollable container. Math, images and maps must fit or zoom inside their own region.

## Exams

The first screen offers **Previous-year papers** and **Chapter practice**. Explain the choice in one line each: “Take a timed paper by year” and “Practise questions from one chapter.” Keep Bookmarks and Mistakes as secondary links when available.

**Previous-year papers.** Show complete papers in descending year order. On year selection, show question count, time and marking as configured by the engine, with one explicit Start timed paper action. Group partial years separately as “Partial papers” with their actual counts. The observed 2018 entry should read “2018 · 5 available questions.” Provide access to its available questions for practice. The implementation plan defines the partial-year behavior and scoring boundary.

**Chapter practice.** Reuse the Study picker with a practice-only scope. Users can search chapter names, choose subject and class, then see chapters that have questions. Selecting a chapter opens the setup shown on the chapter Practice screen. Preserve the parent context when returning. Place the instant-explanations switch beside the Start practice action so its effect is clear.

## Profile and Admin

**Profile** leads with Resume studying, then recent attempts and progress by subject. Each subject opens the matching study list. Keep the full history and chapter completion views available on demand. For a new account, show a single action to choose a subject or take a paper. Place target year, demo-role controls and data reset under Account settings. Preserve the distinction between local demo data and a signed-in account.

**Admin** opens on a searchable chapter picker with subject, class and publication filters. Keep Add chapter as a separate action. Selecting a chapter opens a workspace for details, lesson/topic ordering, notes, maps and questions. Keep Bulk PYQs and Question Bank available as named tools. Preview the student outline before publishing. Keep the current role checks on every entry path and confirm an unpublish action with the chapter title.

## Visual and interaction rules

Use one reading column with 16 px side padding on phones. Start with a 24–28 px screen title, 18–20 px section headings, 16 px reading text with roughly 1.5 line spacing, and at least 14 px for navigation labels. Reserve monospaced figures for timers and scores. Give lists subtle dividers, use tinted subject tiles for the four high-level choices, and reserve the strongest fill for the primary action on a screen.

Use at least 44 × 44 CSS px for touch controls. Keep visible keyboard focus, text labels for selected states and sufficient contrast in both themes. Respect reduced motion and bottom safe areas. Leave enough scroll padding for the last row above the fixed navigation. At 200% text size, allow tiles and controls to stack; all data and actions remain reachable.
