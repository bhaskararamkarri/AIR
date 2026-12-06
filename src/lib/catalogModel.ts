import type { ChapterWithCounts, Subject } from '../types/database';
import type { LessonSummary } from './outline';
import { SUBJECT_META } from '../types/database';

export interface CatalogChapter extends ChapterWithCounts {
  has_slides?: boolean;
  lessons: LessonSummary[];
  years: Record<number, number>;
  paper_sections?: Record<number, Partial<Record<Subject, number>>>;
}
export interface SearchHit {
  kind: 'Chapter' | 'Lesson' | 'Topic';
  label: string;
  path: string;
  href: string;
}
export const subjects = Object.keys(SUBJECT_META) as Subject[];
export function lessonHref(slug: string, lesson: string, topic?: string) {
  return (
    '/chapter/' +
    slug +
    '?lesson=' +
    encodeURIComponent(lesson) +
    (topic ? '#' + encodeURIComponent(topic) : '')
  );
}
const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
export function searchCatalog(chapters: CatalogChapter[], input: string): SearchHit[] {
  const query = normalize(input);
  if (!query) return [];
  const hits: (SearchHit & { score: number })[] = [];
  const words = query.split(' ');
  for (const ch of chapters) {
    const base = SUBJECT_META[ch.subject].label + ' / Class ' + ch.class_level;
    const aliases = ch.subject === 'botany' || ch.subject === 'zoology' ? 'biology' : '';
    function add(kind: SearchHit['kind'], label: string, path: string, href: string) {
      const title = normalize(label);
      const context = normalize(path + ' ' + aliases);
      if (!words.every((word) => (title + ' ' + context).includes(word))) return;
      const score =
        title === query
          ? 0
          : title.startsWith(query)
            ? 1
            : words.every((w) => title.includes(w))
              ? 2
              : 3;
      hits.push({ kind, label, path, href, score });
    }
    add('Chapter', ch.title, base, '/chapter/' + ch.slug);
    for (const lesson of ch.lessons) {
      const path = base + ' / ' + ch.title;
      add('Lesson', lesson.label, path, lessonHref(ch.slug, lesson.id));
      for (const topic of lesson.topics)
        add(
          'Topic',
          topic.label,
          path + ' / ' + lesson.label,
          lessonHref(ch.slug, lesson.id, topic.id),
        );
    }
  }
  return hits.sort(
    (a, b) => a.score - b.score || Number(b.kind === 'Chapter') - Number(a.kind === 'Chapter'),
  );
}
export const QUESTIONS_PER_SUBJECT = 45;
export function paperYears(chapters: CatalogChapter[]) {
  const years = new Map<number, Record<string, number>>();
  for (const ch of chapters) {
    for (const [raw, count] of Object.entries(ch.years)) {
      const year = Number(raw);
      const counts = years.get(year) ?? {};
      const sections = ch.paper_sections?.[year] ?? { [ch.subject]: count };
      for (const [subject, total] of Object.entries(sections))
        counts[subject] = (counts[subject] ?? 0) + total!;
      years.set(year, counts);
    }
  }
  return [...years]
    .sort(([a], [b]) => b - a)
    .map(([year, counts]) => ({
      year,
      count: Object.values(counts).reduce((n, v) => n + v, 0),
      complete: subjects.every((s) => (counts[s] ?? 0) >= QUESTIONS_PER_SUBJECT),
    }));
}
