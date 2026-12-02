import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { computePaletteStatus } from '../../lib/scoring';
import type { PaletteStatus, Question, TestResponseMap } from '../../types/database';

interface PalettePanelProps {
  questions: Question[];
  responses: TestResponseMap;
  currentIndex: number;
  onSelectQuestion: (index: number) => void;
  onSubmitTest: () => void;
}

interface PaletteDrawerProps extends PalettePanelProps {
  open: boolean;
  onClose: () => void;
}

const STATUS_STYLE: Record<PaletteStatus, string> = {
  not_visited: 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]',
  not_answered:
    'border-[var(--semantic-neg)]/50 bg-[var(--semantic-neg-soft)] text-[var(--semantic-neg)]',
  answered: 'border-[var(--semantic-pos)] bg-[var(--semantic-pos)] text-[var(--accent-fg)]',
  marked:
    'border-[var(--semantic-review)]/50 bg-[var(--semantic-review-soft)] text-[var(--semantic-review)]',
  answered_marked:
    'border-[var(--semantic-review)] bg-[var(--semantic-review)] text-white',
};

export function PalettePanel({
  questions,
  responses,
  currentIndex,
  onSelectQuestion,
  onSubmitTest,
}: PalettePanelProps) {
  const counts = {
    answered: 0,
    not_answered: 0,
    marked: 0,
    answered_marked: 0,
    not_visited: 0,
  };

  for (const q of questions) {
    const status = computePaletteStatus(responses[q.id]);
    counts[status] += 1;
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* Status Legend */}
      <div className="mb-3 grid grid-cols-2 gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 font-mono text-[11px] text-[var(--text-secondary)] tabular-nums">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--semantic-pos)]" />
          Answered ({counts.answered})
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-[var(--semantic-neg)] bg-[var(--semantic-neg-soft)]" />
          Not Answered ({counts.not_answered})
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-[var(--semantic-review)] bg-[var(--semantic-review-soft)]" />
          Marked ({counts.marked})
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--semantic-review)]" />
          Ans &amp; Marked ({counts.answered_marked})
        </span>
        <span className="col-span-2 flex items-center gap-2">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)]" />
          Not Visited ({counts.not_visited})
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-5 gap-2 overflow-y-auto py-1 flex-1 min-h-0">
        {questions.map((q, idx) => {
          const status = computePaletteStatus(responses[q.id]);
          const isCurrent = idx === currentIndex;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onSelectQuestion(idx)}
              className={`interactive-control flex min-h-[40px] items-center justify-center rounded-lg border font-mono text-xs font-medium tabular-nums ${
                STATUS_STYLE[status]
              } ${isCurrent ? 'outline-2 outline-offset-1 outline-[var(--text-primary)]' : ''}`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onSubmitTest}
        className="interactive-control mt-3 flex h-11 w-full shrink-0 items-center justify-center rounded-lg bg-[var(--cta-bg)] text-sm font-medium text-[var(--cta-fg)]"
      >
        Finish &amp; Submit Test
      </button>
    </div>
  );
}

export function PaletteDrawer({
  open,
  onClose,
  questions,
  responses,
  currentIndex,
  onSelectQuestion,
  onSubmitTest,
}: PaletteDrawerProps) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/55" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[82dvh] w-full max-w-2xl flex-col rounded-t-2xl border-t border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 pb-safe shadow-[var(--sheet-shadow)]"
        >
          <div className="mb-3 flex items-center justify-between">
            <div>
              <Dialog.Title className="text-sm font-semibold text-[var(--text-primary)]">
                Question Palette
              </Dialog.Title>
              <p className="text-xs text-[var(--text-secondary)]">Select any number to jump</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close palette"
              className="interactive-control flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          <PalettePanel
            questions={questions}
            responses={responses}
            currentIndex={currentIndex}
            onSelectQuestion={(idx) => {
              onSelectQuestion(idx);
              onClose();
            }}
            onSubmitTest={() => {
              onClose();
              onSubmitTest();
            }}
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
