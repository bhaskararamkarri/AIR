import { ArrowRight, CalendarDays, ListChecks } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { GlassBadge } from '../components/liquid-glass/glass-badge';
import { MobileShell } from '../components/layout/MobileShell';
import { StudyPicker } from '../components/portal/StudyPicker';
import { SubjectIcon } from '../components/portal/SubjectIcon';
import { ErrorBanner } from '../components/shared/ErrorBanner';
import { useAuth } from '../contexts/AuthContext';
import { getLastReadChapter, lastReadHref } from '../lib/api';
import { useCatalog } from '../lib/catalog';
import { SUBJECT_META } from '../types/database';

export function HomePage() {
  const [params, setParams] = useSearchParams();
  const searching = !!params.get('q')?.trim();
  const catalog = useCatalog(true);
  const { user, profile, loading } = useAuth();
  const recent = loading ? null : getLastReadChapter(user?.id);

  return (
    <MobileShell title="Home" editorialGreeting onRefresh={catalog.retry}>
      <div className="study-page">
        <header className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <h2 className="study-title !text-xl sm:!text-2xl">Study library</h2>
          {user && profile?.target_year && (
            <Link
              to="/profile"
              className="interactive-control air-glass-pill inline-flex items-center px-3 py-1 font-mono text-xs font-semibold text-[var(--accent-primary)] tabular-nums hover:border-[var(--border-strong)]"
            >
              <GlassBadge speed={0}>{'NEET ' + profile.target_year}</GlassBadge>
            </Link>
          )}
        </header>

        <StudyPicker
          rows={catalog.rows}
          showCounts={false}
          pending={searching && catalog.loading}
          params={params}
          change={(q) => setParams(q ? { q } : {}, { replace: true })}
          href={(subject, level, ch) =>
            ch
              ? '/chapter/' + ch.slug
              : '/subjects/' + (subject ?? 'all') + (level ? '?class=' + level : '')
          }
        />

        {searching && catalog.error && (
          <ErrorBanner message={catalog.error} onRetry={catalog.retry} />
        )}

        {!searching && (
          <div className={`grid gap-5 ${recent ? 'md:grid-cols-2 md:items-start' : ''}`}>
            {recent && (
              <section className="study-section">
                <h2>Continue studying</h2>
                <div className="study-list">
                  <Link className="study-row" to={lastReadHref(recent)}>
                    <SubjectIcon subject={recent.subject} />
                    <span>
                      <strong>{recent.title}</strong>
                      <small>
                        {SUBJECT_META[recent.subject]?.label ?? recent.subject}
                        {recent.slide && ' · Slide ' + recent.slide}
                      </small>
                    </span>
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </section>
            )}

            <section className="study-section">
              <h2>Exams</h2>
              <div className="study-list">
                <Link className="study-row" to="/tests?kind=papers">
                  <CalendarDays />
                  <span>
                    <strong>Previous-year papers</strong>
                    <small>Choose a paper by year</small>
                  </span>
                  <ArrowRight size={18} />
                </Link>
                <Link className="study-row" to="/tests?kind=practice">
                  <ListChecks />
                  <span>
                    <strong>Chapter practice</strong>
                    <small>Practise questions from one chapter</small>
                  </span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </section>
          </div>
        )}
      </div>
    </MobileShell>
  );
}
