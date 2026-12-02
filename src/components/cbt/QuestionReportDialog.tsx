import { useState, type FormEvent } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Check, Flag, X } from 'lucide-react';
import type { QuestionReportReason } from '../../types/database';

interface QuestionReportDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (reason: QuestionReportReason, details: string) => Promise<void>;
}

const REASONS: { value: QuestionReportReason; label: string }[] = [
  { value: 'wrong_answer', label: 'Wrong Answer Key' },
  { value: 'typo_or_formula', label: 'Typo / Broken Math Formula' },
  { value: 'out_of_syllabus', label: 'Out of Current NMC Syllabus' },
  { value: 'diagram_missing', label: 'Missing / Unclear Diagram' },
  { value: 'other', label: 'Other Issue' },
];

export function QuestionReportDialog({ open, onClose, onSubmit }: QuestionReportDialogProps) {
  const [reason, setReason] = useState<QuestionReportReason>('wrong_answer');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit(reason, details);
      setDone(true);
      setDetails('');
      window.setTimeout(() => {
        setDone(false);
        onClose();
      }, 900);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not submit report');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/55" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 space-y-4 shadow-[var(--sheet-shadow)]"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Flag className="h-4 w-4 text-[var(--semantic-warn)]" strokeWidth={1.5} />
              <Dialog.Title className="text-sm font-semibold text-[var(--text-primary)]">
                Report Question Issue
              </Dialog.Title>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close report dialog"
              className="interactive-control flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          {done ? (
            <div className="flex items-center gap-2 rounded-lg border border-[var(--semantic-pos)]/40 bg-[var(--semantic-pos-soft)] p-3 text-xs text-[var(--semantic-pos)]">
              <Check className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              <span>Report logged for admin review</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <label className="block space-y-1 text-xs font-medium">
                <span className="text-[var(--text-secondary)]">Issue Type</span>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value as QuestionReportReason)}
                  className="h-11 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)]"
                >
                  {REASONS.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1 text-xs font-medium">
                <span className="text-[var(--text-secondary)]">Details (optional)</span>
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="NCERT page or expected answer"
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-xs text-[var(--text-primary)]"
                />
              </label>

              {error && <p className="text-xs text-[var(--semantic-neg)]">{error}</p>}

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="interactive-control h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 text-xs font-medium text-[var(--text-secondary)]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="interactive-control h-10 rounded-lg bg-[var(--cta-bg)] px-4 text-xs font-medium text-[var(--cta-fg)] disabled:opacity-45"
                >
                  {submitting ? 'Sending...' : 'Submit Report'}
                </button>
              </div>
            </form>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
