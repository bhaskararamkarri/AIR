import { isSupabaseConfigured, supabase } from './supabase';
import { lessonHref, QUESTIONS_PER_SUBJECT } from './catalogModel';
import { toLocalDateKey } from './analytics';
import type { ValidatedQuestionItem } from './pyqValidator';
import type {
  BookmarkSource,
  Chapter,
  ChapterProgressStatus,
  ChapterWithCounts,
  ClassLevel,
  Difficulty,
  Mindmap,
  MindmapType,
  Question,
  QuestionBookmark,
  QuestionReport,
  QuestionReportReason,
  QuestionReportStatus,
  Subject,
  Synopsis,
  TestAttempt,
  TestMode,
  TestResponseMap,
} from '../types/database';

const GUEST_ATTEMPTS_KEY = 'neet_portal_guest_attempts_v1';
const LAST_CHAPTER_KEY = 'neet_portal_last_chapter_v1';
const GUEST_PROGRESS_KEY = 'neet_portal_chapter_progress_v1';
const GUEST_BOOKMARKS_KEY = 'neet_portal_question_bookmarks_v1';
const GUEST_REPORTS_KEY = 'neet_portal_question_reports_v1';
const GUEST_STUDY_DATES_KEY = 'air_study_dates_v1';

let demoModulePromise: Promise<typeof import('./demoData')> | null = null;
function getDemoModule() {
  if (!demoModulePromise) {
    demoModulePromise = import('./demoData');
  }
  return demoModulePromise;
}

export interface LastReadChapter {
  slug: string;
  slide?: number;
  lesson?: string;
  topic?: string;
  title: string;
  subject: Subject;
}

export function lastReadHref(chapter: LastReadChapter): string {
  if (chapter.slide) return '/chapter/' + chapter.slug + '?view=slides';
  if (chapter.lesson) return lessonHref(chapter.slug, chapter.lesson, chapter.topic);
  return '/chapter/' + chapter.slug;
}

export interface SavedTestAttempt extends TestAttempt {
  syncedToCloud: boolean;
  syncError?: string;
}

export interface TestLoadOptions {
  difficulty?: Difficulty | null;
  year?: number | null;
  userId?: string | null;
}

export function getLastReadChapter(userId?: string): LastReadChapter | null {
  try {
    const raw = localStorage.getItem(userId ? LAST_CHAPTER_KEY + userId : LAST_CHAPTER_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as LastReadChapter;
  } catch {
    return null;
  }
}

export function setLastReadChapter(chapter: LastReadChapter, userId?: string): void {
  try {
    localStorage.setItem(
      userId ? LAST_CHAPTER_KEY + userId : LAST_CHAPTER_KEY,
      JSON.stringify(chapter),
    );
  } catch {
    // ignore storage errors
  }
}

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export async function resetLocalDemoData(): Promise<void> {
  const { resetDemoStore } = await getDemoModule();
  resetDemoStore();
  try {
    localStorage.removeItem(GUEST_ATTEMPTS_KEY);
    localStorage.removeItem(LAST_CHAPTER_KEY);
    localStorage.removeItem(GUEST_PROGRESS_KEY);
    localStorage.removeItem(GUEST_BOOKMARKS_KEY);
    localStorage.removeItem(GUEST_REPORTS_KEY);
    localStorage.removeItem(GUEST_STUDY_DATES_KEY);
  } catch {
    // ignore
  }
}

export async function listChaptersWithCounts(options?: {
  subject?: Subject;
  includeUnpublished?: boolean;
}): Promise<ChapterWithCounts[]> {
  if (!isSupabaseConfigured || !supabase) {
    const { loadDemoStore } = await getDemoModule();
    const store = loadDemoStore();
    const synSet = new Set(store.synopses.map((s) => s.chapter_id));
    const mindCounts = new Map<string, number>();
    for (const m of store.mindmaps) {
      mindCounts.set(m.chapter_id, (mindCounts.get(m.chapter_id) ?? 0) + 1);
    }
    const qCounts = new Map<string, number>();
    for (const q of store.questions) {
      qCounts.set(q.chapter_id, (qCounts.get(q.chapter_id) ?? 0) + 1);
    }

    return store.chapters
      .filter((ch) => (options?.includeUnpublished ? true : ch.is_published))
      .filter((ch) => (options?.subject ? ch.subject === options.subject : true))
      .sort((a, b) => a.class_level - b.class_level || a.chapter_number - b.chapter_number)
      .map((ch) => ({
        ...ch,
        has_synopsis: synSet.has(ch.id),
        mindmap_count: mindCounts.get(ch.id) ?? 0,
        question_count: qCounts.get(ch.id) ?? 0,
      }));
  }

  const { data, error } = await supabase.rpc('get_chapters_with_counts', {
    p_subject: options?.subject ?? null,
    p_include_unpublished: options?.includeUnpublished ?? false,
  });
  if (error) throw error;

  return ((data ?? []) as ChapterWithCounts[]).sort(
    (a, b) => a.class_level - b.class_level || a.chapter_number - b.chapter_number,
  );
}

export async function getChapterWorkspaceData(slug: string): Promise<{
  chapter: Chapter | null;
  synopsis: Synopsis | null;
  mindmaps: Mindmap[];
  questions: Question[];
}> {
  if (!isSupabaseConfigured || !supabase) {
    const { loadDemoStore } = await getDemoModule();
    const store = loadDemoStore();
    const chapter = store.chapters.find((c) => c.slug === slug && c.is_published) ?? null;
    if (!chapter) return { chapter: null, synopsis: null, mindmaps: [], questions: [] };
    return {
      chapter,
      synopsis: store.synopses.find((s) => s.chapter_id === chapter.id) ?? null,
      mindmaps: store.mindmaps.filter((m) => m.chapter_id === chapter.id),
      questions: store.questions
        .filter((q) => q.chapter_id === chapter.id)
        .sort((a, b) => (b.pyq_year ?? 0) - (a.pyq_year ?? 0) || a.id.localeCompare(b.id)),
    };
  }

  const { data: chapter, error } = await supabase
    .from('chapters')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .maybeSingle();

  if (error) throw error;
  if (!chapter) return { chapter: null, synopsis: null, mindmaps: [], questions: [] };

  const [synRes, mindRes, qRes] = await Promise.all([
    supabase.from('synopses').select('*').eq('chapter_id', chapter.id).maybeSingle(),
    supabase
      .from('mindmaps')
      .select('*')
      .eq('chapter_id', chapter.id)
      .order('created_at', { ascending: true }),
    supabase
      .from('questions')
      .select('*')
      .eq('chapter_id', chapter.id)
      .order('pyq_year', { ascending: false, nullsFirst: false })
      .order('id', { ascending: true }),
  ]);

  if (synRes.error) throw synRes.error;
  if (mindRes.error) throw mindRes.error;
  if (qRes.error) throw qRes.error;

  return {
    chapter: chapter as Chapter,
    synopsis: (synRes.data as Synopsis | null) ?? null,
    mindmaps: (mindRes.data as Mindmap[]) ?? [],
    questions: (qRes.data as Question[]) ?? [],
  };
}

export async function getSynopsisForChapter(chapterId: string): Promise<Synopsis | null> {
  if (!isSupabaseConfigured || !supabase) {
    const { loadDemoStore } = await getDemoModule();
    const store = loadDemoStore();
    return store.synopses.find((s) => s.chapter_id === chapterId) ?? null;
  }
  const { data, error } = await supabase
    .from('synopses')
    .select('*')
    .eq('chapter_id', chapterId)
    .maybeSingle();
  if (error) throw error;
  return (data as Synopsis | null) ?? null;
}

export async function listMindmapsForChapter(chapterId: string): Promise<Mindmap[]> {
  if (!isSupabaseConfigured || !supabase) {
    const { loadDemoStore } = await getDemoModule();
    const store = loadDemoStore();
    return store.mindmaps.filter((m) => m.chapter_id === chapterId);
  }
  const { data, error } = await supabase
    .from('mindmaps')
    .select('*')
    .eq('chapter_id', chapterId)
    .order('created_at', { ascending: true });
  if (error) throw error;
  return (data as Mindmap[]) ?? [];
}

export async function listAvailablePyqYears(): Promise<{ year: number; count: number }[]> {
  if (!isSupabaseConfigured || !supabase) {
    const { loadDemoStore } = await getDemoModule();
    const store = loadDemoStore();
    const publishedIds = new Set(store.chapters.filter((c) => c.is_published).map((c) => c.id));
    const map = new Map<number, number>();
    for (const q of store.questions) {
      if (q.pyq_year && publishedIds.has(q.chapter_id)) {
        map.set(q.pyq_year, (map.get(q.pyq_year) ?? 0) + 1);
      }
    }
    return Array.from(map.entries())
      .map(([year, count]) => ({ year, count }))
      .sort((a, b) => b.year - a.year);
  }

  const { data, error } = await supabase.rpc('get_pyq_year_counts');
  if (error) throw error;

  return ((data ?? []) as { year: number; count: number }[])
    .map((r) => ({ year: Number(r.year), count: Number(r.count) }))
    .sort((a, b) => b.year - a.year);
}

export async function loadTestQuestions(
  mode: TestMode,
  referenceId: string,
  options?: TestLoadOptions,
): Promise<{ title: string; questions: Question[] }> {
  if (mode === 'full_pyq') {
    const year = Number(referenceId);
    const allForYear = await fetchQuestionsByYear(year);
    // Latest NEET-UG pattern: 180 compulsory MCQs ordered PHY (45), CHEM (45), BOT (45), ZOO (45)
    const byId = (a: Question, b: Question) => a.id.localeCompare(b.id);
    const phy = allForYear
      .filter((q) => q.subject === 'physics')
      .sort(byId)
      .slice(0, QUESTIONS_PER_SUBJECT);
    const chem = allForYear
      .filter((q) => q.subject === 'chemistry')
      .sort(byId)
      .slice(0, QUESTIONS_PER_SUBJECT);
    const bot = allForYear
      .filter((q) => q.subject === 'botany')
      .sort(byId)
      .slice(0, QUESTIONS_PER_SUBJECT);
    const zoo = allForYear
      .filter((q) => q.subject === 'zoology')
      .sort(byId)
      .slice(0, QUESTIONS_PER_SUBJECT);
    return {
      title: `NEET-UG ${year} Full PYQ Paper`,
      questions: [...phy, ...chem, ...bot, ...zoo],
    };
  }

  if (referenceId === 'bookmarks' || referenceId === 'mistakes') {
    const bookmarks = await listQuestionBookmarks(options?.userId ?? null);
    const filteredIds = bookmarks
      .filter((b) => (referenceId === 'mistakes' ? b.source === 'mistake' : true))
      .map((b) => b.question_id);

    const questions = await fetchQuestionsByIds(filteredIds);
    return {
      title: referenceId === 'mistakes' ? 'Mistake Notebook Drill' : 'Bookmarked Questions Drill',
      questions,
    };
  }

  const { questions: rawQuestions, chapterTitle } = await fetchQuestionsByChapter(referenceId);
  let filtered = rawQuestions;
  if (options?.difficulty) {
    filtered = filtered.filter((q) => q.difficulty === options.difficulty);
  }
  if (options?.year) {
    filtered = filtered.filter((q) => q.pyq_year === options.year);
  }
  const suffixParts: string[] = [];
  if (options?.difficulty) suffixParts.push(options.difficulty);
  if (options?.year) suffixParts.push(String(options.year));
  const suffix = suffixParts.length > 0 ? ` (${suffixParts.join(', ')})` : '';

  return {
    title: chapterTitle ? `${chapterTitle} — PYQ Drill${suffix}` : `Chapter PYQ Drill${suffix}`,
    questions: filtered,
  };
}

async function fetchQuestionsByYear(year: number): Promise<Question[]> {
  if (!isSupabaseConfigured || !supabase) {
    const { loadDemoStore } = await getDemoModule();
    const store = loadDemoStore();
    const published = new Set(store.chapters.filter((ch) => ch.is_published).map((ch) => ch.id));
    return store.questions
      .filter((q) => q.pyq_year === year && published.has(q.chapter_id))
      .sort((a, b) => a.id.localeCompare(b.id));
  }
  const { data, error } = await supabase
    .from('questions')
    .select('*, chapters!inner(is_published)')
    .eq('chapters.is_published', true)
    .eq('pyq_year', year)
    .order('id', { ascending: true });
  if (error) throw error;
  return (data as Question[]) ?? [];
}

async function fetchQuestionsByIds(ids: string[]): Promise<Question[]> {
  if (ids.length === 0) return [];
  if (!isSupabaseConfigured || !supabase) {
    const { loadDemoStore } = await getDemoModule();
    const store = loadDemoStore();
    const published = new Set(store.chapters.filter((ch) => ch.is_published).map((ch) => ch.id));
    const map = new Map(
      store.questions.filter((q) => published.has(q.chapter_id)).map((q) => [q.id, q]),
    );
    return ids.map((id) => map.get(id)).filter((q): q is Question => Boolean(q));
  }

  const { data, error } = await supabase
    .from('questions')
    .select('*, chapters!inner(is_published)')
    .eq('chapters.is_published', true)
    .in('id', ids);
  if (error) throw error;
  const rows = (data as Question[]) ?? [];
  const map = new Map(rows.map((q) => [q.id, q]));
  return ids.map((id) => map.get(id)).filter((q): q is Question => Boolean(q));
}

async function fetchQuestionsByChapter(
  chapterIdOrSlug: string,
): Promise<{ chapterTitle: string | null; questions: Question[] }> {
  if (!isSupabaseConfigured || !supabase) {
    const { loadDemoStore } = await getDemoModule();
    const store = loadDemoStore();
    const ch = store.chapters.find(
      (c) => c.is_published && (c.id === chapterIdOrSlug || c.slug === chapterIdOrSlug),
    );
    if (!ch) return { chapterTitle: null, questions: [] };
    return {
      chapterTitle: ch.title,
      questions: store.questions
        .filter((q) => q.chapter_id === ch.id)
        .sort((a, b) => (b.pyq_year ?? 0) - (a.pyq_year ?? 0) || a.id.localeCompare(b.id)),
    };
  }

  const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
    chapterIdOrSlug,
  );
  const { data: chapter, error: chErr } = await supabase
    .from('chapters')
    .select('id, title')
    .eq(isUuid ? 'id' : 'slug', chapterIdOrSlug)
    .eq('is_published', true)
    .maybeSingle();

  if (chErr) throw chErr;
  if (!chapter) return { chapterTitle: null, questions: [] };

  const { data: questions, error: qErr } = await supabase
    .from('questions')
    .select('*')
    .eq('chapter_id', chapter.id)
    .order('pyq_year', { ascending: false, nullsFirst: false })
    .order('id', { ascending: true });
  if (qErr) throw qErr;

  return {
    chapterTitle: chapter.title as string,
    questions: (questions as Question[]) ?? [],
  };
}

export async function saveTestAttempt(params: {
  userId: string | null;
  mode: TestMode;
  referenceId: string;
  score: number;
  maxScore: number;
  accuracy: number;
  timeTakenSec: number;
  responses: TestResponseMap;
  wrongQuestionIds?: string[];
  attemptId?: string;
}): Promise<SavedTestAttempt> {
  if (params.wrongQuestionIds && params.wrongQuestionIds.length > 0) {
    await recordMistakeBookmarks(params.userId, params.wrongQuestionIds).catch(() => {
      // Non-blocking mistake capture
    });
  }

  const localAttempt: TestAttempt = {
    id: params.attemptId ?? crypto.randomUUID(),
    user_id: params.userId ?? 'guest',
    mode: params.mode,
    reference_id: params.referenceId,
    score: params.score,
    max_score: params.maxScore,
    accuracy: params.accuracy,
    time_taken_sec: params.timeTakenSec,
    responses: params.responses,
    created_at: new Date().toISOString(),
  };

  if (!isSupabaseConfigured || !supabase || !params.userId) {
    saveGuestAttempt(localAttempt);
    return { ...localAttempt, syncedToCloud: !params.userId || !isSupabaseConfigured };
  }

  const { data, error } = await supabase
    .from('test_attempts')
    .insert({
      id: localAttempt.id,
      user_id: params.userId,
      mode: params.mode,
      reference_id: params.referenceId,
      score: params.score,
      max_score: params.maxScore,
      accuracy: params.accuracy,
      time_taken_sec: params.timeTakenSec,
      responses: params.responses,
    })
    .select('*')
    .single();

  if (error?.code === '23505') {
    const existing = await supabase.from('test_attempts').select('*').eq('id', localAttempt.id)
      .eq('user_id', params.userId).single();
    if (existing.data) return { ...(existing.data as TestAttempt), syncedToCloud: true };
  }
  if (error) {
    return {
      ...localAttempt,
      syncedToCloud: false,
      syncError: error.message,
    };
  }
  return { ...(data as TestAttempt), syncedToCloud: true };
}

export async function listTestAttempts(userId: string | null, limit = 50): Promise<TestAttempt[]> {
  if (!isSupabaseConfigured || !supabase || !userId) {
    return loadGuestAttempts();
  }
  const { data, error } = await supabase
    .from('test_attempts')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data as TestAttempt[]) ?? [];
}

function loadGuestAttempts(): TestAttempt[] {
  try {
    const raw = localStorage.getItem(GUEST_ATTEMPTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as TestAttempt[]).filter(row => row.user_id === 'guest') : [];
  } catch {
    return [];
  }
}

function saveGuestAttempt(attempt: TestAttempt): void {
  try {
    const existing = loadGuestAttempts();
    localStorage.setItem(GUEST_ATTEMPTS_KEY, JSON.stringify([attempt, ...existing].slice(0, 50)));
  } catch {
    // ignore
  }
}

// ============================================================================
// STUDENT LEARNING LOOP: CHAPTER PROGRESS, BOOKMARKS & QUESTION REPORTS
// ============================================================================

function loadGuestProgress(): Record<string, ChapterProgressStatus> {
  try {
    const raw = localStorage.getItem(GUEST_PROGRESS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, ChapterProgressStatus>;
  } catch {
    return {};
  }
}

function saveGuestProgress(map: Record<string, ChapterProgressStatus>): void {
  try {
    localStorage.setItem(GUEST_PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

export async function listChapterProgress(
  userId: string | null,
): Promise<Record<string, ChapterProgressStatus>> {
  if (!isSupabaseConfigured || !supabase || !userId) {
    return loadGuestProgress();
  }
  const { data, error } = await supabase
    .from('chapter_progress')
    .select('chapter_id, status')
    .eq('user_id', userId);
  if (error) throw error;
  const map: Record<string, ChapterProgressStatus> = {};
  for (const row of data ?? []) {
    map[row.chapter_id as string] = row.status as ChapterProgressStatus;
  }
  return map;
}

export async function setChapterProgress(
  userId: string | null,
  chapterId: string,
  status: ChapterProgressStatus,
): Promise<void> {
  if (!isSupabaseConfigured || !supabase || !userId) {
    const map = loadGuestProgress();
    if (status === 'unread') {
      delete map[chapterId];
    } else {
      map[chapterId] = status;
    }
    saveGuestProgress(map);
    return;
  }

  if (status === 'unread') {
    const { error } = await supabase
      .from('chapter_progress')
      .delete()
      .eq('user_id', userId)
      .eq('chapter_id', chapterId);
    if (error) throw error;
    return;
  }

  const { error } = await supabase.from('chapter_progress').upsert(
    {
      user_id: userId,
      chapter_id: chapterId,
      status,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id,chapter_id' },
  );
  if (error) throw error;
}

function loadGuestBookmarks(): QuestionBookmark[] {
  try {
    const raw = localStorage.getItem(GUEST_BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as QuestionBookmark[]) : [];
  } catch {
    return [];
  }
}

function saveGuestBookmarks(items: QuestionBookmark[]): void {
  try {
    localStorage.setItem(GUEST_BOOKMARKS_KEY, JSON.stringify(items));
  } catch {
    // ignore
  }
}

export async function listQuestionBookmarks(userId: string | null): Promise<QuestionBookmark[]> {
  if (!isSupabaseConfigured || !supabase || !userId) {
    return loadGuestBookmarks();
  }
  const { data, error } = await supabase
    .from('question_bookmarks')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data as QuestionBookmark[]) ?? [];
}

export async function toggleQuestionBookmark(
  userId: string | null,
  questionId: string,
  source: BookmarkSource = 'manual',
): Promise<boolean> {
  if (!isSupabaseConfigured || !supabase || !userId) {
    const items = loadGuestBookmarks();
    const exists = items.some((b) => b.question_id === questionId);
    if (exists) {
      saveGuestBookmarks(items.filter((b) => b.question_id !== questionId));
      return false;
    }
    saveGuestBookmarks([
      {
        user_id: userId ?? 'guest',
        question_id: questionId,
        source,
        created_at: new Date().toISOString(),
      },
      ...items,
    ]);
    return true;
  }

  const { data: existing, error: fetchErr } = await supabase
    .from('question_bookmarks')
    .select('question_id')
    .eq('user_id', userId)
    .eq('question_id', questionId)
    .maybeSingle();
  if (fetchErr) throw fetchErr;

  if (existing) {
    const { error } = await supabase
      .from('question_bookmarks')
      .delete()
      .eq('user_id', userId)
      .eq('question_id', questionId);
    if (error) throw error;
    return false;
  }

  const { error } = await supabase.from('question_bookmarks').insert({
    user_id: userId,
    question_id: questionId,
    source,
  });
  if (error) throw error;
  return true;
}

export async function recordMistakeBookmarks(
  userId: string | null,
  questionIds: string[],
): Promise<void> {
  const uniqueIds = Array.from(new Set(questionIds)).filter(Boolean);
  if (uniqueIds.length === 0) return;

  if (!isSupabaseConfigured || !supabase || !userId) {
    const existing = loadGuestBookmarks();
    const existingSet = new Set(existing.map((b) => b.question_id));
    const now = new Date().toISOString();
    const added: QuestionBookmark[] = uniqueIds
      .filter((qid) => !existingSet.has(qid))
      .map((qid) => ({
        user_id: userId ?? 'guest',
        question_id: qid,
        source: 'mistake',
        created_at: now,
      }));
    if (added.length > 0) {
      saveGuestBookmarks([...added, ...existing]);
    }
    return;
  }

  const payload = uniqueIds.map((qid) => ({
    user_id: userId,
    question_id: qid,
    source: 'mistake' as const,
  }));
  const { error } = await supabase
    .from('question_bookmarks')
    .upsert(payload, { onConflict: 'user_id,question_id', ignoreDuplicates: true });
  if (error) throw error;
}

export async function submitQuestionReport(input: {
  userId: string | null;
  questionId: string;
  reason: QuestionReportReason;
  details: string;
}): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    try {
      const raw = localStorage.getItem(GUEST_REPORTS_KEY);
      const list: QuestionReport[] = raw ? (JSON.parse(raw) as QuestionReport[]) : [];
      list.unshift({
        id: crypto.randomUUID(),
        user_id: input.userId,
        question_id: input.questionId,
        reason: input.reason,
        details: input.details.trim(),
        status: 'open',
        created_at: new Date().toISOString(),
      });
      localStorage.setItem(GUEST_REPORTS_KEY, JSON.stringify(list.slice(0, 100)));
    } catch {
      // ignore
    }
    return;
  }

  if (!input.userId) throw new Error('Sign in to report a question.');
  const { error } = await supabase.from('question_reports').insert({
    user_id: input.userId,
    question_id: input.questionId,
    reason: input.reason,
    details: input.details.trim(),
  });
  if (error) throw error;
}

export async function listQuestionReports(): Promise<QuestionReport[]> {
  if (!isSupabaseConfigured || !supabase) {
    try {
      const raw = localStorage.getItem(GUEST_REPORTS_KEY);
      return raw ? (JSON.parse(raw) as QuestionReport[]) : [];
    } catch {
      return [];
    }
  }
  const { data, error } = await supabase
    .from('question_reports')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(100);
  if (error) throw error;
  return (data as QuestionReport[]) ?? [];
}

export async function updateQuestionReportStatus(
  reportId: string,
  status: QuestionReportStatus,
): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    try {
      const raw = localStorage.getItem(GUEST_REPORTS_KEY);
      const list: QuestionReport[] = raw ? (JSON.parse(raw) as QuestionReport[]) : [];
      const next = list.map((r) => (r.id === reportId ? { ...r, status } : r));
      localStorage.setItem(GUEST_REPORTS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    return;
  }

  const { error } = await supabase.from('question_reports').update({ status }).eq('id', reportId);
  if (error) throw error;
}

function loadGuestStudyDates(): string[] {
  try {
    const raw = localStorage.getItem(GUEST_STUDY_DATES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as string[]) : [];
  } catch {
    return [];
  }
}

export async function listStudyActivityDates(userId: string | null): Promise<string[]> {
  if (!isSupabaseConfigured || !supabase || !userId) {
    return loadGuestStudyDates();
  }
  const { data, error } = await supabase
    .from('study_activity')
    .select('activity_date')
    .eq('user_id', userId)
    .order('activity_date', { ascending: false })
    .limit(90);
  if (error) throw error;
  return (data ?? []).map((row) => String(row.activity_date).slice(0, 10));
}

export async function recordDailyStudyActivity(
  userId: string | null,
  questionsPracticed = 0,
): Promise<string[]> {
  const todayKey = toLocalDateKey();

  if (!isSupabaseConfigured || !supabase || !userId) {
    const existing = loadGuestStudyDates();
    if (!existing.includes(todayKey)) {
      const updated = [todayKey, ...existing].slice(0, 90);
      try {
        localStorage.setItem(GUEST_STUDY_DATES_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    }
    return existing;
  }

  const sessionFlag = `air_logged_day_${userId}_${todayKey}`;
  let alreadyPingedToday = false;
  try {
    alreadyPingedToday = sessionStorage.getItem(sessionFlag) === '1';
  } catch {
    // ignore
  }

  if (!alreadyPingedToday || questionsPracticed > 0) {
    const { error } = await supabase.rpc('record_daily_study_activity', {
      p_date: todayKey,
      p_questions: Math.max(0, questionsPracticed),
    });
    if (error) throw error;
    try {
      sessionStorage.setItem(sessionFlag, '1');
    } catch {
      // ignore
    }
  }

  return listStudyActivityDates(userId);
}

export async function listQuestionsMapByIds(questionIds: string[]): Promise<Map<string, Question>> {
  const uniqueIds = Array.from(new Set(questionIds)).filter(Boolean);
  const map = new Map<string, Question>();
  if (uniqueIds.length === 0) return map;

  if (!isSupabaseConfigured || !supabase) {
    const { loadDemoStore } = await getDemoModule();
    const store = loadDemoStore();
    const idSet = new Set(uniqueIds);
    for (const q of store.questions) {
      if (idSet.has(q.id)) map.set(q.id, q);
    }
    return map;
  }

  const CHUNK_SIZE = 200;
  for (let i = 0; i < uniqueIds.length; i += CHUNK_SIZE) {
    const chunk = uniqueIds.slice(i, i + CHUNK_SIZE);
    const { data, error } = await supabase.from('questions').select('*').in('id', chunk);
    if (error) throw error;
    for (const q of (data as Question[]) ?? []) {
      map.set(q.id, q);
    }
  }
  return map;
}

// ============================================================================
// ADMIN CRUD OPERATIONS
// ============================================================================

async function indexUnpublishedNotes(chapterId: string, slug?: string) {
  if (!supabase) return;
  const { data: syn, error } = await supabase
    .from('synopses')
    .select('id,markdown_content,updated_at,chapters!inner(slug)')
    .eq('chapter_id', chapterId)
    .is('outline', null)
    .maybeSingle();
  if (error) throw error;
  if (!syn) return;
  const parent = Array.isArray(syn.chapters) ? syn.chapters[0] : syn.chapters;
  const { readLessons, summarize } = await import('./outline');
  const update = await supabase
    .from('synopses')
    .update({ outline: summarize(readLessons(syn.markdown_content, slug ?? parent.slug)) })
    .eq('id', syn.id)
    .is('outline', null)
    .eq('updated_at', syn.updated_at);
  if (update.error) throw update.error;
}

export async function upsertChapter(input: {
  id?: string;
  subject: Subject;
  class_level: ClassLevel;
  chapter_number: number;
  title: string;
  slug: string;
  is_published: boolean;
}): Promise<Chapter> {
  if (!isSupabaseConfigured || !supabase) {
    const { loadDemoStore, saveDemoStore } = await getDemoModule();
    const store = loadDemoStore();
    if (input.id) {
      const idx = store.chapters.findIndex((c) => c.id === input.id);
      if (idx >= 0) {
        const updated: Chapter = { ...store.chapters[idx], ...input, id: input.id };
        store.chapters[idx] = updated;
        saveDemoStore(store);
        return updated;
      }
    }
    const created: Chapter = {
      id: crypto.randomUUID(),
      subject: input.subject,
      class_level: input.class_level,
      chapter_number: input.chapter_number,
      title: input.title,
      slug: input.slug,
      is_published: input.is_published,
    };
    store.chapters.push(created);
    saveDemoStore(store);
    return created;
  }

  if (input.id) {
    if (input.is_published) await indexUnpublishedNotes(input.id, input.slug);
    const { data, error } = await supabase
      .from('chapters')
      .update({
        subject: input.subject,
        class_level: input.class_level,
        chapter_number: input.chapter_number,
        title: input.title,
        slug: input.slug,
        is_published: input.is_published,
      })
      .eq('id', input.id)
      .select('*')
      .single();
    if (error) throw error;
    return data as Chapter;
  }

  const { data, error } = await supabase
    .from('chapters')
    .insert({
      subject: input.subject,
      class_level: input.class_level,
      chapter_number: input.chapter_number,
      title: input.title,
      slug: input.slug,
      is_published: input.is_published,
    })
    .select('*')
    .single();
  if (error) throw error;
  return data as Chapter;
}

export async function toggleChapterPublish(chapterId: string, isPublished: boolean): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    const { loadDemoStore, saveDemoStore } = await getDemoModule();
    const store = loadDemoStore();
    const ch = store.chapters.find((c) => c.id === chapterId);
    if (ch) {
      ch.is_published = isPublished;
      saveDemoStore(store);
    }
    return;
  }
  if (isPublished) await indexUnpublishedNotes(chapterId);
  const { error } = await supabase
    .from('chapters')
    .update({ is_published: isPublished })
    .eq('id', chapterId);
  if (error) throw error;
}

export async function upsertSynopsis(input: {
  chapter_id: string;
  markdown_content: string;
  trap_lines: string[];
  revision_capsule: string[];
  chapterSlug?: string;
  publishChapter?: boolean;
}): Promise<Synopsis> {
  if (!isSupabaseConfigured || !supabase) {
    const { loadDemoStore, saveDemoStore } = await getDemoModule();
    const store = loadDemoStore();
    const now = new Date().toISOString();
    const existingIdx = store.synopses.findIndex((s) => s.chapter_id === input.chapter_id);
    const record: Synopsis = {
      id: existingIdx >= 0 ? store.synopses[existingIdx].id : crypto.randomUUID(),
      chapter_id: input.chapter_id,
      markdown_content: input.markdown_content,
      trap_lines: input.trap_lines,
      revision_capsule: input.revision_capsule,
      updated_at: now,
    };
    if (existingIdx >= 0) store.synopses[existingIdx] = record;
    else store.synopses.push(record);

    if (input.publishChapter) {
      const ch = store.chapters.find((c) => c.id === input.chapter_id);
      if (ch) ch.is_published = true;
    }
    saveDemoStore(store);
    return record;
  }

  const { readLessons, summarize } = await import('./outline');
  const { data, error } = await supabase
    .from('synopses')
    .upsert(
      {
        chapter_id: input.chapter_id,
        markdown_content: input.markdown_content,
        outline: summarize(readLessons(input.markdown_content, input.chapterSlug)),
        trap_lines: input.trap_lines,
        revision_capsule: input.revision_capsule,
      },
      { onConflict: 'chapter_id' },
    )
    .select('*')
    .single();
  if (error) throw error;

  if (input.publishChapter) {
    const publish = await supabase
      .from('chapters')
      .update({ is_published: true })
      .eq('id', input.chapter_id);
    if (publish.error) throw publish.error;
  }
  return data as Synopsis;
}

export async function createMindmap(input: {
  chapter_id: string;
  title: string;
  type: MindmapType;
  code_or_json: string | null;
  file_url: string | null;
}): Promise<Mindmap> {
  if (!isSupabaseConfigured || !supabase) {
    const { loadDemoStore, saveDemoStore } = await getDemoModule();
    const store = loadDemoStore();
    const created: Mindmap = {
      id: crypto.randomUUID(),
      chapter_id: input.chapter_id,
      title: input.title,
      type: input.type,
      code_or_json: input.code_or_json,
      file_url: input.file_url,
      created_at: new Date().toISOString(),
    };
    store.mindmaps.push(created);
    saveDemoStore(store);
    return created;
  }

  const { data, error } = await supabase
    .from('mindmaps')
    .insert({
      chapter_id: input.chapter_id,
      title: input.title,
      type: input.type,
      code_or_json: input.code_or_json,
      file_url: input.file_url,
    })
    .select('*')
    .single();
  if (error) throw error;
  return data as Mindmap;
}

export async function deleteMindmap(mindmapId: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    const { loadDemoStore, saveDemoStore } = await getDemoModule();
    const store = loadDemoStore();
    store.mindmaps = store.mindmaps.filter((m) => m.id !== mindmapId);
    saveDemoStore(store);
    return;
  }
  const { error } = await supabase.from('mindmaps').delete().eq('id', mindmapId);
  if (error) throw error;
}

export async function uploadMindmapAsset(file: File, chapterId: string): Promise<string> {
  return uploadBucketAsset('mindmaps', file, chapterId);
}

export async function uploadQuestionImage(file: File, chapterId: string): Promise<string> {
  return uploadBucketAsset('question-images', file, chapterId);
}

async function uploadBucketAsset(
  bucket: 'mindmaps' | 'question-images',
  file: File,
  chapterId: string,
): Promise<string> {
  if (!isSupabaseConfigured || !supabase) {
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Failed to read local asset preview.'));
      reader.readAsDataURL(file);
    });
  }

  const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const filePath = `${chapterId}/${Date.now()}-${cleanName}`;
  const { error: uploadError } = await supabase.storage
    .from(bucket)
    .upload(filePath, file, { upsert: true });
  if (uploadError) throw uploadError;

  return 'storage://' + bucket + '/' + filePath;
}

export async function bulkInsertQuestions(
  chapterId: string,
  items: ValidatedQuestionItem[],
): Promise<number> {
  if (!isSupabaseConfigured || !supabase) {
    const { loadDemoStore, saveDemoStore } = await getDemoModule();
    const store = loadDemoStore();
    const newQuestions: Question[] = items.map((item) => ({
      id: crypto.randomUUID(),
      chapter_id: chapterId,
      subject: item.subject,
      pyq_year: item.pyq_year,
      question_text: item.question_text,
      image_url: item.image_url,
      options: item.options,
      correct_index: item.correct_index,
      explanation: item.explanation,
      difficulty: item.difficulty,
    }));
    store.questions.push(...newQuestions);
    saveDemoStore(store);
    return newQuestions.length;
  }

  const payload = items.map((item) => ({
    chapter_id: chapterId,
    subject: item.subject,
    pyq_year: item.pyq_year,
    question_text: item.question_text,
    image_url: item.image_url,
    options: item.options,
    correct_index: item.correct_index,
    explanation: item.explanation,
    difficulty: item.difficulty,
  }));

  const { error } = await supabase.from('questions').insert(payload);
  if (error) throw error;
  return payload.length;
}

export async function listQuestionsForAdmin(filters?: {
  chapterId?: string;
  year?: number | null;
  search?: string;
  limit?: number;
}): Promise<Question[]> {
  const limit = filters?.limit ?? 40;
  const searchTerm = filters?.search?.trim().toLowerCase() ?? '';

  if (!isSupabaseConfigured || !supabase) {
    const { loadDemoStore } = await getDemoModule();
    const store = loadDemoStore();
    return store.questions
      .filter((q) => (filters?.chapterId ? q.chapter_id === filters.chapterId : true))
      .filter((q) => (filters?.year ? q.pyq_year === filters.year : true))
      .filter((q) => (searchTerm ? q.question_text.toLowerCase().includes(searchTerm) : true))
      .slice(0, limit);
  }

  let query = supabase
    .from('questions')
    .select('*')
    .order('pyq_year', { ascending: false, nullsFirst: false })
    .order('id', { ascending: true })
    .limit(limit);

  if (filters?.chapterId) {
    query = query.eq('chapter_id', filters.chapterId);
  }
  if (filters?.year) {
    query = query.eq('pyq_year', filters.year);
  }
  if (searchTerm) {
    query = query.ilike('question_text', `%${searchTerm}%`);
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data as Question[]) ?? [];
}

export async function updateQuestion(question: Question): Promise<Question> {
  if (!isSupabaseConfigured || !supabase) {
    const { loadDemoStore, saveDemoStore } = await getDemoModule();
    const store = loadDemoStore();
    const idx = store.questions.findIndex((q) => q.id === question.id);
    if (idx < 0) throw new Error('Question not found');
    store.questions[idx] = question;
    saveDemoStore(store);
    return question;
  }

  const { data, error } = await supabase
    .from('questions')
    .update({
      chapter_id: question.chapter_id,
      subject: question.subject,
      pyq_year: question.pyq_year,
      question_text: question.question_text,
      image_url: question.image_url,
      options: question.options,
      correct_index: question.correct_index,
      explanation: question.explanation,
      difficulty: question.difficulty,
    })
    .eq('id', question.id)
    .select('*')
    .single();
  if (error) throw error;
  return data as Question;
}

export async function deleteQuestion(questionId: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    const { loadDemoStore, saveDemoStore } = await getDemoModule();
    const store = loadDemoStore();
    store.questions = store.questions.filter((q) => q.id !== questionId);
    saveDemoStore(store);
    return;
  }
  const { error } = await supabase.from('questions').delete().eq('id', questionId);
  if (error) throw error;
}
