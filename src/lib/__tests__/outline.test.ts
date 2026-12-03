import { describe, expect, it } from 'vitest';
import { pinOutline, readLessons } from '../outline';

describe('chapter outline', () => {
  it('preserves fenced headings and distinguishes repeated lessons', () => {
    const notes = 'Intro\n\n## Force\nA\n\n```text\n## example\n```\n\n## Force\nB';
    const lessons = readLessons(notes);
    expect(lessons.map((item) => item.id)).toEqual(['force', 'force-2']);
    expect(lessons[0].body).toContain('Intro');
    expect(lessons[0].body).toContain('## example');
    expect(lessons[1].body).toContain('B');
  });
  it('keeps legacy notes and empty resource-only chapters usable', () => {
    expect(readLessons('Plain notes')[0].body).toBe('Plain notes');
    expect(readLessons('')).toEqual([]);
  });
  it('keeps stable topic and lesson links across editorial title edits', () => {
    const original =
      '## Significant Figures & Rounding Rules\n- **Addition/Subtraction:** Round to decimal places.';
    const pinned = pinOutline(original, 'units-and-measurements');
    const edited = pinned
      .replace('## Significant Figures & Rounding Rules', '## New lesson title')
      .replace('**Addition/Subtraction:**', '**Adding measurements:**');
    const [lesson] = readLessons(edited, 'units-and-measurements');
    expect(lesson.id).toBe('significant-figures');
    expect(lesson.topics[0].id).toBe('rounding-add-sub');
    expect(pinOutline(pinned, 'units-and-measurements')).toBe(pinned);
  });
});
