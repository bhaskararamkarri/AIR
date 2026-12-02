import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { m } from 'motion/react';
import { ChevronRight, Search } from 'lucide-react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { MobileShell } from '../components/layout/MobileShell';
import { ErrorBanner } from '../components/shared/ErrorBanner';
import { useAuth } from '../contexts/AuthContext';
import { listChapterProgress, listChaptersWithCounts, listTestAttempts } from '../lib/api';
import {
  SUBJECT_META,
  type ChapterProgressStatus,
  type ChapterWithCounts,
  type Subject,
} from '../types/database';

type SubjectTab = 'all' | Subject;
const SUBJECTS: Subject[] = ['physics', 'chemistry', 'botany', 'zoology'];
const SUBJECT_TABS: SubjectTab[] = ['all', ...SUBJECTS];

const PROGRESS_LABELS: Record<ChapterProgressStatus, string> = {
  unread: 'Unread',
  reading: 'Reading',
  revised: 'Revised',
  mastered: 'Mastered',
};

export function SubjectBrowserPage() {
  const { subject: rawSubject } = useParams<{ subject: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const activeSubject: SubjectTab = SUBJECT_TABS.includes(rawSubject as SubjectTab)
    ? (rawSubject as SubjectTab)
    : 'botany';

  const [chapters, setChapters] = useState<ChapterWithCounts[]>([]);
  const [progressMap, setProgressMap] = useState<Record<string, ChapterProgressStatus>>({});
  const [drillCounts, setDrillCounts] = useState<Map<string, number>>(() => new Map());
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [classFilter, setClassFilter] = useState<'all' | 11 | 12>('all');
  const [readyOnly, setReadyOnly] = useState(false);
  const [search, setSearch] = useState('');

  const loadSubjects = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const [rows, progress, attempts] = await Promise.all([
        listChaptersWithCounts(activeSubject === 'all' ? undefined : { subject: activeSubject }),
        listChapterProgress(user?.id ?? null).catch(() => ({})),
        listTestAttempts(user?.id ?? null, 100).catch(() => []),
      ]);
      const counts = new Map<string, number>();
      for (const a of attempts) {
        if (a.mode === 'chapter_drill' && a.reference_id) {
          counts.set(a.reference_id, (counts.get(a.reference_id) ?? 0) + 1);
        }
      }
      setChapters(rows);
      setProgressMap(progress);
      setDrillCounts(counts);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Unable to load syllabus chapters');
    } finally {
      setLoading(false);
    }
  }, [activeSubject, user?.id]);

  useEffect(() => {
    loadSubjects();
  }, [loadSubjects]);

  useEffect(() => {
    if (searchParams.get('focus') === '1') {
      searchInputRef.current?.focus();
    }
  }, [searchParams]);

  const readyCount = useMemo(
    () =>
      chapters.filter((ch) => ch.has_synopsis || ch.mindmap_count > 0 || ch.question_count > 0)
        .length,
    [chapters],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return chapters.filter((ch) => {
      if (classFilter !== 'all' && ch.class_level !== classFilter) return false;
      if (readyOnly && !ch.has_synopsis && ch.mindmap_count === 0 && ch.question_count === 0) {
        return false;
      }
      if (q) {
        const subLabel = SUBJECT_META[ch.subject].label.toLowerCase();
        const code = `${SUBJECT_META[ch.subject].code} ${ch.class_level}.${ch.chapter_number}`.toLowerCase();
        if (!ch.title.toLowerCase().includes(q) && !subLabel.includes(q) && !code.includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [chapters, classFilter, readyOnly, search]);

  const pageTitle =
    activeSubject === 'all'
      ? `All Subjects (${chapters.length})`
      : `${SUBJECT_META[activeSubject].label} (${chapters.length})`;

  const searchPlaceholder =
    activeSubject === 'all'
      ? 'Search all 79 NCERT chapters'
      : `Search ${SUBJECT_META[activeSubject].label} chapters`;

  return (
    <MobileShell title={pageTitle} showBack>
      <div className="space-y-4">
        {loadError && <ErrorBanner message={loadError} onRetry={loadSubjects} />}

        {/* Subject Switcher */}
        <div
          role="tablist"
          aria-label="Subject switcher"
          className="surface-card grid grid-cols-5 gap-1 rounded-xl p-1"
        >
          {SUBJECT_TABS.map((sub) => {
            const active = sub === activeSubject;
            const label = sub === 'all' ? 'ALL' : SUBJECT_META[sub].short;
            return (
              <button
                key={sub}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => navigate(`/subjects/${sub}`)}
                className={`interactive-control relative min-h-[40px] rounded-lg text-xs font-medium ${
                  active
                    ? 'text-[var(--cta-fg)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <m.span
                    layoutId="subject-tab-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    className="absolute inset-0 rounded-lg bg-[var(--cta-bg)]"
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>

        {/* Search + Class & Ready Filters */}
        <div className="space-y-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              strokeWidth={1.5}
            />
            <input
              ref={searchInputRef}
              type="search"
              aria-label={searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={searchPlaceholder}
              className="h-11 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] pl-10 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(['all', 11, 12] as const).map((lvl) => (
              <button
                key={String(lvl)}
                type="button"
                onClick={() => setClassFilter(lvl)}
                className={`interactive-control min-h-[40px] rounded-lg border px-3 text-xs font-medium ${
                  classFilter === lvl
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
                }`}
              >
                {lvl === 'all' ? 'All Classes' : `Class ${lvl}`}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setReadyOnly((prev) => !prev)}
              aria-pressed={readyOnly}
              className={`interactive-control min-h-[40px] rounded-lg border px-3 text-xs font-medium tabular-nums ${
                readyOnly
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
              }`}
            >
              Ready Only ({readyCount})
            </button>
          </div>
        </div>

        {/* Chapter List */}
        {loading ? (
          <div className="surface-card rounded-xl p-6 text-center text-sm text-[var(--text-secondary)]">
            Loading chapters
          </div>
        ) : filtered.length === 0 ? (
          <div className="surface-card rounded-xl p-6 text-center space-y-1">
            <p className="text-sm font-medium text-[var(--text-primary)]">
              No matching chapters found
            </p>
            <p className="text-xs text-[var(--text-secondary)]">
              Clear your search or filter to view all syllabus chapters
            </p>
          </div>
        ) : (
          <div className="surface-card divide-y divide-[var(--border-subtle)] rounded-xl overflow-hidden">
            {filtered.map((ch) => {
              const hasAnyContent =
                ch.has_synopsis || ch.mindmap_count > 0 || ch.question_count > 0;
              const code = `${SUBJECT_META[ch.subject].code} ${ch.class_level}.${String(ch.chapter_number).padStart(2, '0')}`;
              const status = progressMap[ch.id] ?? 'unread';
              const drillCount = drillCounts.get(ch.id) ?? 0;
              return (
                <Link
                  key={ch.id}
                  to={`/chapter/${ch.slug}`}
                  className="chapter-card interactive-control flex items-center justify-between gap-3 px-4 py-3.5 hover:bg-[var(--bg-elevated)]/60"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)] tabular-nums">
                      <span>{code}</span>
                      <span>·</span>
                      <span>Class {ch.class_level}</span>
                      {drillCount > 0 && (
                        <>
                          <span>·</span>
                          <span className="font-medium text-[var(--accent-primary)]">
                            {drillCount} {drillCount === 1 ? 'attempt' : 'attempts'}
                          </span>
                        </>
                      )}
                      {status !== 'unread' && (
                        <>
                          <span>·</span>
                          <span
                            className={
                              status === 'mastered'
                                ? 'text-[var(--semantic-pos)] font-medium'
                                : status === 'revised'
                                  ? 'text-[var(--accent-primary)] font-medium'
                                  : 'text-[var(--semantic-warn)] font-medium'
                            }
                          >
                            {PROGRESS_LABELS[status]}
                          </span>
                        </>
                      )}
                    </div>
                    <h2 className="text-sm font-medium leading-snug text-[var(--text-primary)]">
                      {ch.title}
                    </h2>
                    <p className="font-mono text-xs text-[var(--text-secondary)] tabular-nums">
                      {hasAnyContent
                        ? [
                            ch.has_synopsis ? 'Synopsis' : null,
                            ch.mindmap_count > 0 ? `Mindmap (${ch.mindmap_count})` : null,
                            ch.question_count > 0 ? `${ch.question_count} PYQs` : null,
                          ]
                            .filter(Boolean)
                            .join(' · ')
                        : 'Pending upload'}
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
    </MobileShell>
  );
}
