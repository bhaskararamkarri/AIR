import { SubjectIcon } from '../components/portal/SubjectIcon';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { m } from 'motion/react';
import { Bookmark, ChevronLeft, ChevronRight, Clock, Eraser, Grid3X3, X } from 'lucide-react';
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { PaletteDrawer, PalettePanel } from '../components/cbt/PaletteDrawer';
import { QuestionCard } from '../components/cbt/QuestionCard';
import { TestResultView } from '../components/cbt/TestResultView';
import { MobileShell } from '../components/layout/MobileShell';
import { ErrorBanner } from '../components/shared/ErrorBanner';
import { useAuth } from '../contexts/AuthContext';
import { FeatureGateLock } from '../components/portal/FeatureGateLock';
import { useFeatureAccess } from '../lib/featureGates';
import {
  listQuestionBookmarks,
  loadTestQuestions,
  recordDailyStudyActivity,
  saveTestAttempt,
  submitQuestionReport,
  toggleQuestionBookmark,
} from '../lib/api';
import { computePaletteStatus, formatDuration } from '../lib/scoring';
import type {
  Difficulty,
  Question,
  QuestionReportReason,
  Subject,
  TestMode,
  TestResponseMap,
} from '../types/database';

const FULL_PYQ_SECTIONS: { id: Subject; label: string }[] = [
  { id: 'physics', label: 'Physics' },
  { id: 'chemistry', label: 'Chemistry' },
  { id: 'botany', label: 'Botany' },
  { id: 'zoology', label: 'Zoology' },
];

export function TestEnginePage() {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading)
    return (
      <MobileShell title="Exams" hideBottomNav>
        <p role="status">Opening session…</p>
      </MobileShell>
    );
  return <TestSession key={(user?.id ?? 'guest') + location.pathname + location.search} />;
}

function TestSession() {
  const { mode: rawMode, id: referenceId = '' } = useParams<{ mode: string; id: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();

  const mode: TestMode = rawMode === 'full_pyq' ? 'full_pyq' : 'chapter_drill';
  const examGateKey = mode === 'full_pyq' ? 'full_pyq_mocks' : 'unlimited_practice';
  const examGate = useFeatureAccess(examGateKey);
  const instantSolution = mode === 'chapter_drill' && searchParams.get('instant') === '1';
  const rawDifficulty = searchParams.get('difficulty');
  const difficultyFilter: Difficulty | null =
    rawDifficulty === 'easy' || rawDifficulty === 'medium' || rawDifficulty === 'hard'
      ? rawDifficulty
      : null;
  const rawYear = Number(searchParams.get('year'));
  const yearFilter = Number.isFinite(rawYear) && rawYear > 1980 ? rawYear : null;

  const [title, setTitle] = useState('Loading Test...');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState<TestResponseMap>({});
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [submitConfirmOpen, setSubmitConfirmOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [syncWarning, setSyncWarning] = useState<string | null>(null);
  const [timeTakenSec, setTimeTakenSec] = useState(0);
  const [remainingSec, setRemainingSec] = useState(0);
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(() => new Set());

  const [bookmarkError, setBookmarkError] = useState('');
  const active = useRef(false);
  useEffect(() => {
    active.current = true;
    return () => { active.current = false; };
  }, []);
  const attemptId = useRef(crypto.randomUUID());
  const savingAttempt = useRef(false);
  const startedAtRef = useRef<number>(Date.now());
  const totalDurationRef = useRef<number>(0);

  const filterKey = `${difficultyFilter ?? 'all'}_${yearFilter ?? 'all'}`;
  const sessionKey =
    `neet_cbt_state_${mode}_${referenceId}_${filterKey}` + (user?.id ? `_${user.id}` : '');

  const initSession = useCallback(
    (loadedQuestions: Question[]) => {
      const durationSec =
        mode === 'full_pyq' ? 180 * 60 : Math.max(60, loadedQuestions.length * 60);
      totalDurationRef.current = durationSec;
      attemptId.current = crypto.randomUUID();

      try {
        const saved = sessionStorage.getItem(sessionKey);
        if (saved) {
          const parsed = JSON.parse(saved) as {
            attemptId?: ReturnType<typeof crypto.randomUUID>;
            startedAt: number;
            responses: TestResponseMap;
            currentIndex: number;
          };
          if (parsed.startedAt && parsed.responses) {
            if (parsed.attemptId) attemptId.current = parsed.attemptId;
            startedAtRef.current = parsed.startedAt;
            setResponses(parsed.responses);
            setCurrentIndex(
              Math.min(parsed.currentIndex ?? 0, Math.max(0, loadedQuestions.length - 1)),
            );
            const elapsed = Math.floor((Date.now() - parsed.startedAt) / 1000);
            setRemainingSec(Math.max(0, durationSec - elapsed));
            return;
          }
        }
      } catch {
        // ignore
      }

      startedAtRef.current = Date.now();
      const initialResp: TestResponseMap = loadedQuestions[0]
        ? {
            [loadedQuestions[0].id]: {
              selected_index: null,
              marked_for_review: false,
              visited: true,
            },
          }
        : {};
      setResponses(initialResp);
      setCurrentIndex(0);
      setRemainingSec(durationSec);
    },
    [mode, sessionKey],
  );

  const loadTest = useCallback(async () => {
    if (!referenceId) return;
    setLoading(true);
    setLoadError(null);
    setSubmitted(false);
    setSubmitConfirmOpen(false);
    setSyncWarning(null);
    try {
      const [res, bookmarks] = await Promise.all([
        loadTestQuestions(mode, referenceId, {
          difficulty: difficultyFilter,
          year: yearFilter,
          userId: user?.id ?? null,
        }),
        listQuestionBookmarks(user?.id ?? null).catch(() => []),
      ]);
      if (
        mode === 'full_pyq' &&
        res.questions.length < 180 &&
        !sessionStorage.getItem(sessionKey)
      ) {
        navigate('/tests?kind=papers&year=' + encodeURIComponent(referenceId), { replace: true });
        return;
      }
      setTitle(res.title);
      setQuestions(res.questions);
      setBookmarkedIds(new Set(bookmarks.map((b) => b.question_id)));
      initSession(res.questions);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Unable to load test questions');
    } finally {
      setLoading(false);
    }
  }, [
    mode,
    referenceId,
    difficultyFilter,
    yearFilter,
    user?.id,
    initSession,
    navigate,
    sessionKey,
  ]);

  useEffect(() => {
    loadTest();
  }, [loadTest]);

  // Persist active test session
  useEffect(() => {
    if (loading || submitted || questions.length === 0) return;
    try {
      sessionStorage.setItem(
        sessionKey,
        JSON.stringify({
          attemptId: attemptId.current,
          startedAt: startedAtRef.current,
          responses,
          currentIndex,
        }),
      );
    } catch {
      // ignore
    }
  }, [loading, submitted, questions.length, sessionKey, responses, currentIndex]);

  const finalizeSubmit = useCallback(async () => {
    if (savingAttempt.current || (submitted && !syncWarning) || questions.length === 0) return;
    savingAttempt.current = true;
    setSyncWarning(null);
    setSubmitConfirmOpen(false);
    setPaletteOpen(false);
    const elapsed = submitted ? timeTakenSec : Math.max(
      1,
      Math.min(totalDurationRef.current, Math.floor((Date.now() - startedAtRef.current) / 1000)),
    );
    setTimeTakenSec(elapsed);
    setSubmitted(true);
    const wrongQuestionIds: string[] = [];
    let correctCount = 0;
    let wrongCount = 0;
    for (const q of questions) {
      const sel = responses[q.id]?.selected_index;
      if (sel !== null && sel !== undefined) {
        if (sel === q.correct_index) correctCount += 1;
        else {
          wrongCount += 1;
          wrongQuestionIds.push(q.id);
        }
      }
    }
    const score = correctCount * 4 - wrongCount;
    const maxScore = questions.length * 4;
    const attempted = correctCount + wrongCount;
    const accuracy = attempted > 0 ? Number(((correctCount / attempted) * 100).toFixed(2)) : 0;

    const saved = await saveTestAttempt({
      attemptId: attemptId.current,
      userId: user?.id ?? null,
      mode,
      referenceId,
      score,
      maxScore,
      accuracy,
      timeTakenSec: elapsed,
      responses: Object.fromEntries(
        questions.map((q, position) => [
          q.id,
          {
            ...(responses[q.id] ?? {
              selected_index: null,
              visited: false,
              marked_for_review: false,
            }),
            position,
          },
        ]),
      ) as TestResponseMap,
      wrongQuestionIds,
    }).catch(() => ({ syncedToCloud: false }));
    savingAttempt.current = false;
    if (!active.current) return;
    if (!saved.syncedToCloud) {
      setSyncWarning('Your result could not be saved to your account.');
      return;
    }
    try { sessionStorage.removeItem(sessionKey); } catch { /* Optional browser storage. */ }

    await recordDailyStudyActivity(user?.id ?? null, correctCount + wrongCount).catch(() => {});

    if (wrongQuestionIds.length > 0) {
      setBookmarkedIds((prev) => {
        const next = new Set(prev);
        for (const id of wrongQuestionIds) next.add(id);
        return next;
      });
    }

  }, [submitted, timeTakenSec, syncWarning, questions, sessionKey, responses, user?.id, mode, referenceId]);

  // Wall-clock resilient countdown timer (auto-submits directly on timeout)
  useEffect(() => {
    if (loading || submitted || questions.length === 0) return;
    const interval = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - startedAtRef.current) / 1000);
      const left = Math.max(0, totalDurationRef.current - elapsed);
      setRemainingSec(left);
      if (left <= 0) {
        finalizeSubmit();
      }
    }, 1000);
    return () => window.clearInterval(interval);
  }, [loading, submitted, questions.length, finalizeSubmit]);

  const markVisited = useCallback((questionId: string) => {
    setResponses((prev) => {
      const existing = prev[questionId];
      if (existing?.visited) return prev;
      return {
        ...prev,
        [questionId]: {
          selected_index: existing?.selected_index ?? null,
          marked_for_review: existing?.marked_for_review ?? false,
          visited: true,
        },
      };
    });
  }, []);

  const goToIndex = useCallback(
    (idx: number) => {
      if (idx < 0 || idx >= questions.length) return;
      setCurrentIndex(idx);
      markVisited(questions[idx].id);
    },
    [questions, markVisited],
  );

  const currentQuestion = questions[currentIndex] ?? null;

  const subjectStarts = useMemo(() => {
    const map: Partial<Record<Subject, number>> = {};
    questions.forEach((q, idx) => {
      if (map[q.subject] === undefined) map[q.subject] = idx;
    });
    return map;
  }, [questions]);

  const statusCounts = useMemo(() => {
    const counts = {
      answered: 0,
      not_answered: 0,
      marked: 0,
      answered_marked: 0,
      not_visited: 0,
    };
    for (const q of questions) {
      counts[computePaletteStatus(responses[q.id])] += 1;
    }
    return counts;
  }, [questions, responses]);

  const handleSelectOption = (optionIdx: number) => {
    if (!currentQuestion) return;
    setResponses((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        selected_index: optionIdx,
        marked_for_review: prev[currentQuestion.id]?.marked_for_review ?? false,
        visited: true,
      },
    }));
  };

  const handleClear = () => {
    if (!currentQuestion) return;
    setResponses((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        selected_index: null,
        marked_for_review: false,
        visited: true,
      },
    }));
  };

  const handleToggleMarkAndNext = () => {
    if (!currentQuestion) return;
    setResponses((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        selected_index: prev[currentQuestion.id]?.selected_index ?? null,
        marked_for_review: !(prev[currentQuestion.id]?.marked_for_review ?? false),
        visited: true,
      },
    }));
    if (currentIndex < questions.length - 1) {
      goToIndex(currentIndex + 1);
    }
  };

  const handleToggleBookmark = async (questionId: string) => {
    setBookmarkError('');
    let nextState: boolean;
    try { nextState = await toggleQuestionBookmark(user?.id ?? null, questionId, 'manual'); }
    catch { setBookmarkError('Bookmark could not be saved. Select the bookmark again to retry.'); return; }
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (nextState) next.add(questionId);
      else next.delete(questionId);
      return next;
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

  const handleRetry = () => {
    try {
      sessionStorage.removeItem(sessionKey);
    } catch {
      // ignore
    }
    setSubmitted(false);
    setSyncWarning(null);
    initSession(questions);
  };

  if (!examGate.allowed) {
    return (
      <MobileShell title={title} showBack hideBottomNav>
        <FeatureGateLock
          feature={examGateKey}
          requiredTier={examGate.requiredTier}
          userTier={examGate.userTier}
        />
      </MobileShell>
    );
  }

  if (loading) {
    return (
      <MobileShell title="CBT Exam" showBack hideBottomNav>
        <div className="surface-card rounded-xl p-6 text-center text-sm text-[var(--text-secondary)]">
          Loading questions
        </div>
      </MobileShell>
    );
  }

  if (loadError) {
    return (
      <MobileShell title="CBT Exam" showBack>
        <ErrorBanner message={loadError} onRetry={loadTest} />
      </MobileShell>
    );
  }

  if (questions.length === 0) {
    return (
      <MobileShell title={title} showBack>
        <div className="surface-card rounded-xl p-6 text-center space-y-1">
          <p className="text-sm font-medium text-[var(--text-primary)]">
            No questions found for this test
          </p>
          <p className="text-xs text-[var(--text-secondary)]">
            Try clearing drill filters or import PYQs via the Admin Dashboard
          </p>
        </div>
      </MobileShell>
    );
  }

  if (submitted) {
    return (
      <MobileShell title="Result & Review" showBack>
        {bookmarkError && <p role="alert">{bookmarkError}</p>}
        <TestResultView
          title={title}
          questions={questions}
          responses={responses}
          timeTakenSec={timeTakenSec}
          onRetry={handleRetry}
          syncWarning={syncWarning}
          onRetrySave={finalizeSubmit}
          bookmarkedIds={bookmarkedIds}
          onToggleBookmark={handleToggleBookmark}
          onReportQuestion={user ? handleReportQuestion : undefined}
        />
      </MobileShell>
    );
  }

  const currentResp = currentQuestion ? responses[currentQuestion.id] : undefined;
  const lowTime = remainingSec <= 300;
  const totalAnswered = statusCounts.answered + statusCounts.answered_marked;
  const totalMarked = statusCounts.marked + statusCounts.answered_marked;

  return (
    <div className="min-h-dvh bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col">
      {/* Sticky CBT Instrument Bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-card)]/95">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="hidden sm:inline font-mono text-[11px] font-semibold tracking-tight text-[var(--text-muted)]">
              AIR · CBT
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs font-medium tabular-nums ${
                lowTime
                  ? 'border-[var(--semantic-neg)]/50 bg-[var(--semantic-neg-soft)] text-[var(--semantic-neg)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
              }`}
            >
              <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
              {formatDuration(remainingSec)}
            </span>
            <span className="font-mono text-xs text-[var(--text-secondary)] tabular-nums">
              {currentIndex + 1} / {questions.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open question palette"
              className="interactive-control flex min-h-11 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--text-primary)] lg:hidden"
            >
              <Grid3X3 className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
              <span>Palette</span>
            </button>
            <button
              type="button"
              onClick={() => setSubmitConfirmOpen(true)}
              className="interactive-control flex min-h-11 items-center rounded-lg bg-[var(--cta-bg)] px-3.5 text-xs font-medium text-[var(--cta-fg)]"
            >
              Submit
            </button>
          </div>
        </div>

        {/* Authentic 4-Subject Switcher Tabs for Full PYQ Mode */}
        {mode === 'full_pyq' && (
          <div className="mx-auto grid max-w-6xl grid-cols-4 gap-1.5 border-t border-[var(--border-subtle)] px-4 py-1.5">
            {FULL_PYQ_SECTIONS.map((sec) => {
              const targetIdx = subjectStarts[sec.id];
              const active = currentQuestion?.subject === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  aria-pressed={active}
                  disabled={targetIdx === undefined}
                  onClick={() => targetIdx !== undefined && goToIndex(targetIdx)}
                  className={`interactive-control relative min-h-11 rounded-lg text-xs font-medium disabled:opacity-35 ${
                    active
                      ? 'text-[var(--cta-fg)]'
                      : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="cbt-subject-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-lg bg-[var(--cta-bg)]"
                    />
                  )}
                  <span className="exam-subject relative z-10">
                    <SubjectIcon subject={sec.id} />{sec.label}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Split-Pane Exam Workstation on Desktop, Single-Column on Mobile */}
      <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-5 pb-28 lg:grid lg:grid-cols-[minmax(0,1fr)_310px] lg:gap-6 lg:pb-10">
        <main className="min-w-0 flex flex-col">
          {bookmarkError && <p role="alert">{bookmarkError}</p>}
          {currentQuestion && (
            <QuestionCard
              question={currentQuestion}
              questionNumber={currentIndex + 1}
              selectedIndex={currentResp?.selected_index ?? null}
              instantSolution={instantSolution}
              bookmarked={bookmarkedIds.has(currentQuestion.id)}
              onToggleBookmark={() => handleToggleBookmark(currentQuestion.id)}
              onReportQuestion={user ? (reason, details) =>
                handleReportQuestion(currentQuestion.id, reason, details) : undefined
              }
              onSelectOption={handleSelectOption}
            />
          )}

          {/* Inline Control Bar on Desktop, Fixed Footer on Mobile */}
          <div className="mt-6 hidden lg:grid grid-cols-4 gap-2.5 border-t border-[var(--border-subtle)] pt-4">
            <button
              type="button"
              onClick={handleClear}
              className="interactive-control flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <Eraser className="h-4 w-4" strokeWidth={1.5} />
              <span>Clear</span>
            </button>
            <button
              type="button"
              onClick={handleToggleMarkAndNext}
              className={`interactive-control flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-medium ${
                currentResp?.marked_for_review
                  ? 'border-[var(--semantic-review)] bg-[var(--semantic-review-soft)] text-[var(--semantic-review)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Bookmark className="h-4 w-4" strokeWidth={1.5} />
              <span>Mark</span>
            </button>
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => goToIndex(currentIndex - 1)}
              className="interactive-control flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs font-medium text-[var(--text-primary)] disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={() =>
                currentIndex < questions.length - 1
                  ? goToIndex(currentIndex + 1)
                  : setSubmitConfirmOpen(true)
              }
              className="interactive-control flex min-h-[44px] items-center justify-center gap-1 rounded-lg bg-[var(--accent-primary)] px-3 text-xs font-medium text-[var(--accent-fg)]"
            >
              <span>{currentIndex < questions.length - 1 ? 'Next' : 'Finish'}</span>
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </main>

        {/* Pinned Desktop Live OMR Question Palette */}
        <aside className="hidden lg:flex lg:flex-col lg:sticky lg:top-20 lg:h-[calc(100dvh-6.5rem)] surface-card rounded-2xl p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xs font-medium text-[var(--text-secondary)]">Question palette</h2>
            <span className="font-mono text-xs text-[var(--text-secondary)] tabular-nums">
              {totalAnswered}/{questions.length}
            </span>
          </div>
          <PalettePanel
            questions={questions}
            responses={responses}
            currentIndex={currentIndex}
            onSelectQuestion={goToIndex}
            onSubmitTest={() => setSubmitConfirmOpen(true)}
          />
        </aside>
      </div>

      {/* Sticky CBT Bottom Action Bar (Mobile / Tablet) */}
      <footer className="fixed bottom-0 inset-x-0 z-30 border-t border-[var(--border-subtle)] bg-[var(--bg-card)] pb-safe lg:hidden">
        <div className="mx-auto grid max-w-3xl grid-cols-4 gap-2 px-4 py-2">
          <button
            type="button"
            onClick={handleClear}
            className="interactive-control flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <Eraser className="h-4 w-4" strokeWidth={1.5} />
            <span>Clear</span>
          </button>

          <button
            type="button"
            onClick={handleToggleMarkAndNext}
            className={`interactive-control flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-2 text-xs font-medium ${
              currentResp?.marked_for_review
                ? 'border-[var(--semantic-review)] bg-[var(--semantic-review-soft)] text-[var(--semantic-review)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Bookmark className="h-4 w-4" strokeWidth={1.5} />
            <span>Mark</span>
          </button>

          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => goToIndex(currentIndex - 1)}
            className="interactive-control flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 text-xs font-medium text-[var(--text-primary)] disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
            <span>Prev</span>
          </button>

          <button
            type="button"
            onClick={() =>
              currentIndex < questions.length - 1
                ? goToIndex(currentIndex + 1)
                : setSubmitConfirmOpen(true)
            }
            className="interactive-control flex min-h-[44px] items-center justify-center gap-1 rounded-lg bg-[var(--accent-primary)] px-2 text-xs font-medium text-[var(--accent-fg)]"
          >
            <span>{currentIndex < questions.length - 1 ? 'Next' : 'Finish'}</span>
            <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </footer>

      <PaletteDrawer
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        questions={questions}
        responses={responses}
        currentIndex={currentIndex}
        onSelectQuestion={goToIndex}
        onSubmitTest={() => {
          setPaletteOpen(false);
          setSubmitConfirmOpen(true);
        }}
      />

      <Dialog.Root open={submitConfirmOpen} onOpenChange={setSubmitConfirmOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/55" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 space-y-4 shadow-[var(--sheet-shadow)]"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <Dialog.Title className="text-base font-semibold text-[var(--text-primary)]">
                  Submit Exam?
                </Dialog.Title>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  Review your question status before locking your score
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSubmitConfirmOpen(false)}
                aria-label="Cancel submission"
                className="interactive-control flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono text-xs tabular-nums">
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
                <p className="text-[var(--text-secondary)]">Answered</p>
                <p className="mt-1 text-lg font-medium text-[var(--semantic-pos)]">
                  {totalAnswered}
                </p>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
                <p className="text-[var(--text-secondary)]">Marked for Review</p>
                <p className="mt-1 text-lg font-medium text-[var(--semantic-review)]">
                  {totalMarked}
                </p>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
                <p className="text-[var(--text-secondary)]">Not Answered</p>
                <p className="mt-1 text-lg font-medium text-[var(--semantic-neg)]">
                  {statusCounts.not_answered}
                </p>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
                <p className="text-[var(--text-secondary)]">Not Visited</p>
                <p className="mt-1 text-lg font-medium text-[var(--text-muted)]">
                  {statusCounts.not_visited}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setSubmitConfirmOpen(false)}
                className="interactive-control flex h-11 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-medium text-[var(--text-primary)]"
              >
                Continue Exam
              </button>
              <button
                type="button"
                onClick={finalizeSubmit}
                className="interactive-control flex h-11 items-center justify-center rounded-lg bg-[var(--cta-bg)] text-xs font-medium text-[var(--cta-fg)]"
              >
                Confirm Submit
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
