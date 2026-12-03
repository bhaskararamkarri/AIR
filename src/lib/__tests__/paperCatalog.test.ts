import { expect, it } from 'vitest';
import { paperYears } from '../catalogModel';
import { buildDemoCatalog } from '../demoCatalog';
import { INITIAL_DEMO_STORE } from '../demoData';

it('requires four real question sections and excludes unpublished questions', () => {
  const row = buildDemoCatalog(INITIAL_DEMO_STORE).find((ch) => ch.subject === 'physics')!;
  const malformed = {
    ...row,
    years: { 2025: 180 },
    paper_sections: { 2025: { physics: 46, chemistry: 44, botany: 45, zoology: 45 } },
  };
  expect(paperYears([malformed])[0]).toMatchObject({ count: 180, complete: false });
  const partial = {
    ...INITIAL_DEMO_STORE,
    chapters: INITIAL_DEMO_STORE.chapters.map((ch) => ({ ...ch, is_published: false })),
  };
  expect(paperYears(buildDemoCatalog(partial))).toEqual([]);
});
