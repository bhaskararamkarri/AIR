import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpenCheck,
  ChevronRight,
  Flame,
  Target,
  TrendingUp,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { AuthScreen } from '../components/auth/AuthScreen';
import { TestResultView } from '../components/cbt/TestResultView';
import { MobileShell } from '../components/layout/MobileShell';
import {
  AccuracyTrendCard,
  Attendance30Grid,
  CourseCompletionDonut,
} from '../components/portal/AnalyticsCharts';
import { SettingsPanel } from '../components/portal/SettingsPanel';
import { ErrorBanner } from '../components/shared/ErrorBanner';
import { AvatarBadge } from '../components/shared/AvatarBadge';
import { useAuth } from '../contexts/AuthContext';
import { computeStreakMetrics, computeStudentPerformance } from '../lib/analytics';
import {
  getLastReadChapter,
  lastReadHref,
  listChapterProgress,
  listChaptersWithCounts,
  listQuestionBookmarks,
  listQuestionsMapByIds,
  listStudyActivityDates,
  listTestAttempts,
  loadTestQuestions,
  submitQuestionReport,
  toggleQuestionBookmark,
} from '../lib/api';
import { isSupabaseConfigured } from '../lib/supabase';
import {
  SUBJECT_META,
  type ChapterProgressStatus,
  type ChapterWithCounts,
  type Question,
  type QuestionBookmark,
  type QuestionReportReason,
  type TestAttempt,
} from '../types/database';

const MASTERY_LABELS: Record<ChapterProgressStatus, string> = {
  unread: 'Unread',
  reading: 'Reading',
  revised: 'Revised',
  mastered: 'Mastered',
};

export function ProfilePage() {
  const { user, profile, resolvedAvatarUrl, isDemoMode } = useAuth();
  const [searchParams] = useSearchParams();
  const openSettingsTab = searchParams.get('tab') === 'settings';

  const [attempts, setAttempts] = useState<TestAttempt[]>([]);
  const [chapters, setChapters] = useState<ChapterWithCounts[]>([]);
  const [progressMap, setProgressMap] = useState<Record<string, ChapterProgressStatus>>({});
  const [bookmarks, setBookmarks] = useState<QuestionBookmark[]>([]);
  const [studyDates, setStudyDates] = useState<string[]>([]);
  const [questionsById, setQuestionsById] = useState<Map<string, Question>>(() => new Map());
  const [chapterSearch, setChapterSearch] = useState('');
  const [showAllChapters, setShowAllChapters] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [reviewAttempt, setReviewAttempt] = useState<TestAttempt | null>(null);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewQuestions, setReviewQuestions] = useState<Question[]>([]);
  const [reviewLoading, setReviewLoading] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const loadProfileData = useCallback(async () => {
    setLoadError(null);
    try {
      const [attemptList, chapterRows, progress, bookmarkRows, dates] = await Promise.all([
        listTestAttempts(user?.id ?? null, 100),
        listChaptersWithCounts().catch(() => [] as ChapterWithCounts[]),
        listChapterProgress(user?.id ?? null).catch(
          () => ({}) as Record<string, ChapterProgressStatus>,
        ),
        listQuestionBookmarks(user?.id ?? null).catch(() => [] as QuestionBookmark[]),
        listStudyActivityDates(user?.id ?? null).catch(() => [] as string[]),
      ]);
      const questionIds = Array.from(
        new Set(attemptList.flatMap((a) => Object.keys(a.responses ?? {}))),
      );
      const qMap =
        questionIds.length > 0
          ? await listQuestionsMapByIds(questionIds).catch(() => new Map<string, Question>())
          : new Map<string, Question>();

      setAttempts(attemptList);
      setChapters(chapterRows);
      setProgressMap(progress);
      setBookmarks(bookmarkRows);
      setStudyDates(dates);
      setQuestionsById(qMap);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Unable to load student analytics');
    }
  }, [user?.id]);

  useEffect(() => {
    void loadProfileData();
    const onRefresh = () => void loadProfileData();
    window.addEventListener('air:refresh', onRefresh);
    return () => window.removeEventListener('air:refresh', onRefresh);
  }, [loadProfileData]);

  const chapterTitles = useMemo(() => new Map(chapters.map((c) => [c.id, c.title])), [chapters]);
  const bookmarkedIds = useMemo(() => new Set(bookmarks.map((b) => b.question_id)), [bookmarks]);
  const streak = useMemo(() => computeStreakMetrics(studyDates), [studyDates]);

  const performance = useMemo(() => {
    const mistakeCount = bookmarks.filter((b) => b.source === 'mistake').length;
    return computeStudentPerformance({
      chapters,
      attempts,
      progressMap,
      questionsById,
      bookmarkCount: bookmarks.length,
      mistakeCount,
    });
  }, [chapters, attempts, progressMap, questionsById, bookmarks]);

  const filteredChapters = useMemo(() => {
    const q = chapterSearch.trim().toLowerCase();
    const base = performance.chapterAttemptSummaries.filter((ch) => {
      if (q)
        return (
          ch.title.toLowerCase().includes(q) ||
          SUBJECT_META[ch.subject].label.toLowerCase().includes(q)
        );
      if (showAllChapters) return true;
      return ch.drillAttempts > 0 || ch.questionsAttempted > 0 || ch.masteryStatus !== 'unread';
    });
    if (base.length === 0 && !q && !showAllChapters) {
      return performance.chapterAttemptSummaries.slice(0, 8);
    }
    return base;
  }, [performance.chapterAttemptSummaries, chapterSearch, showAllChapters]);

  const resolveAttemptTitle = (a: TestAttempt): string => {
    if (a.mode === 'full_pyq') return `NEET ${a.reference_id} Full Paper`;
    if (a.reference_id === 'mistakes') return 'Mistake Notebook Drill';
    if (a.reference_id === 'bookmarks') return 'Bookmarked Questions Drill';
    return chapterTitles.get(a.reference_id) ?? 'Chapter PYQ Drill';
  };

  const handleOpenAttemptReview = async (attempt: TestAttempt) => {
    setReviewAttempt(attempt);
    setReviewLoading(true);
    setError(null);
    try {
      const recorded = Object.entries(attempt.responses);
      let questions: Question[];
      if (recorded.length && recorded.every(([, response]) => response.position !== undefined)) {
        const ids = recorded.sort(([, a], [, b]) => a.position! - b.position!).map(([id]) => id);
        const byId = await listQuestionsMapByIds(ids);
        questions = ids.map((id) => byId.get(id)).filter((q): q is Question => !!q);
      } else {
        const loaded = await loadTestQuestions(attempt.mode, attempt.reference_id, {
          userId: user?.id ?? null,
        });
        questions =
          loaded.questions.length * 4 === attempt.max_score
            ? loaded.questions
            : loaded.questions.filter((q) => q.id in attempt.responses);
      }
      setReviewTitle(resolveAttemptTitle(attempt));
      setReviewQuestions(questions);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load questions for this attempt');
      setReviewAttempt(null);
    } finally {
      setReviewLoading(false);
    }
  };

  const handleToggleBookmark = async (questionId: string) => {
    setError(null);
    let next: boolean;
    try {
      next = await toggleQuestionBookmark(user?.id ?? null, questionId, 'manual');
    } catch {
      setError('Bookmark could not be saved. Select the bookmark again to retry.');
      return;
    }
    setBookmarks((prev) => {
      if (next) {
        if (prev.some((b) => b.question_id === questionId)) return prev;
        return [
          {
            user_id: user?.id ?? 'guest',
            question_id: questionId,
            source: 'manual',
            created_at: new Date().toISOString(),
          },
          ...prev,
        ];
      }
      return prev.filter((b) => b.question_id !== questionId);
    });
  };

  const handleReportQuestion = async (
    questionId: string,
    reason: QuestionReportReason,
    details: string,
  ) => {
    await submitQuestionReport({
      userId: user?.id ?? null,
      questionId,
      reason,
      details,
    });
  };

  if (reviewAttempt) {
    return (
      <MobileShell title="Attempt Review" showBack>
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => setReviewAttempt(null)}
            className="interactive-control air-glass-pill inline-flex h-10 items-center gap-2 px-3.5 text-xs font-semibold text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            <span>Back to Profile &amp; History</span>
          </button>

          {error && <p role="alert">{error}</p>}
          {reviewLoading ? (
            <div className="air-bento-card p-6 text-center text-sm text-[var(--text-secondary)]">
              Loading attempt solutions
            </div>
          ) : reviewQuestions.length === 0 ? (
            <div className="air-bento-card p-6 text-center text-xs text-[var(--text-secondary)]">
              Questions for this attempt are no longer available
            </div>
          ) : (
            <TestResultView
              title={reviewTitle}
              questions={reviewQuestions}
              savedScore={reviewAttempt}
              responses={reviewAttempt.responses}
              timeTakenSec={reviewAttempt.time_taken_sec}
              backTo="/tests"
              backLabel="Practice More Tests"
              bookmarkedIds={bookmarkedIds}
              onToggleBookmark={handleToggleBookmark}
              onReportQuestion={user ? handleReportQuestion : undefined}
            />
          )}
        </div>
      </MobileShell>
    );
  }

  const recent = getLastReadChapter(user?.id);
  const dailyGoal = profile?.daily_goal ?? 45;
  const todayKey = new Date().toISOString().slice(0, 10);
  const todaySolved = attempts
    .filter((a) => (a.created_at || '').slice(0, 10) === todayKey)
    .reduce(
      (sum, a) =>
        sum + Object.values(a.responses ?? {}).filter((r) => r.selected_index !== null).length,
      0,
    );
  const goalPct = Math.min(100, Math.round((todaySolved / Math.max(dailyGoal, 1)) * 100));
  const prepLabel =
    profile?.prep_track === 'class_11'
      ? 'Class 11'
      : profile?.prep_track === 'class_12'
        ? 'Class 12'
        : profile?.prep_track === 'dropper'
          ? 'Dropper / Repeater'
          : '';

  return (
    <MobileShell title="Profile" editorialGreeting onRefresh={loadProfileData}>
      <div className="space-y-6">
        {loadError && <ErrorBanner message={loadError} onRetry={loadProfileData} />}

        {/* Student Profile Hero & Daily Goal Ring */}
        <section className="air-bento-card flex flex-wrap items-center justify-between gap-4 p-5">
          <div className="flex items-center gap-3.5 min-w-0">
            <AvatarBadge
              src={resolvedAvatarUrl}
              name={profile?.full_name || user?.email || user?.phone || 'Aspirant'}
              size={58}
            />
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="study-title !text-xl sm:!text-2xl truncate">Your study progress</h2>
                {prepLabel && (
                  <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--accent-primary)]">
                    {prepLabel}
                  </span>
                )}
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                {profile?.bio?.trim()
                  ? profile.bio.trim()
                  : `NEET ${profile?.target_year ?? 2026} Aspirant · Stay consistent every day`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex h-14 w-14 items-center justify-center">
              <svg viewBox="0 0 56 56" className="h-14 w-14 -rotate-90" aria-hidden="true">
                <circle
                  cx="28"
                  cy="28"
                  r="22"
                  fill="none"
                  stroke="var(--border-subtle)"
                  strokeWidth="5"
                />
                <circle
                  cx="28"
                  cy="28"
                  r="22"
                  fill="none"
                  stroke="var(--semantic-pos)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={`${(goalPct / 100) * (2 * Math.PI * 22)} ${2 * Math.PI * 22}`}
                />
              </svg>
              <span className="absolute font-mono text-[11px] font-bold text-[var(--text-primary)] tabular-nums">
                {goalPct}%
              </span>
            </div>
            <div className="text-xs">
              <p className="font-bold text-[var(--text-primary)] tabular-nums">
                {todaySolved}/{dailyGoal} Q
              </p>
              <p className="text-[11px] text-[var(--text-muted)]">Daily practice goal</p>
            </div>
          </div>
        </section>

        {error && (
          <p
            role="alert"
            className="rounded-2xl border border-[var(--semantic-neg)]/40 bg-[var(--semantic-neg-soft)] p-3 text-xs text-[var(--semantic-neg)]"
          >
            {error}
          </p>
        )}
        {notice && (
          <p
            role="status"
            className="rounded-2xl border border-[var(--semantic-pos)]/40 bg-[var(--semantic-pos-soft)] p-3 text-xs text-[var(--semantic-pos)]"
          >
            {notice}
          </p>
        )}

        {!isSupabaseConfigured && !isDemoMode && (
          <p>Account sign-in is unavailable on this installation.</p>
        )}
        {isSupabaseConfigured && !user && <AuthScreen variant="card" />}

        <div className={`grid gap-3 ${attempts[0] ? 'md:grid-cols-2' : ''}`}>
          <div className="study-list">
            <Link
              className="study-row"
              to={recent ? lastReadHref(recent) : '/subjects/all'}
            >
              <span>
                <strong>{recent ? 'Continue studying' : 'Choose a subject'}</strong>
                {recent && (
                  <small>
                    {recent.title}
                    {recent.slide && ' · Slide ' + recent.slide}
                  </small>
                )}
              </span>
              <ChevronRight size={18} />
            </Link>
          </div>

          {attempts[0] && (
            <div className="study-list">
              <button
                className="study-row"
                onClick={() => handleOpenAttemptReview(attempts[0])}
              >
                <span>
                  <strong>Latest result · {resolveAttemptTitle(attempts[0])}</strong>
                  <small>
                    {attempts[0].score} / {attempts[0].max_score} marks ({attempts[0].accuracy}% acc)
                  </small>
                </span>
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>

        {/* Visual Analytics Dashboard Bento Grid (mirrors Android ProfileViews & DashboardCharts) */}
        <section className="grid gap-4 lg:grid-cols-2">
          <CourseCompletionDonut performance={performance} />
          <div className="grid gap-4">
            <AccuracyTrendCard attempts={attempts} />
            <Attendance30Grid studyDates={studyDates} streak={streak} />
          </div>
        </section>

        {/* Subject Performance & Chapter Completion */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-[var(--accent-primary)]" strokeWidth={1.75} />
              <h2 className="text-sm font-bold text-[var(--text-primary)]">
                Subject performance &amp; syllabus completion
              </h2>
            </div>
            <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
              {performance.masteryCounts.completionPct}% syllabus done
            </span>
          </div>

          <div className="surface-card divide-y divide-[var(--border-subtle)] overflow-hidden">
            {performance.subjectPerformance.map((sub) => {
              const meta = SUBJECT_META[sub.subject];
              return (
                <Link
                  to={'/subjects/' + sub.subject}
                  key={sub.subject}
                  className="block space-y-2 px-4 py-3.5 hover:bg-[var(--accent-soft)]/35 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: `var(--${sub.subject}-ink)` }}
                      />
                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        {sub.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
                      <span className="text-[var(--text-secondary)]">
                        {sub.attempted > 0
                          ? `${sub.accuracy}% acc (${sub.correct}/${sub.attempted})`
                          : 'No questions solved'}
                      </span>
                      <span className="font-semibold text-[var(--text-primary)]">
                        {sub.completedChapters}/{sub.totalChapters} ch
                      </span>
                    </div>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                    <div
                      className="h-full rounded-full transition-[width] duration-300"
                      style={{
                        width: `${sub.completionPct}%`,
                        backgroundColor: meta.dotColor,
                      }}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <details className="study-disclosure">
          <summary>Study activity</summary>
          <div className="space-y-4">
            <section className="air-bento-card p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Flame
                    className={`h-4 w-4 ${
                      streak.currentStreak > 0
                        ? 'text-[var(--semantic-warn)]'
                        : 'text-[var(--text-muted)]'
                    }`}
                    strokeWidth={1.75}
                  />
                  <h2 className="text-sm font-bold text-[var(--text-primary)]">
                    Daily streak &amp; consistency
                  </h2>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                    streak.studiedToday
                      ? 'border-[var(--semantic-pos)]/30 bg-[var(--semantic-pos-soft)] text-[var(--semantic-pos)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      streak.studiedToday ? 'bg-[var(--semantic-pos)]' : 'bg-[var(--text-muted)]'
                    }`}
                  />
                  {streak.studiedToday ? 'Attended today' : 'Not logged today'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 p-3">
                  <p className="text-xs text-[var(--text-secondary)]">Current streak</p>
                  <p className="mt-1 font-mono text-lg font-semibold text-[var(--text-primary)] tabular-nums">
                    {streak.currentStreak} {streak.currentStreak === 1 ? 'day' : 'days'}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 p-3">
                  <p className="text-xs text-[var(--text-secondary)]">Longest streak</p>
                  <p className="mt-1 font-mono text-lg font-semibold text-[var(--text-primary)] tabular-nums">
                    {streak.longestStreak} {streak.longestStreak === 1 ? 'day' : 'days'}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 p-3">
                  <p className="text-xs text-[var(--text-secondary)]">30-day consistency</p>
                  <p className="mt-1 font-mono text-lg font-semibold text-[var(--accent-primary)] tabular-nums">
                    {streak.consistencyPct}%
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                  <span>Last 14 days attendance</span>
                  <span className="font-mono tabular-nums">
                    {streak.activeDaysInWindow}/{streak.windowDays} active days (30d)
                  </span>
                </div>
                <div
                  className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1.5"
                  role="img"
                  aria-label={`Last 14 days study attendance: ${streak.last14Days.filter((d) => d.active).length} active days`}
                >
                  {streak.last14Days.map((day) => (
                    <div
                      key={day.date}
                      title={`${day.date}: ${day.active ? 'Attended' : 'Missed'}`}
                      className={`h-5 rounded-md border ${
                        day.active
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </section>

            <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
              <div className="air-bento-card p-4">
                <p className="text-xs text-[var(--text-secondary)]">Tests attempted</p>
                <p className="mt-1 font-mono text-xl font-bold text-[var(--text-primary)] tabular-nums">
                  {performance.totalAttempts}
                </p>
                <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)] tabular-nums">
                  {performance.fullPaperCount} full · {performance.drillCount} drills
                </p>
              </div>

              <div className="air-bento-card p-4">
                <p className="text-xs text-[var(--text-secondary)]">Overall accuracy</p>
                <p className="mt-1 font-mono text-xl font-bold text-[var(--text-primary)] tabular-nums">
                  {performance.overallAccuracy}%
                </p>
                <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)] tabular-nums">
                  {performance.totalCorrect} right · {performance.totalWrong} wrong
                </p>
              </div>

              <div className="air-bento-card p-4">
                <p className="text-xs text-[var(--text-secondary)]">Best full mock</p>
                <p className="mt-1 font-mono text-xl font-bold text-[var(--accent-primary)] tabular-nums">
                  {performance.bestFullScore !== null ? `${performance.bestFullScore}/720` : '—'}
                </p>
                <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)] tabular-nums">
                  {performance.avgFullScore !== null ? `Avg ${performance.avgFullScore} · ` : ''}-
                  {performance.totalNegativeMarksLost} neg marks
                </p>
              </div>

              <div className="air-bento-card p-4">
                <p className="text-xs text-[var(--text-secondary)]">Chapters completed</p>
                <p className="mt-1 font-mono text-xl font-bold text-[var(--semantic-pos)] tabular-nums">
                  {performance.masteryCounts.completedCount}/
                  {performance.masteryCounts.totalChapters || 79}
                </p>
                <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)] tabular-nums">
                  {performance.masteryCounts.mastered} mastered ·{' '}
                  {performance.masteryCounts.revised} revised
                </p>
              </div>
            </section>

            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-[var(--accent-primary)]" strokeWidth={1.75} />
                  <h2 className="text-sm font-bold text-[var(--text-primary)]">What to improve</h2>
                </div>
                <span className="text-xs text-[var(--text-muted)]">Personal coaching plan</span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                {performance.improvementGuide.map((tip) => (
                  <div key={tip.id} className="air-bento-card flex flex-col justify-between gap-3 p-4">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                          {tip.title}
                        </h3>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            tip.priority === 'high'
                              ? 'bg-[var(--semantic-neg-soft)] text-[var(--semantic-neg)]'
                              : tip.priority === 'medium'
                                ? 'bg-[var(--semantic-warn-soft)] text-[var(--semantic-warn)]'
                                : 'bg-[var(--semantic-pos-soft)] text-[var(--semantic-pos)]'
                          }`}
                        >
                          {tip.priority === 'high'
                            ? 'Priority'
                            : tip.priority === 'medium'
                              ? 'Next up'
                              : 'On track'}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {tip.detail}
                      </p>
                    </div>
                    <Link
                      to={tip.actionTo}
                      className="interactive-control inline-flex items-center gap-1 self-start text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                    >
                      <span>{tip.actionLabel}</span>
                      <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </details>

        <details className="study-disclosure">
          <summary>Chapter completion</summary>
          <div className="space-y-4">
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BookOpenCheck className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
                  <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                    Chapter attempts &amp; completion
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAllChapters((prev) => !prev)}
                  className="interactive-control text-xs font-semibold text-[var(--accent-primary)]"
                >
                  {showAllChapters
                    ? 'Show active chapters'
                    : `Show all ${performance.chapterAttemptSummaries.length} chapters`}
                </button>
              </div>

              <input
                type="search"
                value={chapterSearch}
                onChange={(e) => setChapterSearch(e.target.value)}
                placeholder="Filter chapters by title or subject"
                aria-label="Filter chapter attempts"
                className="h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />

              <div className="surface-card divide-y divide-[var(--border-subtle)] overflow-hidden">
                {filteredChapters.map((ch) => {
                  const code = `${SUBJECT_META[ch.subject].code} ${ch.classLevel}.${String(ch.chapterNumber).padStart(2, '0')}`;
                  return (
                    <Link
                      key={ch.chapterId}
                      to={`/chapter/${ch.slug}`}
                      className="interactive-control flex items-center justify-between gap-3 px-4 py-3 hover:bg-[var(--accent-soft)]/35"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)] tabular-nums">
                          <span>{code}</span>
                          <span>·</span>
                          <span
                            className={
                              ch.masteryStatus === 'mastered'
                                ? 'font-semibold text-[var(--semantic-pos)]'
                                : ch.masteryStatus === 'revised'
                                  ? 'font-semibold text-[var(--accent-primary)]'
                                  : ch.masteryStatus === 'reading'
                                    ? 'font-semibold text-[var(--semantic-warn)]'
                                    : ''
                            }
                          >
                            {MASTERY_LABELS[ch.masteryStatus]}
                          </span>
                        </div>
                        <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                          {ch.title}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2.5 text-right font-mono tabular-nums">
                        <div>
                          <p className="text-xs font-semibold text-[var(--accent-primary)]">
                            {ch.drillAttempts} {ch.drillAttempts === 1 ? 'attempt' : 'attempts'}
                          </p>
                          <p className="text-xs text-[var(--text-secondary)]">
                            {ch.questionsAttempted > 0
                              ? `${ch.questionsAttempted} Q · ${ch.accuracy}%`
                              : 'Not practiced'}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-[var(--text-muted)]" strokeWidth={1.5} />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          </div>
        </details>

        <details className="study-disclosure">
          <summary>Full attempt history</summary>
          <div className="space-y-4">
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-[var(--text-primary)]">Attempt history</h2>
                <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                  {attempts.length} recorded
                </span>
              </div>

              {attempts.length === 0 ? (
                <div className="air-bento-card p-5 text-xs text-[var(--text-secondary)]">
                  Complete a mock test or chapter PYQ drill to record scores and accuracy
                </div>
              ) : (
                <div className="surface-card divide-y divide-[var(--border-subtle)] overflow-hidden">
                  {attempts.map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => handleOpenAttemptReview(a)}
                      className="interactive-control flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-[var(--accent-soft)]/35"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                          {resolveAttemptTitle(a)}
                        </p>
                        <p className="mt-0.5 font-mono text-xs text-[var(--text-secondary)] tabular-nums">
                          {new Date(a.created_at).toLocaleDateString()} ·{' '}
                          {Math.round(a.time_taken_sec / 60)}m · Tap to review
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2.5">
                        <div className="text-right font-mono tabular-nums">
                          <p className="text-sm font-semibold text-[var(--accent-primary)]">
                            {a.score}/{a.max_score}
                          </p>
                          <p className="text-xs text-[var(--text-secondary)]">{a.accuracy}% acc</p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-[var(--text-muted)]" strokeWidth={1.5} />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </section>
          </div>
        </details>

        <details className="study-disclosure" open={openSettingsTab}>
          <summary>Account settings</summary>
          <div className="space-y-4">
            <SettingsPanel
              onNotice={(m) => {
                setError(null);
                setNotice(m);
              }}
              onError={(m) => {
                setNotice(null);
                setError(m);
              }}
              onCheckUpdates={() => window.dispatchEvent(new CustomEvent('air:check-updates'))}
              onResetDemo={async () => {
                setAttempts([]);
                setBookmarks([]);
                setProgressMap({});
                setStudyDates([]);
                setQuestionsById(new Map());
              }}
            />
            <a className="study-up" href="/subject-icons/credits.txt">
              Font and icon credits
            </a>
          </div>
        </details>
      </div>
    </MobileShell>
  );
}
