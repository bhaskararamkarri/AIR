# AIR mobile redesign · Navigation and content

Implement this brief with [the mobile screen specifications](02-mobile-screens.md) and [the delivery and test plan](03-implementation-and-acceptance.md). The first release succeeds when a new student can open a named chapter, find a concept within it, and tell chapter practice apart from a full exam.

## What students see today

The seven supplied captures are from 3 December 2026. The live checks used a fresh mobile Chrome context at **390 × 844 CSS pixels**, in the site's local study mode. Heights below are observed document heights, including content outside the viewport. They are baseline measurements, not release targets.

| Supplied capture | Observation | Design decision |
| --- | --- | --- |
| Home · 10:05:58 | The hero offers “Enter Study Desk” and an exam before the subject choices. In mobile Chrome the first subject card began at about y=666. | Give search and four subject choices the first screen. |
| All subjects · 10:06:14 | The first four entries are chapter 1 of Physics, Chemistry, Botany and Zoology. The live list is 9,111 px tall. | Use subject first, then class, then ordered chapters. Search across subjects when the student types. |
| Year papers · 10:06:55 | Full papers and a 2018 entry with five available questions share the same list and time label. | Separate complete timed papers and partial year collections. |
| Chapter drills · 10:07:05 | Switching tabs replaces papers with another interleaved chapter list. It is 7,409 px tall on the phone. | Reuse the study chapter picker, scoped to chapters with practice questions. |
| Profile · 10:07:24 | Role controls, statistics, coaching, chapter attempts and history compete for space. | Lead with the student's next action and recent results. Move account controls into Settings. |
| Admin · 10:07:46 | The add form precedes the catalogue. Edit and Unpublish repeat down the list. | Pick a chapter to manage first. Open creation and publishing workflows deliberately. |
| Units and Measurements · 10:08:51 | Four progress choices, a revision deck and ten trap lines come before numbered study sections. | Lead with chapter contents. Give revision, maps and questions their own entry points. |

**Shared links are a separate release blocker.** From Home, tapping Subjects and then Units and Measurements rendered the content. Entering the same URLs directly returned Vercel 404s. Direct requests to Tests, Profile and Admin also returned 404s. A student receiving a chapter link should land on that chapter even in a fresh browser.

## Where content belongs

| Level | Rule | Example |
| --- | --- | --- |
| Subject | Keep the four existing syllabus keys. Both biology branches appear by their full names. Include “Biology” as a search alias for both. | Physics, Chemistry, Botany, Zoology |
| Class | Within each subject, show Class 11 and Class 12 with their published chapter counts. Chapter numbers restart within the class. | Physics → Class 11 |
| Chapter | One published chapter has one stable ID and existing public slug. Sort numerically within its class. | Units and Measurements |
| Lesson | An ordered, named section of the chapter notes that a student can read independently. | Significant Figures & Rounding Rules |
| Topic | A specific concept with a real destination inside a lesson. Add topic links only when the source contains the material. | Rounding in addition and subtraction |
| Chapter resources | Revision cards, common mistakes, mind maps and previous-year questions belong to their chapter. | Practice Units and Measurements |
| Exams | A separate destination organized by activity. Full papers are indexed by year. Chapter practice reuses subject, class and chapter. | Exams → Previous-year papers → 2025 |

**Worked example for the coding agent.** In the existing Units and Measurements notes, the four numbered sections are SI Base & Supplementary Quantities, Significant Figures & Rounding Rules, High-Yield Dimensional Formulae, and Vernier Callipers & Screw Gauge. Use these as the four lesson entries. In lesson two, the existing bullets support topics on counting significant digits, rounding in addition/subtraction and rounding in multiplication/division. These are proposed navigation labels for existing text. Keep the formulae, emphasis, examples and table intact. Apply the same extraction rules to other chapters and give irregular notes the fallback in document 03.

## Shortest useful journeys

- **Browse.** From Home, tap Physics, then Units and Measurements under the already visible Class 11 heading. Class 12 is one switch away. A student entering through the bottom Study tab sees the same subject choices.
- **Find a known title.** Type “thermodynamics” from Home. Show both chapter results with Physics or Chemistry and Class 11 visible before selection. Open the selected chapter in one tap.
- **Find a topic.** Type “rounding” from Home. Select a lesson or topic result labeled with its parent chapter and subject. Open the matching passage. Back restores the query and results.
- **Take an exam.** Exams → Previous-year papers → year details → Start timed paper. Opening details must never start the timer.
- **Practise a chapter.** Exams → Chapter practice → subject → chapter → Start practice. From an open chapter, Practice jumps straight to the same setup with that chapter selected.

## Shared navigation contract

Use **Home · Study · Exams · Profile** for the four primary destinations. Keep these text labels visible on mobile. A chapter, lesson or topic belongs to Study. Year details and practice setup belong to Exams. Keep timed sessions inside the existing focused exam shell. Staff tools are reached from an authorized Profile.

Reuse the existing paths. Make the following additive state shareable and validate it on entry.

| Destination | URL contract |
| --- | --- |
| Study directory and global search | `/subjects/all` and `/subjects/all?q=rounding`. Honor the existing `focus=1` entry. |
| Subject and class | `/subjects/physics?class=11`. With no class parameter, show Class 11 when available, otherwise the first populated class. |
| Chapter contents | `/chapter/units-and-measurements` |
| Lesson and topic | `/chapter/units-and-measurements?lesson=significant-figures#rounding-add-sub`. Store stable section IDs independently of the displayed title. |
| Exam directory and details | `/tests`, `/tests?kind=papers&year=2025`, `/tests?kind=practice&subject=physics&class=11`. A selected practice chapter adds its existing ID to the setup URL. |
| Active sessions | Keep existing `/test/full_pyq/:year` and `/test/chapter_drill/:id`, including bookmark, mistake and filter variants. |

Use history entries when opening a destination. Replace the current entry while typing. Restore results, class and scroll position on Back. A copied link can open without any prior navigation. If a topic disappears after an edit, open the parent lesson or chapter contents and explain that the section has moved.
