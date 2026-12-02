import { useCallback, useEffect, useMemo, useState } from 'react';
import { m } from 'motion/react';
import { BookText, CheckCircle2, HelpCircle, Network } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { MobileShell } from '../components/layout/MobileShell';
import { MindmapViewer } from '../components/portal/MindmapViewer';
import { SynopsisViewer } from '../components/portal/SynopsisViewer';
import { ErrorBanner } from '../components/shared/ErrorBanner';
import { useAuth } from '../contexts/AuthContext';
import {
  getChapterWorkspaceData,
  listChapterProgress,
  listTestAttempts,
  recordDailyStudyActivity,
  setChapterProgress,
  setLastReadChapter,
} from '../lib/api';
import {
  SUBJECT_META,
  type Chapter,
  type ChapterProgressStatus,
  type Difficulty,
  type Mindmap,
  type Question,
  type Synopsis,
} from '../types/database';

type WorkspaceTab = 'synopsis' | 'mindmaps' | 'pyqs';

const MASTERY_STEPS: { status: ChapterProgressStatus; label: string }[] = [
  { status: 'unread', label: 'To Read' },
  { status: 'reading', label: 'Reading' },
  { status: 'revised', label: 'Revised' },
  { status: 'mastered', label: 'Mastered' },
];

export function ChapterWorkspacePage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [tab, setTab] = useState<WorkspaceTab>('synopsis');
  const [instantMode, setInstantMode] = useState(true);
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | Difficulty>('all');
  const [yearFilter, setYearFilter] = useState<number | 'all'>('all');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [synopsis, setSynopsis] = useState<Synopsis | null>(null);
  const [mindmaps, setMindmaps] = useState<Mindmap[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [mastery, setMastery] = useState<ChapterProgressStatus>('unread');
  const [chapterDrillCount, setChapterDrillCount] = useState(0);

  const loadWorkspace = useCallback(async () => {
    if (!slug) return;
    setLoading(true);
    setLoadError(null);
    try {
      const [res, progress, attempts] = await Promise.all([
        getChapterWorkspaceData(slug),
        listChapterProgress(user?.id ?? null).catch(() => ({} as Record<string, ChapterProgressStatus>)),
        listTestAttempts(user?.id ?? null, 100).catch(() => []),
      ]);
      setChapter(res.chapter);
      setSynopsis(res.synopsis);
      setMindmaps(res.mindmaps);
      setQuestions(res.questions);
      if (res.chapter) {
        setMastery(progress[res.chapter.id] ?? 'unread');
        const drills = attempts.filter(
          (a) => a.mode === 'chapter_drill' && a.reference_id === res.chapter!.id,
        ).length;
        setChapterDrillCount(drills);
        setLastReadChapter({
          slug: res.chapter.slug,
          title: res.chapter.title,
          subject: res.chapter.subject,
        });
        recordDailyStudyActivity(user?.id ?? null, 0).catch(() => {});
      }
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Unable to load chapter');
    } finally {
      setLoading(false);
    }
  }, [slug, user?.id]);

  useEffect(() => {
    loadWorkspace();
  }, [loadWorkspace]);

  const handleMasteryChange = async (nextStatus: ChapterProgressStatus) => {
    if (!chapter) return;
    const prev = mastery;
    setMastery(nextStatus);
    try {
      await setChapterProgress(user?.id ?? null, chapter.id, nextStatus);
    } catch {
      setMastery(prev);
    }
  };

  const difficultyCounts = useMemo(() => {
    const counts = { easy: 0, medium: 0, hard: 0 };
    for (const q of questions) {
      counts[q.difficulty] += 1;
    }
    return counts;
  }, [questions]);

  const availableYears = useMemo(() => {
    const set = new Set<number>();
    for (const q of questions) {
      if (q.pyq_year) set.add(q.pyq_year);
    }
    return Array.from(set).sort((a, b) => b - a);
  }, [questions]);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) return false;
      if (yearFilter !== 'all' && q.pyq_year !== yearFilter) return false;
      return true;
    });
  }, [questions, difficultyFilter, yearFilter]);

  if (loading) {
    return (
      <MobileShell title="Chapter" showBack>
        <div className="surface-card rounded-xl p-6 text-center text-sm text-[var(--text-secondary)]">
          Loading chapter
        </div>
      </MobileShell>
    );
  }

  if (loadError) {
    return (
      <MobileShell title="Chapter" showBack>
        <ErrorBanner message={loadError} onRetry={loadWorkspace} />
      </MobileShell>
    );
  }

  if (!chapter) {
    return (
      <MobileShell title="Chapter not found" showBack>
        <div className="surface-card rounded-xl p-6 text-center space-y-1">
          <p className="text-sm font-medium text-[var(--text-primary)]">Chapter not found</p>
          <p className="text-xs text-[var(--text-secondary)]">
            This chapter is not published yet
          </p>
        </div>
      </MobileShell>
    );
  }

  const meta = SUBJECT_META[chapter.subject];
  const chapterCode = `${meta.code} ${chapter.class_level}.${String(chapter.chapter_number).padStart(2, '0')}`;

  const buildDrillUrl = () => {
    const params = new URLSearchParams();
    if (instantMode) params.set('instant', '1');
    if (difficultyFilter !== 'all') params.set('difficulty', difficultyFilter);
    if (yearFilter !== 'all') params.set('year', String(yearFilter));
    const qs = params.toString();
    return `/test/chapter_drill/${chapter.id}${qs ? `?${qs}` : ''}`;
  };

  return (
    <MobileShell title={chapter.title} showBack>
      <div className="space-y-4">
        {/* Chapter Metadata & Mastery Selector Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: meta.dotColor }}
            />
            <span className="font-medium text-[var(--text-primary)]">{meta.label}</span>
            <span className="text-[var(--text-muted)]">·</span>
            <span className="font-mono tabular-nums text-[var(--text-muted)]">{chapterCode}</span>
            <span className="text-[var(--text-muted)]">·</span>
            <span>
              Class {chapter.class_level}, Chapter {chapter.chapter_number}
            </span>
            {chapterDrillCount > 0 && (
              <>
                <span className="text-[var(--text-muted)]">·</span>
                <span className="font-mono font-medium text-[var(--accent-primary)] tabular-nums">
                  {chapterDrillCount} {chapterDrillCount === 1 ? 'attempt' : 'attempts'}
                </span>
              </>
            )}
          </div>

          <div
            role="group"
            aria-label="Chapter revision status"
            className="flex flex-wrap items-center gap-1"
          >
            {MASTERY_STEPS.map((step) => {
              const active = mastery === step.status;
              return (
                <button
                  key={step.status}
                  type="button"
                  onClick={() => handleMasteryChange(step.status)}
                  aria-pressed={active}
                  className={`interactive-control inline-flex min-h-[30px] items-center gap-1 rounded-md border px-2 text-xs font-medium ${
                    active
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
                  }`}
                >
                  {step.status === 'mastered' && active && (
                    <CheckCircle2 className="h-3 w-3" strokeWidth={1.75} />
                  )}
                  <span>{step.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sticky 3-Tab Switcher */}
        <div className="sticky top-[56px] z-20 -mx-4 bg-[var(--bg-canvas)]/95 px-4 py-2 border-b border-[var(--border-subtle)]">
          <div
            role="tablist"
            aria-label="Chapter workspace sections"
            className="surface-card grid grid-cols-3 gap-1 rounded-xl p-1"
          >
            {(
              [
                { id: 'synopsis', label: 'Synopsis', icon: BookText },
                { id: 'mindmaps', label: `Mindmaps (${mindmaps.length})`, icon: Network },
                { id: 'pyqs', label: `PYQs (${questions.length})`, icon: HelpCircle },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className={`interactive-control relative flex min-h-[40px] items-center justify-center gap-2 rounded-lg text-xs font-medium tabular-nums ${
                    active
                      ? 'text-[var(--cta-fg)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="chapter-workspace-tab"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-lg bg-[var(--cta-bg)]"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4 shrink-0" strokeWidth={1.5} />
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Contents */}
        {tab === 'synopsis' && <SynopsisViewer synopsis={synopsis} />}

        {tab === 'mindmaps' && <MindmapViewer mindmaps={mindmaps} />}

        {tab === 'pyqs' && (
          <div className="surface-card rounded-xl p-4 space-y-4">
            <div className="space-y-1">
              <h2 className="text-base font-medium text-[var(--text-primary)]">
                Chapter PYQ Practice Drill
              </h2>
              <p className="text-xs text-[var(--text-secondary)] tabular-nums">
                {questions.length} authentic NEET questions · 1 min per question · +4 / -1 marking
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-center">
                <p className="font-mono text-lg font-medium text-[var(--semantic-pos)] tabular-nums">
                  {difficultyCounts.easy}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">Easy</p>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-center">
                <p className="font-mono text-lg font-medium text-[var(--semantic-warn)] tabular-nums">
                  {difficultyCounts.medium}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">Medium</p>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-center">
                <p className="font-mono text-lg font-medium text-[var(--semantic-neg)] tabular-nums">
                  {difficultyCounts.hard}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">Hard</p>
              </div>
            </div>

            {questions.length > 0 && (
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <label className="space-y-1 text-xs font-medium">
                  <span className="text-[var(--text-secondary)]">Difficulty Filter</span>
                  <select
                    value={difficultyFilter}
                    onChange={(e) => setDifficultyFilter(e.target.value as 'all' | Difficulty)}
                    className="h-10 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--text-primary)]"
                  >
                    <option value="all">All Difficulties ({questions.length})</option>
                    <option value="easy">Easy ({difficultyCounts.easy})</option>
                    <option value="medium">Medium ({difficultyCounts.medium})</option>
                    <option value="hard">Hard ({difficultyCounts.hard})</option>
                  </select>
                </label>

                <label className="space-y-1 text-xs font-medium">
                  <span className="text-[var(--text-secondary)]">Year Filter</span>
                  <select
                    value={yearFilter}
                    onChange={(e) =>
                      setYearFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
                    }
                    className="h-10 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--text-primary)]"
                  >
                    <option value="all">All PYQ Years</option>
                    {availableYears.map((yr) => (
                      <option key={yr} value={yr}>
                        NEET {yr}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            )}

            <label className="flex min-h-[48px] cursor-pointer items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5">
              <div>
                <p className="text-xs font-medium text-[var(--text-primary)]">
                  Instant Solution Practice Mode
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Show NCERT explanation immediately after choosing an option
                </p>
              </div>
              <input
                type="checkbox"
                checked={instantMode}
                onChange={(e) => setInstantMode(e.target.checked)}
                className="h-4 w-4 accent-[var(--accent-primary)]"
              />
            </label>

            <button
              type="button"
              disabled={filteredQuestions.length === 0}
              onClick={() => navigate(buildDrillUrl())}
              className="interactive-control flex h-11 w-full items-center justify-center rounded-lg bg-[var(--cta-bg)] px-4 text-sm font-medium text-[var(--cta-fg)] disabled:opacity-40"
            >
              {filteredQuestions.length > 0
                ? `Start Chapter PYQ Drill (${filteredQuestions.length} Qs)`
                : 'No Matching PYQs'}
            </button>
          </div>
        )}
      </div>
    </MobileShell>
  );
}
