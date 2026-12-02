import { useCallback, useEffect, useState } from 'react';
import { m } from 'motion/react';
import { AlertTriangle, Bookmark, Calendar, ChevronRight, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MobileShell } from '../components/layout/MobileShell';
import { ErrorBanner } from '../components/shared/ErrorBanner';
import { useAuth } from '../contexts/AuthContext';
import {
  listAvailablePyqYears,
  listChaptersWithCounts,
  listQuestionBookmarks,
} from '../lib/api';
import { SUBJECT_META, type ChapterWithCounts, type QuestionBookmark } from '../types/database';

export function TestsHubPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<'full' | 'chapter'>('full');
  const [years, setYears] = useState<{ year: number; count: number }[]>([]);
  const [chapters, setChapters] = useState<ChapterWithCounts[]>([]);
  const [bookmarks, setBookmarks] = useState<QuestionBookmark[]>([]);
  const [instantSolution, setInstantSolution] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const loadHub = useCallback(async () => {
    setLoadError(null);
    try {
      const [pyqYears, chapterRows, savedBookmarks] = await Promise.all([
        listAvailablePyqYears(),
        listChaptersWithCounts(),
        listQuestionBookmarks(user?.id ?? null).catch(() => []),
      ]);
      setYears(pyqYears);
      setChapters(chapterRows.filter((c) => c.question_count > 0));
      setBookmarks(savedBookmarks);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Unable to load mock tests');
    }
  }, [user?.id]);

  useEffect(() => {
    loadHub();
  }, [loadHub]);

  const mistakeCount = bookmarks.filter((b) => b.source === 'mistake').length;

  return (
    <MobileShell title="NTA Mock Tests">
      <div className="space-y-4">
        {loadError && <ErrorBanner message={loadError} onRetry={loadHub} />}

        {/* Revision Queues: Mistake Notebook & Bookmarked Questions */}
        {bookmarks.length > 0 && (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {mistakeCount > 0 && (
              <Link
                to="/test/chapter_drill/mistakes?instant=1"
                className="surface-card interactive-control flex items-center justify-between gap-3 rounded-xl px-4 py-3 hover:border-[var(--border-strong)]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <AlertTriangle
                    className="h-4 w-4 shrink-0 text-[var(--semantic-neg)]"
                    strokeWidth={1.5}
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[var(--text-primary)]">
                      Mistake Notebook Drill
                    </p>
                    <p className="font-mono text-xs text-[var(--text-secondary)] tabular-nums">
                      {mistakeCount} missed PYQs
                    </p>
                  </div>
                </div>
                <ChevronRight
                  className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                  strokeWidth={1.5}
                />
              </Link>
            )}

            <Link
              to="/test/chapter_drill/bookmarks?instant=1"
              className="surface-card interactive-control flex items-center justify-between gap-3 rounded-xl px-4 py-3 hover:border-[var(--border-strong)]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Bookmark
                  className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                  strokeWidth={1.5}
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[var(--text-primary)]">
                    Bookmarked Questions
                  </p>
                  <p className="font-mono text-xs text-[var(--text-secondary)] tabular-nums">
                    {bookmarks.length} saved PYQs
                  </p>
                </div>
              </div>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                strokeWidth={1.5}
              />
            </Link>
          </div>
        )}

        <div className="surface-card grid grid-cols-2 gap-1 rounded-xl p-1">
          <button
            type="button"
            onClick={() => setTab('full')}
            className={`interactive-control relative flex min-h-[40px] items-center justify-center gap-2 rounded-lg text-xs font-medium ${
              tab === 'full'
                ? 'text-[var(--cta-fg)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {tab === 'full' && (
              <m.span
                layoutId="tests-hub-tab"
                transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                className="absolute inset-0 rounded-lg bg-[var(--cta-bg)]"
              />
            )}
            <Calendar className="relative z-10 h-4 w-4" strokeWidth={1.5} />
            <span className="relative z-10">Full PYQ Papers</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('chapter')}
            className={`interactive-control relative flex min-h-[40px] items-center justify-center gap-2 rounded-lg text-xs font-medium ${
              tab === 'chapter'
                ? 'text-[var(--cta-fg)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {tab === 'chapter' && (
              <m.span
                layoutId="tests-hub-tab"
                transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                className="absolute inset-0 rounded-lg bg-[var(--cta-bg)]"
              />
            )}
            <Layers className="relative z-10 h-4 w-4" strokeWidth={1.5} />
            <span className="relative z-10">Chapter Drills</span>
          </button>
        </div>

        {tab === 'full' ? (
          <div className="space-y-3">
            <div className="surface-card rounded-xl px-4 py-3 text-xs text-[var(--text-secondary)] tabular-nums">
              <span className="font-medium text-[var(--text-primary)]">NEET-UG pattern:</span> 180
              compulsory MCQs (Physics 45, Chemistry 45, Botany 45, Zoology 45) · 180 min · +4 / -1
              marking
            </div>

            {years.length === 0 ? (
              <div className="surface-card rounded-xl p-6 text-center text-xs text-[var(--text-secondary)]">
                No year-wise PYQs added yet
              </div>
            ) : (
              <div className="surface-card divide-y divide-[var(--border-subtle)] rounded-xl overflow-hidden">
                {years.map((y) => (
                  <Link
                    key={y.year}
                    to={`/test/full_pyq/${y.year}`}
                    className="interactive-control flex items-center justify-between gap-3 px-4 py-3.5 hover:bg-[var(--bg-elevated)]/60"
                  >
                    <div>
                      <h3 className="text-sm font-medium text-[var(--text-primary)]">
                        NEET-UG {y.year} PYQ Paper
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-[var(--text-secondary)] tabular-nums">
                        {y.count} / 180 questions · 180 min
                      </p>
                    </div>
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                      strokeWidth={1.5}
                    />
                  </Link>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <label className="surface-card flex min-h-[48px] cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-3">
              <div>
                <p className="text-xs font-medium text-[var(--text-primary)]">
                  Instant Solution Practice Toggle
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Show explanation immediately on option selection during chapter drills
                </p>
              </div>
              <input
                type="checkbox"
                checked={instantSolution}
                onChange={(e) => setInstantSolution(e.target.checked)}
                className="h-4 w-4 accent-[var(--accent-primary)]"
              />
            </label>

            {chapters.length === 0 ? (
              <div className="surface-card rounded-xl p-6 text-center text-xs text-[var(--text-secondary)]">
                No chapters with PYQs yet
              </div>
            ) : (
              <div className="surface-card divide-y divide-[var(--border-subtle)] rounded-xl overflow-hidden">
                {chapters.map((ch) => {
                  const meta = SUBJECT_META[ch.subject];
                  return (
                    <Link
                      key={ch.id}
                      to={`/test/chapter_drill/${ch.id}${instantSolution ? '?instant=1' : ''}`}
                      className="interactive-control flex items-center justify-between gap-3 px-4 py-3.5 hover:bg-[var(--bg-elevated)]/60"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: meta.dotColor }}
                          />
                          <span className="font-mono">{meta.code}</span>
                          <span>·</span>
                          <span>{meta.label}</span>
                        </div>
                        <h3 className="truncate text-sm font-medium text-[var(--text-primary)]">
                          {ch.title}
                        </h3>
                        <p className="font-mono text-xs text-[var(--text-secondary)] tabular-nums">
                          {ch.question_count} PYQs · {ch.question_count} min
                        </p>
                      </div>
                      <ChevronRight
                        className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                        strokeWidth={1.5}
                      />
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </MobileShell>
  );
}
