import { SubjectIcon } from '../components/portal/SubjectIcon';
import { SUBJECT_META } from '../types/database';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CalendarDays, ListChecks } from 'lucide-react';
import { MobileShell } from '../components/layout/MobileShell';
import { StudyPicker } from '../components/portal/StudyPicker';
import { useCatalog } from '../lib/catalog';
import { ErrorBanner } from '../components/shared/ErrorBanner';
import { getLastReadChapter } from '../lib/api';
import { useAuth } from '../contexts/AuthContext';
import { lessonHref } from '../lib/catalogModel';

export function HomePage() {
  const [params, setParams] = useSearchParams();
  const searching = !!params.get('q')?.trim();
  const catalog = useCatalog(searching);
  const { user, profile, loading } = useAuth();
  const recent = loading ? null : getLastReadChapter(user?.id);
  return (
    <MobileShell title="Home">
      <div className="study-page">
        <header className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="study-title">Study library</h1>
          {user && profile?.target_year && (
            <Link
              to="/profile"
              className="interactive-control inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent-primary)] tabular-nums hover:border-[var(--border-strong)]"
            >
              NEET {profile.target_year}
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
        {!searching && recent && (
          <section className="study-section">
            <h2>Continue studying</h2>
            <div className="study-list">
              <Link
                className="study-row"
                to={
                  recent.lesson
                    ? lessonHref(recent.slug, recent.lesson, recent.topic)
                    : '/chapter/' + recent.slug
                }
              >
                <SubjectIcon subject={recent.subject} />
                <span>
                  <strong>{recent.title}</strong>
                  <small>{SUBJECT_META[recent.subject]?.label ?? recent.subject}</small>
                </span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </section>
        )}
        {!searching && (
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
        )}
      </div>
    </MobileShell>
  );
}
