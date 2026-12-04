import { useState } from 'react';
import { AlertTriangle, Bookmark, Flag, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { filterReviewQuestions, formatDuration, scoreTestAttempt } from '../../lib/scoring';
import {
  SUBJECT_META,
  type Question,
  type QuestionReportReason,
  type TestResponseMap,
  type TestAttempt,
} from '../../types/database';
import { MarkdownMath } from '../shared/MarkdownMath';
import { QuestionReportDialog } from './QuestionReportDialog';

interface TestResultViewProps {
  savedScore?: Pick<TestAttempt, 'score' | 'max_score' | 'accuracy'>;
  title: string;
  questions: Question[];
  responses: TestResponseMap;
  timeTakenSec: number;
  onRetry?: () => void;
  retryLabel?: string;
  backTo?: string;
  backLabel?: string;
  onRetrySave?: () => void;
  syncWarning?: string | null;
  bookmarkedIds?: Set<string>;
  onToggleBookmark?: (questionId: string) => void;
  onReportQuestion?: (
    questionId: string,
    reason: QuestionReportReason,
    details: string,
  ) => Promise<void>;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

export function TestResultView({
  title,
  savedScore,
  questions,
  responses,
  timeTakenSec,
  onRetry,
  retryLabel = 'Retake test',
  backTo = '/tests',
  backLabel = 'Back to tests',
  syncWarning = null,
  onRetrySave,
  bookmarkedIds,
  onToggleBookmark,
  onReportQuestion,
}: TestResultViewProps) {
  const [filter, setFilter] = useState<'wrong_unattempted' | 'all'>('wrong_unattempted');
  const [reportingQuestionId, setReportingQuestionId] = useState<string | null>(null);

  const calculated = scoreTestAttempt(questions, responses);
  const summary = savedScore
    ? {
        ...calculated,
        score: savedScore.score,
        maxScore: savedScore.max_score,
        accuracy: savedScore.accuracy,
      }
    : calculated;
  const reviewList = filterReviewQuestions(questions, responses, filter);

  return (
    <div className="space-y-6">
      {syncWarning && (
        <div
          role="status"
          className="surface-card flex items-start gap-2.5 rounded-xl border border-[var(--semantic-warn)]/40 bg-[var(--semantic-warn-soft)] p-3.5 text-xs text-[var(--semantic-warn)]"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
          <span>{syncWarning}</span>
          <button type="button" onClick={onRetrySave} className="study-up">Retry save</button>
        </div>
      )}

      {/* Main Score Ledger */}
      <section className="surface-card rounded-xl p-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs text-[var(--text-secondary)]">Test Summary</p>
            <h2 className="mt-0.5 text-base font-semibold text-[var(--text-primary)]">{title}</h2>
          </div>
          <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)] tabular-nums">
            {formatDuration(timeTakenSec)}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 border-y border-[var(--border-subtle)] py-4 sm:grid-cols-4">
          <div>
            <p className="text-xs text-[var(--text-secondary)]">Score</p>
            <p className="mt-1 font-mono text-2xl font-medium text-[var(--accent-primary)] tabular-nums">
              {summary.score}
              <span className="text-xs text-[var(--text-muted)]"> / {summary.maxScore}</span>
            </p>
          </div>
          <div>
            <p className="text-xs text-[var(--text-secondary)]">Accuracy</p>
            <p className="mt-1 font-mono text-2xl font-medium text-[var(--text-primary)] tabular-nums">
              {summary.accuracy}%
            </p>
          </div>
          <div>
            <p className="text-xs text-[var(--text-secondary)]">Correct / Wrong</p>
            <p className="mt-1 font-mono text-xl font-medium tabular-nums">
              <span className="text-[var(--semantic-pos)]">{summary.correctCount}</span>
              <span className="text-[var(--text-muted)]"> / </span>
              <span className="text-[var(--semantic-neg)]">{summary.wrongCount}</span>
            </p>
          </div>
          <div>
            <p className="text-xs text-[var(--text-secondary)]">Negative lost</p>
            <p className="mt-1 font-mono text-xl font-medium text-[var(--semantic-neg)] tabular-nums">
              -{summary.negativeMarksLost}
            </p>
          </div>
        </div>

        {/* 4-Subject Diagnostic Breakdown */}
        <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
          {summary.subjectStats.map((sec) => {
            const meta = SUBJECT_META[sec.subject];
            return (
              <div
                key={sec.subject}
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs"
              >
                <span className="flex items-center gap-2 font-medium text-[var(--text-primary)]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: meta.dotColor }}
                  />
                  {sec.label}
                </span>
                <span className="font-mono text-[var(--text-secondary)] tabular-nums">
                  {sec.score}/{sec.maxScore} · {sec.correct}R · {sec.wrong}W · {sec.unattempted}U ·{' '}
                  <span className="text-[var(--text-primary)]">{sec.accuracy}%</span>
                </span>
              </div>
            );
          })}
        </div>

        <div className={`grid gap-2.5 ${onRetry ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="interactive-control flex h-11 items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-medium text-[var(--text-primary)]"
            >
              <RotateCcw className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
              <span>{retryLabel}</span>
            </button>
          )}
          <Link
            to={backTo}
            className="interactive-control flex h-11 items-center justify-center rounded-lg bg-[var(--cta-bg)] text-xs font-medium text-[var(--cta-fg)]"
          >
            {backLabel}
          </Link>
        </div>
      </section>

      {/* Mistake Tracker */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-medium text-[var(--text-primary)] tabular-nums">
            Solution review ({reviewList.length})
          </h3>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setFilter('wrong_unattempted')}
              className={`interactive-control min-h-[40px] rounded-lg border px-3 text-xs font-medium ${
                filter === 'wrong_unattempted'
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
              }`}
            >
              Review Wrong &amp; Unattempted
            </button>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`interactive-control min-h-[40px] rounded-lg border px-3 text-xs font-medium tabular-nums ${
                filter === 'all'
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
              }`}
            >
              All ({questions.length})
            </button>
          </div>
        </div>

        {reviewList.length === 0 ? (
          <div className="surface-card rounded-xl p-6 text-center text-sm font-medium text-[var(--semantic-pos)]">
            No wrong or unattempted questions
          </div>
        ) : (
          <div className="space-y-3">
            {reviewList.map((q) => {
              const originalIndex = questions.findIndex((x) => x.id === q.id);
              const selected = responses[q.id]?.selected_index ?? null;
              const isWrong = selected !== null && selected !== q.correct_index;
              const isBookmarked = bookmarkedIds?.has(q.id) ?? false;
              const meta = SUBJECT_META[q.subject];

              return (
                <div key={q.id} className="surface-card rounded-xl p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs tabular-nums">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-medium text-[var(--text-primary)]">
                        Question {originalIndex + 1}
                      </span>
                      <span className="text-[var(--text-muted)]">·</span>
                      <span className="text-[var(--text-secondary)]">{meta.short}</span>
                      {q.pyq_year && (
                        <>
                          <span className="text-[var(--text-muted)]">·</span>
                          <span className="text-[var(--text-muted)]">NEET {q.pyq_year}</span>
                        </>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {selected === null ? (
                        <span className="text-[var(--text-muted)]">Unattempted (0)</span>
                      ) : isWrong ? (
                        <span className="text-[var(--semantic-neg)]">Wrong (-1)</span>
                      ) : (
                        <span className="text-[var(--semantic-pos)]">Correct (+4)</span>
                      )}

                      {onToggleBookmark && (
                        <button
                          type="button"
                          onClick={() => onToggleBookmark(q.id)}
                          aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
                          aria-pressed={isBookmarked}
                          className={`interactive-control flex h-8 w-8 items-center justify-center rounded-md border ${
                            isBookmarked
                              ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                          }`}
                        >
                          <Bookmark
                            className="h-3.5 w-3.5"
                            strokeWidth={1.5}
                            fill={isBookmarked ? 'currentColor' : 'none'}
                          />
                        </button>
                      )}
                      {onReportQuestion && (
                        <button
                          type="button"
                          onClick={() => setReportingQuestionId(q.id)}
                          aria-label="Report question issue"
                          className="interactive-control flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                        >
                          <Flag className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </button>
                      )}
                    </div>
                  </div>

                  <MarkdownMath content={q.question_text} className="text-sm" />

                  <div className="space-y-1 text-xs">
                    <div className="flex items-baseline gap-1.5 text-[var(--semantic-pos)] font-medium">
                      <span>Correct ({OPTION_LABELS[q.correct_index]}):</span>
                      <MarkdownMath
                        content={q.options[q.correct_index]}
                        className="inline [&>p]:mb-0 text-xs text-current"
                      />
                    </div>
                    {selected !== null && selected !== q.correct_index && (
                      <div className="flex items-baseline gap-1.5 text-[var(--semantic-neg)] font-medium">
                        <span>Your answer ({OPTION_LABELS[selected]}):</span>
                        <MarkdownMath
                          content={q.options[selected]}
                          className="inline [&>p]:mb-0 text-xs text-current"
                        />
                      </div>
                    )}
                  </div>

                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs">
                    <p className="mb-1 font-medium text-[var(--accent-primary)]">
                      NCERT Explanation
                    </p>
                    <MarkdownMath content={q.explanation} className="text-xs [&>p]:mb-0" />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {onReportQuestion && (
        <QuestionReportDialog
          open={Boolean(reportingQuestionId)}
          onClose={() => setReportingQuestionId(null)}
          onSubmit={async (reason, details) => {
            if (!reportingQuestionId) return;
            await onReportQuestion(reportingQuestionId, reason, details);
          }}
        />
      )}
    </div>
  );
}
