import type { Chapter, Mindmap, Question, Synopsis, TestAttempt } from '../types/database';
import { NCERT_CHAPTERS, STARTER_CHAPTER_IDS } from './data/chapters';
import { BOTANY_MINDMAPS, BOTANY_QUESTIONS, BOTANY_SYNOPSES } from './data/botany';
import { CHEMISTRY_MINDMAPS, CHEMISTRY_QUESTIONS, CHEMISTRY_SYNOPSES } from './data/chemistry';
import { PHYSICS_MINDMAPS, PHYSICS_QUESTIONS, PHYSICS_SYNOPSES } from './data/physics';
import { ZOOLOGY_MINDMAPS, ZOOLOGY_QUESTIONS, ZOOLOGY_SYNOPSES } from './data/zoology';

export interface DemoStore {
  chapters: Chapter[];
  synopses: Synopsis[];
  mindmaps: Mindmap[];
  questions: Question[];
  testAttempts: TestAttempt[];
}

const DEMO_STORAGE_KEY = 'neet_portal_demo_store_v10';

export const SEED_CHAPTER_ID = STARTER_CHAPTER_IDS.botBiotech;

export const INITIAL_DEMO_STORE: DemoStore = {
  chapters: NCERT_CHAPTERS,
  synopses: [
    ...PHYSICS_SYNOPSES,
    ...CHEMISTRY_SYNOPSES,
    ...BOTANY_SYNOPSES,
    ...ZOOLOGY_SYNOPSES,
  ],
  mindmaps: [
    ...PHYSICS_MINDMAPS,
    ...CHEMISTRY_MINDMAPS,
    ...BOTANY_MINDMAPS,
    ...ZOOLOGY_MINDMAPS,
  ],
  questions: [
    ...PHYSICS_QUESTIONS,
    ...CHEMISTRY_QUESTIONS,
    ...BOTANY_QUESTIONS,
    ...ZOOLOGY_QUESTIONS,
  ],
  testAttempts: [],
};

export function loadDemoStore(): DemoStore {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    if (!raw) return structuredClone(INITIAL_DEMO_STORE);
    const parsed = JSON.parse(raw) as Partial<DemoStore>;
    return {
      chapters: Array.isArray(parsed.chapters) ? parsed.chapters : INITIAL_DEMO_STORE.chapters,
      synopses: Array.isArray(parsed.synopses) ? parsed.synopses : INITIAL_DEMO_STORE.synopses,
      mindmaps: Array.isArray(parsed.mindmaps) ? parsed.mindmaps : INITIAL_DEMO_STORE.mindmaps,
      questions: Array.isArray(parsed.questions) ? parsed.questions : INITIAL_DEMO_STORE.questions,
      testAttempts: Array.isArray(parsed.testAttempts) ? parsed.testAttempts : [],
    };
  } catch {
    return structuredClone(INITIAL_DEMO_STORE);
  }
}

export function saveDemoStore(store: DemoStore): void {
  try {
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors in restricted browsers
  }
}

export function resetDemoStore(): DemoStore {
  const fresh = structuredClone(INITIAL_DEMO_STORE);
  saveDemoStore(fresh);
  return fresh;
}
