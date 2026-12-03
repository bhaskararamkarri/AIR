import { useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Layers,
  LayoutGrid,
} from 'lucide-react';
import type { Synopsis } from '../../types/database';
import { MarkdownMath } from '../shared/MarkdownMath';

interface SynopsisViewerProps {
  synopsis: Pick<Synopsis, 'markdown_content' | 'trap_lines' | 'revision_capsule'> | null;
}

export function SynopsisViewer({ synopsis }: SynopsisViewerProps) {
  const [trapsOpen, setTrapsOpen] = useState(true);
  const [capsuleMode, setCapsuleMode] = useState<'deck' | 'grid'>('deck');
  const [cardIndex, setCardIndex] = useState(0);

  if (
    !synopsis ||
    (!synopsis.markdown_content &&
      synopsis.trap_lines.length === 0 &&
      synopsis.revision_capsule.length === 0)
  ) {
    return (
      <div className="surface-card rounded-xl p-6 text-center">
        <p className="text-sm font-medium text-[var(--text-primary)]">Synopsis not published yet</p>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Add Markdown and KaTeX notes for this chapter from the Admin Dashboard
        </p>
      </div>
    );
  }

  const capsule = synopsis.revision_capsule;
  const safeIndex = capsule.length > 0 ? Math.min(cardIndex, capsule.length - 1) : 0;

  return (
    <div className="space-y-4">
      {capsule.length > 0 && (
        <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                2-Minute Revision Capsule
              </h2>
              <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                {capsule.length} facts
              </span>
            </div>

            <div className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-0.5">
              <button
                type="button"
                onClick={() => setCapsuleMode('deck')}
                className={`interactive-control inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-[11px] font-medium ${
                  capsuleMode === 'deck'
                    ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                <Layers className="h-3 w-3" strokeWidth={1.5} />
                <span>Deck</span>
              </button>
              <button
                type="button"
                onClick={() => setCapsuleMode('grid')}
                className={`interactive-control inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-[11px] font-medium ${
                  capsuleMode === 'grid'
                    ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                <LayoutGrid className="h-3 w-3" strokeWidth={1.5} />
                <span>All</span>
              </button>
            </div>
          </div>

          {capsuleMode === 'deck' ? (
            <div className="space-y-3">
              <div className="relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 sm:p-5 min-h-[108px] flex items-center">
                <AnimatePresence mode="wait" initial={false}>
                  <m.div
                    key={safeIndex}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="flex w-full items-start gap-3"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--accent-soft)] font-mono text-xs font-medium text-[var(--accent-primary)] tabular-nums">
                      {String(safeIndex + 1).padStart(2, '0')}
                    </span>
                    <MarkdownMath
                      content={capsule[safeIndex]}
                      className="min-w-0 flex-1 text-sm leading-relaxed [&>p]:mb-0"
                    />
                  </m.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                  <div
                    className="h-full rounded-full bg-[var(--accent-primary)] transition-all duration-200"
                    style={{ width: `${Math.round(((safeIndex + 1) / capsule.length) * 100)}%` }}
                  />
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={safeIndex === 0}
                    onClick={() => setCardIndex((i) => Math.max(0, i - 1))}
                    aria-label="Previous capsule fact"
                    className="interactive-control flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] disabled:opacity-35"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                  <span className="min-w-[44px] text-center font-mono text-[11px] text-[var(--text-secondary)] tabular-nums">
                    {safeIndex + 1}/{capsule.length}
                  </span>
                  <button
                    type="button"
                    disabled={safeIndex === capsule.length - 1}
                    onClick={() => setCardIndex((i) => Math.min(capsule.length - 1, i + 1))}
                    aria-label="Next capsule fact"
                    className="interactive-control flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] disabled:opacity-35"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid gap-2 sm:grid-cols-2">
              {capsule.map((item, idx) => (
                <div
                  key={idx}
                  className="tactile-card flex items-start gap-2.5 rounded-xl bg-[var(--bg-canvas)] p-3 text-xs leading-relaxed text-[var(--text-primary)]"
                >
                  <span className="font-mono text-xs font-medium text-[var(--accent-primary)] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <MarkdownMath
                    content={item}
                    className="min-w-0 flex-1 text-xs leading-relaxed [&>p]:mb-0"
                  />
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {synopsis.trap_lines.length > 0 && (
        <section className="surface-card rounded-2xl border-l-2 border-l-[var(--semantic-warn)] overflow-hidden">
          <button
            type="button"
            onClick={() => setTrapsOpen((prev) => !prev)}
            className="flex min-h-[48px] w-full items-center justify-between gap-2 px-4 py-3 text-left"
            aria-expanded={trapsOpen}
          >
            <span className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
              <AlertTriangle
                className="h-4 w-4 shrink-0 text-[var(--semantic-warn)]"
                strokeWidth={1.5}
              />
              <span>Top {synopsis.trap_lines.length} NCERT Trap Lines</span>
            </span>
            <ChevronDown
              className={`h-4 w-4 text-[var(--text-muted)] transition-transform duration-150 ${
                trapsOpen ? 'rotate-180' : ''
              }`}
              strokeWidth={1.5}
            />
          </button>

          {trapsOpen && (
            <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
              {synopsis.trap_lines.map((line, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 px-4 py-3 text-xs leading-relaxed text-[var(--text-primary)]"
                >
                  <span className="font-mono text-xs font-medium text-[var(--semantic-warn)] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <MarkdownMath
                    content={line}
                    className="min-w-0 flex-1 text-xs leading-relaxed [&>p]:mb-0"
                  />
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {synopsis.markdown_content && (
        <article className="surface-card rounded-2xl p-5 sm:p-6">
          <MarkdownMath content={synopsis.markdown_content} />
        </article>
      )}
    </div>
  );
}
