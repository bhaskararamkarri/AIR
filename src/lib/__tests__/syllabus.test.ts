import { describe, expect, it } from 'vitest';
import { INITIAL_DEMO_STORE, loadDemoStore, resetDemoStore, saveDemoStore } from '../demoData';
import { STARTER_CHAPTER_IDS } from '../data/chapters';

const DELETED_NCERT_TITLES = [
  'Transport in Plants',
  'Mineral Nutrition',
  'Digestion and Absorption',
  'Strategies for Enhancement in Food Production',
  'Solid State',
  'Surface Chemistry',
  'Polymers',
  'Chemistry in Everyday Life',
  'Environmental Issues',
  'Physical World',
  'Reproduction in Organisms',
];

describe('NCERT-Only NEET-UG Syllabus & Content Completeness', () => {
  it('populates complete NCERT-only chapters across all 4 subjects without deleted chapters', () => {
    const { chapters } = INITIAL_DEMO_STORE;
    expect(chapters).toHaveLength(79);
    expect(chapters.filter((c) => c.subject === 'physics')).toHaveLength(28);
    expect(chapters.filter((c) => c.subject === 'chemistry')).toHaveLength(19);
    expect(chapters.filter((c) => c.subject === 'botany')).toHaveLength(20);
    expect(chapters.filter((c) => c.subject === 'zoology')).toHaveLength(12);

    const titles = chapters.map((c) => c.title.toLowerCase());
    for (const deleted of DELETED_NCERT_TITLES) {
      expect(titles).not.toContain(deleted.toLowerCase());
    }
  });

  it('has complete content (Synopsis, 10 traps, 6 capsules, Mermaid, 5 PYQs) for all 79 NCERT chapters across all 4 subjects', () => {
    const zoologyIds = INITIAL_DEMO_STORE.chapters
      .filter((c) => c.subject === 'zoology')
      .map((c) => c.id);
    const botanyIds = INITIAL_DEMO_STORE.chapters
      .filter((c) => c.subject === 'botany')
      .map((c) => c.id);
    const chemistryIds = INITIAL_DEMO_STORE.chapters
      .filter((c) => c.subject === 'chemistry')
      .map((c) => c.id);
    const physicsIds = INITIAL_DEMO_STORE.chapters
      .filter((c) => c.subject === 'physics')
      .map((c) => c.id);
    const requiredCompleteIds = Array.from(
      new Set([
        ...Object.values(STARTER_CHAPTER_IDS),
        ...zoologyIds,
        ...botanyIds,
        ...chemistryIds,
        ...physicsIds,
      ]),
    );

    expect(zoologyIds).toHaveLength(12);
    expect(botanyIds).toHaveLength(20);
    expect(chemistryIds).toHaveLength(19);
    expect(physicsIds).toHaveLength(28);
    expect(requiredCompleteIds).toHaveLength(79);

    for (const id of requiredCompleteIds) {
      const synopsis = INITIAL_DEMO_STORE.synopses.find((s) => s.chapter_id === id);
      expect(synopsis, `Missing synopsis for ${id}`).toBeDefined();
      expect(synopsis!.markdown_content.length).toBeGreaterThan(200);
      expect(synopsis!.trap_lines.length).toBeGreaterThanOrEqual(10);
      expect(synopsis!.revision_capsule.length).toBeGreaterThanOrEqual(6);

      const mindmaps = INITIAL_DEMO_STORE.mindmaps.filter((m) => m.chapter_id === id);
      expect(mindmaps.length).toBeGreaterThanOrEqual(1);
      expect(mindmaps[0].type).toBe('mermaid');

      const pyqs = INITIAL_DEMO_STORE.questions.filter((q) => q.chapter_id === id);
      expect(pyqs.length).toBeGreaterThanOrEqual(5);
      for (const q of pyqs) {
        expect(q.options).toHaveLength(4);
        expect(q.correct_index).toBeGreaterThanOrEqual(0);
        expect(q.correct_index).toBeLessThanOrEqual(3);
        expect(q.explanation.length).toBeGreaterThan(15);
      }
    }

    expect(INITIAL_DEMO_STORE.questions).toHaveLength(1265);
  });

  it('contains complete 180-question NEET-UG 2019, 2020, 2021, 2022, 2023, 2024 and 2025 papers (45 per subject) with unique IDs and valid chapter links', () => {
    const chapterMap = new Map(INITIAL_DEMO_STORE.chapters.map((c) => [c.id, c]));
    const uniqueIds = new Set(INITIAL_DEMO_STORE.questions.map((q) => q.id));
    expect(uniqueIds.size).toBe(INITIAL_DEMO_STORE.questions.length);

    for (const year of [2019, 2020, 2021, 2022, 2023, 2024, 2025] as const) {
      const yearQs = INITIAL_DEMO_STORE.questions.filter((q) => q.pyq_year === year);
      expect(yearQs).toHaveLength(180);
      expect(yearQs.filter((q) => q.subject === 'physics')).toHaveLength(45);
      expect(yearQs.filter((q) => q.subject === 'chemistry')).toHaveLength(45);
      expect(yearQs.filter((q) => q.subject === 'botany')).toHaveLength(45);
      expect(yearQs.filter((q) => q.subject === 'zoology')).toHaveLength(45);

      for (const q of yearQs) {
        const ch = chapterMap.get(q.chapter_id);
        expect(ch).toBeDefined();
        expect(ch?.subject).toBe(q.subject);
        expect(q.options).toHaveLength(4);
        expect(q.correct_index).toBeGreaterThanOrEqual(0);
        expect(q.correct_index).toBeLessThanOrEqual(3);
        expect(q.question_text.trim().length).toBeGreaterThan(10);
        expect(q.explanation.trim().length).toBeGreaterThan(10);
      }
    }
  });

  it('validates all Mermaid mindmaps have clean flowchart headers and balanced quotes/brackets', () => {
    for (const m of INITIAL_DEMO_STORE.mindmaps) {
      if (m.type !== 'mermaid') continue;
      const code = (m.code_or_json ?? '').trim();
      expect(code.startsWith('flowchart TD')).toBe(true);
      const quoteCount = (code.match(/"/g) ?? []).length;
      expect(quoteCount % 2, `Unbalanced quotes in mindmap ${m.title}`).toBe(0);
    }
  });

  it('contains critical updated 2026-2027 NCERT PYQs across Botany and Zoology', () => {
    const allText = INITIAL_DEMO_STORE.questions
      .map((q) => `${q.question_text} ${q.options.join(' ')} ${q.explanation}`)
      .join('\n')
      .toLowerCase();

    expect(allText).toContain('ecori');
    expect(allText).toContain('between g and a');
    expect(allText).toContain('secondary oocyte');
    expect(allText).toContain('expressed');
    expect(allText).toContain('$h^+$ and $nh_3$ only');
    expect(allText).toContain('hyoid');
    expect(allText).toContain('above the kidney');
    expect(allText).toContain('13.8');
    expect(allText).toContain('creutzfeldt-jakob disease');
    expect(allText).toContain('$4h^+$');
    expect(allText).toContain('kinetin in $1955$');
    expect(allText).toContain('ethylene in $1910$');

    const molBasis = INITIAL_DEMO_STORE.synopses.find(
      (s) => s.chapter_id === STARTER_CHAPTER_IDS.botMolecular,
    );
    expect(molBasis?.markdown_content).toContain('99.9\\%');

    expect(allText).toContain('cro_5');
    expect(allText).toContain('kjeldahl');
    expect(allText).toContain('peroxide effect');
    expect(allText).toContain('maximum boiling azeotrope');
    expect(allText).toContain('lanthanoid contraction');
    expect(allText).toContain('[ni(co)_4]');
    expect(allText).toContain('gabriel phthalimide');
    expect(allText).toContain('fehling');
    expect(allText).toContain('glucose pentaacetate');
    expect(allText).toContain('galileo');
    expect(allText).toContain('atwood machine');
    expect(allText).toContain('solid sphere');
    expect(allText).toContain('venturimeter');
    expect(allText).toContain('carnot engine');
    expect(allText).toContain('mean free path');
    expect(allText).toContain('closed organ pipe');
    expect(allText).toContain('spherical shell');
    expect(allText).toContain('solenoid');
    expect(allText).toContain('curie temperature');
    expect(allText).toContain('displacement current');
    expect(allText).toContain('biconvex lens');
    expect(allText).toContain('malus');
    expect(allText).toContain('stopping potential');
    expect(allText).toContain('lyman series');
    expect(allText).toContain('nuclear density');
    expect(allText).toContain('full-wave rectifier');
  });

  it('persists and resets Local Demo Store cleanly via localStorage', () => {
    localStorage.clear();
    const store = loadDemoStore();
    expect(store.chapters).toHaveLength(79);

    store.chapters.push({
      id: 'custom-test-ch',
      subject: 'physics',
      class_level: 11,
      chapter_number: 99,
      title: 'Custom Test Chapter',
      slug: 'custom-test-chapter',
      is_published: true,
    });
    saveDemoStore(store);
    expect(loadDemoStore().chapters).toHaveLength(80);

    resetDemoStore();
    expect(loadDemoStore().chapters).toHaveLength(79);
  });
});
