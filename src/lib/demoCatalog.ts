import type { DemoStore } from './demoData';
import type { CatalogChapter } from './catalogModel';
import { readLessons, summarize } from './outline';

export function buildDemoCatalog(store: DemoStore): CatalogChapter[] {
  return store.chapters
    .filter((ch) => ch.is_published)
    .map((ch) => {
      const synopsis = store.synopses.find((s) => s.chapter_id === ch.id);
      const questions = store.questions.filter((q) => q.chapter_id === ch.id);
      const years: Record<number, number> = {};
      const paper_sections: NonNullable<CatalogChapter['paper_sections']> = {};
      for (const q of questions) {
        if (!q.pyq_year) continue;
        years[q.pyq_year] = (years[q.pyq_year] ?? 0) + 1;
        const counts = (paper_sections[q.pyq_year] ??= {});
        counts[q.subject] = (counts[q.subject] ?? 0) + 1;
      }
      return {
        ...ch,
        years,
        paper_sections,
        has_synopsis: !!synopsis,
        question_count: questions.length,
        mindmap_count: store.mindmaps.filter((m) => m.chapter_id === ch.id).length,
        lessons: summarize(readLessons(synopsis?.markdown_content ?? '', ch.slug)),
      };
    });
}
