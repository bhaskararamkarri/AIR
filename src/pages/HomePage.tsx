import { useCallback, useEffect, useMemo, useState } from 'react';
import { m } from 'motion/react';
import {
  ArrowRight,
  Bookmark,
  ChevronRight,
  Flame,
  Target,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { MobileShell } from '../components/layout/MobileShell';
import { ErrorBanner } from '../components/shared/ErrorBanner';
import { useAuth } from '../contexts/AuthContext';
import { computeStreakMetrics } from '../lib/analytics';
import {
  getLastReadChapter,
  listAvailablePyqYears,
  listChapterProgress,
  listChaptersWithCounts,
  listQuestionBookmarks,
  listTestAttempts,
  recordDailyStudyActivity,
  type LastReadChapter,
} from '../lib/api';
import {
  SUBJECT_META,
  type ChapterProgressStatus,
  type ChapterWithCounts,
  type QuestionBookmark,
  type Subject,
  type TestAttempt,
} from '../types/database';

const DESK_ENTERED_KEY = 'air_desk_entered_v1';

const SUBJECT_ROWS: { subject: Subject; scope: string }[] = [
  { subject: 'physics', scope: 'Mechanics, Electromagnetism, Optics & Modern' },
  { subject: 'chemistry', scope: 'Physical, Inorganic & Organic NCERT' },
  { subject: 'botany', scope: 'Genetics, Biotechnology, Physiology & Ecology' },
  { subject: 'zoology', scope: 'Animal Kingdom, Human Physiology & Health' },
];

export function HomePage() {
  const { user } = useAuth();
  const [chapters, setChapters] = useState<ChapterWithCounts[]>([]);
  const [years, setYears] = useState<{ year: number; count: number }[]>([]);
  const [attempts, setAttempts] = useState<TestAttempt[]>([]);
  const [progressMap, setProgressMap] = useState<Record<string, ChapterProgressStatus>>({});
  const [bookmarks, setBookmarks] = useState<QuestionBookmark[]>([]);
  const [studyDates, setStudyDates] = useState<string[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [lastRead, setLastRead] = useState<LastReadChapter | null>(() => getLastReadChapter());
  const [showOverview, setShowOverview] = useState<boolean>(() => {
    try {
      return localStorage.getItem(DESK_ENTERED_KEY) !== '1' && !getLastReadChapter();
    } catch {
      return false;
    }
  });

  const loadDashboard = useCallback(async () => {
    setLoadError(null);
    try {
      const [rows, pyqYears, userAttempts, progress, savedBookmarks, activeDates] =
        await Promise.all([
          listChaptersWithCounts(),
          listAvailablePyqYears(),
          listTestAttempts(user?.id ?? null).catch(() => []),
          listChapterProgress(user?.id ?? null).catch(() => ({})),
          listQuestionBookmarks(user?.id ?? null).catch(() => []),
          recordDailyStudyActivity(user?.id ?? null).catch(() => []),
        ]);
      setChapters(rows);
      setYears(pyqYears);
      setAttempts(userAttempts);
      setProgressMap(progress);
      setBookmarks(savedBookmarks);
      setStudyDates(activeDates);

      if (!lastRead && rows.length > 0) {
        const preferred =
          rows.find((r) => r.slug === 'biotechnology-principles-and-processes') ??
          rows.find((r) => r.has_synopsis) ??
          rows[0];
        setLastRead({
          slug: preferred.slug,
          title: preferred.title,
          subject: preferred.subject,
        });
      }
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Unable to load dashboard data');
    }
  }, [user?.id, lastRead]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const enterDesk = () => {
    try {
      localStorage.setItem(DESK_ENTERED_KEY, '1');
    } catch {
      // ignore
    }
    setShowOverview(false);
  };

  const stats = useMemo(() => {
    const readyChapters = chapters.filter(
      (c) => c.has_synopsis || c.mindmap_count > 0 || c.question_count > 0,
    ).length;
    const totalPyqs = chapters.reduce((acc, c) => acc + c.question_count, 0);
    const masteredCount = chapters.filter((c) => progressMap[c.id] === 'mastered').length;
    const revisedCount = chapters.filter(
      (c) => progressMap[c.id] === 'revised' || progressMap[c.id] === 'mastered',
    ).length;
    return {
      totalChapters: chapters.length,
      readyChapters,
      totalPyqs,
      masteredCount,
      revisedCount,
    };
  }, [chapters, progressMap]);

  const activeChapterRow = useMemo(
    () => (lastRead ? chapters.find((c) => c.slug === lastRead.slug) ?? null : null),
    [chapters, lastRead],
  );

  const latestAttempt = attempts[0] ?? null;
  const latestYear = years[0] ?? null;
  const mistakeCount = bookmarks.filter((b) => b.source === 'mistake').length;
  const streak = useMemo(() => computeStreakMetrics(studyDates), [studyDates]);
  const isLandingVisible = showOverview && !user && attempts.length === 0;

  return (
    <MobileShell
      title={isLandingVisible ? 'AIR' : 'AIR Study Desk'}
      headerRight={
        !isLandingVisible && !user && attempts.length === 0 ? (
          <button
            type="button"
            onClick={() => setShowOverview(true)}
            className="interactive-control hidden sm:inline-flex h-9 items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 font-mono text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            Overview
          </button>
        ) : undefined
      }
    >
      <div className="space-y-6">
        {loadError && <ErrorBanner message={loadError} onRetry={loadDashboard} />}

        {/* Apple-Style AIR Landing Hero (for first-time / overview sessions) */}
        {isLandingVisible ? (
          <m.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)]">
                <Target className="h-3.5 w-3.5 text-[var(--accent-primary)]" strokeWidth={1.75} />
                AIR · All India Rank
              </span>
              {stats.totalChapters > 0 && (
                <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                  {stats.readyChapters}/{stats.totalChapters} chapters · {stats.totalPyqs} PYQs
                </span>
              )}
            </div>

            <div className="max-w-2xl space-y-3">
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.15] text-[var(--text-primary)]">
                79 NCERT chapters and 7 full NEET-UG papers
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                NCERT synopses, chapter trap lines, mindmaps, and 1,265 solved PYQs from 2019 to
                2025 with +4/-1 mock scoring.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={enterDesk}
                className="interactive-control inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--cta-bg)] px-5 text-sm font-medium text-[var(--cta-fg)]"
              >
                <span>Enter Study Desk</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
              {latestYear && (
                <Link
                  to={`/test/full_pyq/${latestYear.year}`}
                  className="interactive-control inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                >
                  <span>Start NEET {latestYear.year} paper</span>
                </Link>
              )}
            </div>

            {/* Instrument Telemetry Strip */}
            <div className="grid grid-cols-2 gap-3 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-4">
              <div>
                <p className="font-mono text-lg sm:text-xl font-medium text-[var(--text-primary)] tabular-nums">
                  {stats.totalChapters || 79}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">NCERT chapters</p>
              </div>
              <div>
                <p className="font-mono text-lg sm:text-xl font-medium text-[var(--accent-primary)] tabular-nums">
                  {stats.totalPyqs || 1265}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">Solved PYQs</p>
              </div>
              <div>
                <p className="font-mono text-lg sm:text-xl font-medium text-[var(--text-primary)] tabular-nums">
                  {years.filter((y) => y.count === 180).length || 7}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">Full 180-Q papers</p>
              </div>
              <div>
                <p className="font-mono text-lg sm:text-xl font-medium text-[var(--text-primary)] tabular-nums">
                  +4 / -1
                </p>
                <p className="text-xs text-[var(--text-secondary)]">NTA marking</p>
              </div>
            </div>
          </m.section>
        ) : (
          /* Active AIR Bento Top Row */
          <section className="grid gap-4 lg:grid-cols-12">
            <div className="tactile-card rounded-2xl p-5 lg:col-span-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
                  <div className="flex items-center gap-2">
                    {activeChapterRow && (
                      <span className="font-mono text-[var(--text-muted)] tabular-nums">
                        {SUBJECT_META[activeChapterRow.subject].code} · {activeChapterRow.class_level}.
                        {String(activeChapterRow.chapter_number).padStart(2, '0')}
                      </span>
                    )}
                    <span>{lastRead ? 'Continue reading' : 'Recommended chapter'}</span>
                  </div>
                  {stats.totalChapters > 0 && (
                    <span className="font-mono text-[var(--text-muted)] tabular-nums">
                      {stats.readyChapters}/{stats.totalChapters} chapters · {stats.totalPyqs} PYQs
                    </span>
                  )}
                </div>

                <h2 className="mt-3 text-xl sm:text-2xl font-semibold tracking-tight leading-snug text-[var(--text-primary)]">
                  {lastRead?.title ?? 'Biotechnology: Principles and Processes'}
                </h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  NCERT notes, flip-card capsules, interactive mindmaps, and PYQ drill
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <Link
                  to={`/chapter/${lastRead?.slug ?? 'biotechnology-principles-and-processes'}`}
                  className="interactive-control inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--cta-bg)] px-4 text-sm font-medium text-[var(--cta-fg)]"
                >
                  <span>Open chapter</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
                <Link
                  to="/tests"
                  className="interactive-control inline-flex h-11 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 text-sm font-medium text-[var(--text-primary)]"
                >
                  Mock tests
                </Link>
                {bookmarks.length > 0 && (
                  <Link
                    to={`/test/chapter_drill/${mistakeCount > 0 ? 'mistakes' : 'bookmarks'}?instant=1`}
                    className="interactive-control inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 text-xs font-medium text-[var(--text-primary)] tabular-nums"
                  >
                    <Bookmark className="h-3.5 w-3.5 text-[var(--accent-primary)]" strokeWidth={1.5} />
                    <span>
                      {mistakeCount > 0
                        ? `Mistakes (${mistakeCount})`
                        : `Bookmarks (${bookmarks.length})`}
                    </span>
                  </Link>
                )}
              </div>
            </div>

            {/* Daily Streak & Readiness Bento */}
            <div className="surface-card rounded-2xl p-5 lg:col-span-4 flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
                  <Flame className="h-4 w-4 text-[var(--semantic-warn)]" strokeWidth={1.75} />
                  Daily streak &amp; consistency
                </span>
                <Link
                  to="/profile"
                  className="font-mono text-[11px] font-medium text-[var(--accent-primary)] hover:underline tabular-nums"
                >
                  Guide
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
                  <p className="font-mono text-xl font-medium text-[var(--text-primary)] tabular-nums">
                    {streak.currentStreak}d
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                    Current streak
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
                  <p className="font-mono text-xl font-medium text-[var(--accent-primary)] tabular-nums">
                    {streak.consistencyPct}%
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                    {streak.activeDaysInWindow}/{streak.windowDays}d active
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-1 px-0.5" aria-label="14-day attendance">
                {streak.last14Days.map((day) => (
                  <span
                    key={day.date}
                    title={`${day.date}: ${day.active ? 'Studied' : 'Missed'}`}
                    className={`h-2 flex-1 rounded-xs ${
                      day.active ? 'bg-[var(--semantic-pos)]' : 'bg-[var(--bg-elevated)]'
                    }`}
                  />
                ))}
              </div>

              <Link
                to="/profile"
                className="interactive-control flex h-9 items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--text-primary)]"
              >
                <span className="truncate tabular-nums">
                  {stats.revisedCount}/{stats.totalChapters || 79} chapters completed
                </span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" strokeWidth={1.5} />
              </Link>
            </div>
          </section>
        )}

        {/* Tactile 4-Subject Studio Bento */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                NCERT Subject Studios
              </h2>
              {stats.revisedCount > 0 && (
                <span className="font-mono text-xs text-[var(--accent-primary)] tabular-nums">
                  · {stats.masteredCount}/{stats.totalChapters} mastered
                </span>
              )}
            </div>
            <Link
              to="/subjects/all"
              className="text-xs font-medium text-[var(--accent-primary)] hover:underline"
            >
              Browse all
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {SUBJECT_ROWS.map(({ subject, scope }) => {
              const meta = SUBJECT_META[subject];
              const subChapters = chapters.filter((c) => c.subject === subject);
              const readyCount = subChapters.filter(
                (c) => c.has_synopsis || c.mindmap_count > 0 || c.question_count > 0,
              ).length;
              const pyqCount = subChapters.reduce((sum, c) => sum + c.question_count, 0);
              const masteredSub = subChapters.filter((c) => progressMap[c.id] === 'mastered').length;
              const pct =
                subChapters.length > 0 ? Math.round((readyCount / subChapters.length) * 100) : 0;

              return (
                <Link
                  key={subject}
                  to={`/subjects/${subject}`}
                  className="tactile-card rounded-2xl p-4 flex flex-col justify-between gap-3"
                  style={{
                    backgroundColor: meta.tintBg,
                    borderColor: meta.tintBorder,
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: meta.dotColor }}
                        />
                        <span className="text-base font-semibold tracking-tight text-[var(--text-primary)]">
                          {meta.label}
                        </span>
                        <span className="font-mono text-[11px] text-[var(--text-muted)]">
                          {meta.code}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">
                        {scope}
                      </p>
                    </div>
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                      strokeWidth={1.5}
                    />
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--bg-card)]/80">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: meta.dotColor,
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-secondary)] tabular-nums">
                      <span>
                        {readyCount}/{subChapters.length} ch
                        {masteredSub > 0 ? ` · ${masteredSub} mastered` : ''}
                      </span>
                      <span>{pyqCount} PYQs</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Bottom Pair: Mock Exam Ticket & Latest Score */}
        <section className="grid gap-4 sm:grid-cols-5">
          <div className="surface-card rounded-2xl p-4 sm:col-span-3 flex flex-col justify-between space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                  NTA mock papers
                </h2>
                <p className="mt-0.5 font-mono text-xs text-[var(--text-secondary)] tabular-nums">
                  180 MCQs · +4 / -1 · 180 min
                </p>
              </div>
              <Link
                to="/tests"
                className="text-xs font-medium text-[var(--accent-primary)] hover:underline"
              >
                All papers
              </Link>
            </div>

            {latestYear && (
              <Link
                to={`/test/full_pyq/${latestYear.year}`}
                className="tactile-card flex min-h-[48px] items-center justify-between gap-3 rounded-xl bg-[var(--bg-elevated)] px-3.5 py-2.5"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[var(--text-primary)]">
                    NEET {latestYear.year} paper
                  </p>
                  <p className="font-mono text-xs text-[var(--text-secondary)] tabular-nums">
                    {latestYear.count} / 180 questions
                  </p>
                </div>
                <span className="inline-flex h-8 items-center rounded-md bg-[var(--cta-bg)] px-3 text-xs font-medium text-[var(--cta-fg)]">
                  Start
                </span>
              </Link>
            )}
          </div>

          <div className="surface-card rounded-2xl p-4 sm:col-span-2 flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-[var(--text-primary)]">Latest score</h2>
              <Link
                to="/profile"
                className="text-xs font-medium text-[var(--accent-primary)] hover:underline"
              >
                History
              </Link>
            </div>

            {latestAttempt ? (
              <div className="space-y-1">
                <p className="font-mono text-2xl font-medium text-[var(--text-primary)] tabular-nums">
                  {latestAttempt.score}
                  <span className="text-sm text-[var(--text-muted)]">
                    {' '}
                    / {latestAttempt.max_score}
                  </span>
                </p>
                <p className="text-xs text-[var(--text-secondary)] tabular-nums">
                  {latestAttempt.mode === 'full_pyq'
                    ? `NEET ${latestAttempt.reference_id}`
                    : 'Chapter drill'}{' '}
                  · {latestAttempt.accuracy}% · {Math.round(latestAttempt.time_taken_sec / 60)}m
                </p>
              </div>
            ) : (
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                No completed attempts yet
              </p>
            )}
          </div>
        </section>
      </div>
    </MobileShell>
  );
}
