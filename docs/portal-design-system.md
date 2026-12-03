# NEET-UG portal design system

## Implementation plan

1. Make subjects recognizable wherever students enter the library. Use the supplied electron for Physics, molecule for Chemistry, plant for Botany, and microscope for Zoology. Reserve the cell illustration for the cell biology and microbiology chapters.
2. Use local Quicksand for interface labels and headings. Keep a system reading face for science passages, KaTeX for notation, and tabular digits for exam controls. Limit lesson text to 65 characters per line on wide screens.
3. Apply Clinical Calm, Midnight Slate, and Warm Parchment through shared semantic colors. Keep the chosen theme across navigation and reloads. Use the same foreground, surface, and subject tokens in the library, reader, and exam.
4. Support retrieval practice within a lesson. Active recall masks individual bold terms. Each term can be revealed using touch, Enter, or Space. Links, equations, and headings retain their reading behavior.
5. Give each of the five question states a distinct glyph, label, count, and color. Use the same glyph in the question grid and its legend. Keep navigation targets at least 44 pixels high.

## Component conventions

- Use two subject columns on phones and four from 48rem. The subject name is the accessible label. Counts are supplemental and the SVG is decorative.
- Add new subject artwork through the shared subject icon component and subject tokens. Keep attribution with the assets.
- Use the student's chosen reading theme everywhere. Put new surface and foreground colors in the theme tokens.
- Keep formulas and large tables horizontally scrollable inside the reader. Respect reduced motion for navigation, controls, and subject card interactions.

## Verification

Check all four subjects at phone and desktop widths. Follow a chapter into a lesson, use recall by keyboard, reload each selected theme, and navigate the question grid in a chapter drill. Review light and dark foregrounds against their actual surface colors.
