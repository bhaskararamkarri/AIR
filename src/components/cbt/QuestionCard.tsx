import { useMediaUrl } from '../../lib/useMediaUrl';
import { SubjectIcon } from '../portal/SubjectIcon';
import { useState } from 'react';
import { Bookmark, Check, Flag, X, ZoomIn } from 'lucide-react';
import { SUBJECT_META, type Question, type QuestionReportReason } from '../../types/database';
import { MarkdownMath } from '../shared/MarkdownMath';
import { QuestionReportDialog } from './QuestionReportDialog';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  selectedIndex: number | null;
  instantSolution: boolean;
  bookmarked?: boolean;
  onToggleBookmark?: () => void;
  onReportQuestion?: (reason: QuestionReportReason, details: string) => Promise<void>;
  onSelectOption: (index: number) => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

export function QuestionCard({
  question,
  questionNumber,
  selectedIndex,
  instantSolution,
  bookmarked = false,
  onToggleBookmark,
  onReportQuestion,
  onSelectOption,
}: QuestionCardProps) {
  const imageUrl = useMediaUrl(question.image_url, 'question-images');
  const [imageZoomed, setImageZoomed] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const showInstant = instantSolution && selectedIndex !== null;
  const subjectMeta = SUBJECT_META[question.subject];

  return (
    <div className="space-y-4">
      <div className="surface-card rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-mono font-medium text-[var(--text-primary)] tabular-nums">
              Q.{String(questionNumber).padStart(2, '0')}
            </span>
            <span className="text-[var(--text-muted)]">·</span>
            <SubjectIcon subject={question.subject} />
            <span className="font-medium text-[var(--text-secondary)]">{subjectMeta.label}</span>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)] tabular-nums">
            {question.pyq_year && <span>NEET {question.pyq_year}</span>}
            {question.pyq_year && <span>·</span>}
            <span className="capitalize">{question.difficulty}</span>
            {onToggleBookmark && (
              <button
                type="button"
                onClick={onToggleBookmark}
                aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark question'}
                aria-pressed={bookmarked}
                className={`interactive-control ml-1 flex h-8 w-8 items-center justify-center rounded-md border ${
                  bookmarked
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                }`}
              >
                <Bookmark
                  className="h-3.5 w-3.5"
                  strokeWidth={1.5}
                  fill={bookmarked ? 'currentColor' : 'none'}
                />
              </button>
            )}
            {onReportQuestion && (
              <button
                type="button"
                onClick={() => setReportOpen(true)}
                aria-label="Report question issue"
                className="interactive-control flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--semantic-warn)]"
              >
                <Flag className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>

        <MarkdownMath content={question.question_text} />

        {imageUrl && (
          <button
            type="button"
            onClick={() => setImageZoomed(true)}
            className="interactive-control block w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2"
          >
            <img
              src={imageUrl}
              alt={`Diagram for Question ${questionNumber}`}
              className="mx-auto max-h-56 w-auto object-contain"
            />
            <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <ZoomIn className="h-4 w-4" strokeWidth={1.5} />
              <span>Zoom diagram</span>
            </span>
          </button>
        )}
      </div>

      {/* NTA OMR Option Cards */}
      <div
        className="space-y-2"
        role="radiogroup"
        aria-label={`Options for Question ${questionNumber}`}
      >
        {question.options.map((opt, idx) => {
          const isSelected = selectedIndex === idx;
          const isCorrect = idx === question.correct_index;

          let cardStyle =
            'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--border-strong)]';
          let bubbleStyle =
            'border-[var(--border-strong)] bg-transparent text-[var(--text-secondary)]';

          if (showInstant) {
            if (isCorrect) {
              cardStyle =
                'border-[var(--semantic-pos)] bg-[var(--semantic-pos-soft)] text-[var(--text-primary)]';
              bubbleStyle = 'border-[var(--semantic-pos)] bg-[var(--semantic-pos)] text-[var(--accent-fg)]';
            } else if (isSelected && !isCorrect) {
              cardStyle =
                'border-[var(--semantic-neg)] bg-[var(--semantic-neg-soft)] text-[var(--text-primary)]';
              bubbleStyle = 'border-[var(--semantic-neg)] bg-[var(--semantic-neg)] text-[var(--accent-fg)]';
            }
          } else if (isSelected) {
            cardStyle =
              'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--text-primary)]';
            bubbleStyle =
              'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-fg)]';
          }

          return (
            <button
              key={idx}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectOption(idx)}
              className={`interactive-control flex min-h-[52px] w-full items-start gap-3 rounded-xl border p-3.5 text-left ${cardStyle}`}
            >
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-medium ${bubbleStyle}`}
              >
                {OPTION_LABELS[idx]}
              </span>
              <div className="min-w-0 flex-1 text-sm leading-snug">
                <MarkdownMath content={opt} className="[&>p]:mb-0" />
              </div>
              {showInstant && isCorrect && (
                <Check
                  className="mt-1 h-4 w-4 shrink-0 text-[var(--semantic-pos)]"
                  strokeWidth={1.75}
                />
              )}
              {showInstant && isSelected && !isCorrect && (
                <X
                  className="mt-1 h-4 w-4 shrink-0 text-[var(--semantic-neg)]"
                  strokeWidth={1.75}
                />
              )}
            </button>
          );
        })}
      </div>

      {showInstant && (
        <div className="surface-card rounded-xl border-l-2 border-l-[var(--accent-primary)] p-4 space-y-1.5">
          <p className="text-xs font-medium text-[var(--accent-primary)]">
            NCERT Explanation (Correct: Option {OPTION_LABELS[question.correct_index]})
          </p>
          <MarkdownMath content={question.explanation} className="text-xs [&>p]:mb-0" />
        </div>
      )}

      {imageZoomed && imageUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setImageZoomed(false)}
        >
          <button
            type="button"
            aria-label="Close zoomed diagram"
            className="interactive-control absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#181a1b] text-white"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
          <img
            src={imageUrl}
            alt="Zoomed diagram"
            className="max-h-[85dvh] max-w-full rounded-lg object-contain"
          />
        </div>
      )}

      {onReportQuestion && (
        <QuestionReportDialog
          open={reportOpen}
          onClose={() => setReportOpen(false)}
          onSubmit={onReportQuestion}
        />
      )}
    </div>
  );
}
