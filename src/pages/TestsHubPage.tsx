import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CalendarDays, ListChecks } from 'lucide-react';
import { MobileShell } from '../components/layout/MobileShell';
import { ErrorBanner } from '../components/shared/ErrorBanner';
import { StudyPicker } from '../components/portal/StudyPicker';
import { PracticeSetup } from '../components/portal/PracticeSetup';
import { useCatalog } from '../lib/catalog';
import { getChapterWorkspaceData, listQuestionBookmarks } from '../lib/api';
import { useAuth } from '../contexts/AuthContext';
import { type CatalogChapter, paperYears, subjects } from '../lib/catalogModel';
import {
  SUBJECT_META,
  type Subject,
  type Question,
  type QuestionBookmark,
} from '../types/database';

function Setup({ chapter, year }: { chapter: CatalogChapter; year?: number }) {
  const [questions, setQuestions] = useState<Question[]>();
  const [error, setError] = useState('');
  const [version, setVersion] = useState(0);
  useEffect(() => {
    let active = true;
    setError('');
    getChapterWorkspaceData(chapter.slug)
      .then((data) => {
        if (active) setQuestions(data.questions);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Could not load practice questions.');
      });
    return () => {
      active = false;
    };
  }, [chapter.slug, version]);
  if (error) return <ErrorBanner message={error} onRetry={() => setVersion((n) => n + 1)} />;
  return questions ? (
    <PracticeSetup chapter={chapter} questions={questions} year={year} />
  ) : (
    <p role="status">Loading questions…</p>
  );
}

export function TestsHubPage() {
  const [params, setParams] = useSearchParams();
  const { rows, loading, error, retry } = useCatalog();
  const { user } = useAuth();
  const [bookmarks, setBookmarks] = useState<QuestionBookmark[]>([]);
  useEffect(() => {
    let active = true;
    listQuestionBookmarks(user?.id ?? null)
      .then((data) => {
        if (active) setBookmarks(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [user?.id]);
  const kind = params.get('kind');
  const year = Number(params.get('year')) || undefined;
  const subject = subjects.find((s) => s === params.get('subject'));
  const papers = paperYears(rows);
  const paper = papers.find((p) => p.year === year);
  const choices = rows
    .map((ch) => (year ? { ...ch, question_count: ch.years[year] ?? 0 } : ch))
    .filter((ch) => ch.question_count > 0);
  const chapter = choices.find((ch) => ch.id === params.get('chapter'));
  function href(s?: Subject, level?: number, ch?: CatalogChapter) {
    const query = new URLSearchParams({ kind: 'practice' });
    if (year) query.set('year', String(year));
    if (s) query.set('subject', s);
    if (level) query.set('class', String(level));
    if (ch) query.set('chapter', ch.id);
    return '/tests?' + query;
  }
  const title =
    kind === 'papers'
      ? year
        ? 'NEET ' + year
        : 'Previous-year papers'
      : kind === 'practice'
        ? subject
          ? SUBJECT_META[subject].label + ' practice'
          : 'Chapter practice'
        : 'Exams';
  return (
    <MobileShell title="Exams" showBack upTo="/tests">
      <div className="study-page">
        {kind && (
          <Link
            className="study-up"
            to={
              kind === 'papers' && year
                ? '/tests?kind=papers'
                : kind === 'practice' && chapter
                  ? href(subject, chapter.class_level)
                  : kind === 'practice' && subject
                    ? href()
                    : '/tests'
            }
          >
            ‹{' '}
            {kind === 'papers' && year
              ? 'Previous-year papers'
              : kind === 'practice' && subject
                ? 'Chapter practice'
                : 'Exams'}
          </Link>
        )}
        <h1 className="study-title">{title}</h1>
        {error ? (
          <ErrorBanner message={error} onRetry={retry} />
        ) : loading ? (
          <p role="status">Loading exams…</p>
        ) : kind === 'papers' && year ? (
          paper ? (
            <section className="study-section study-list paper-detail">
              <h2>{paper.complete ? 'Timed paper' : 'Partial paper'}</h2>
              <p>
                {paper.complete
                  ? '180 questions · 180 min · +4 / −1'
                  : paper.count + ' available questions'}
              </p>
              <Link
                className="study-primary"
                to={paper.complete ? '/test/full_pyq/' + year : href()}
              >
                {paper.complete ? 'Start timed paper' : 'Practise available questions'}
              </Link>
            </section>
          ) : (
            <p>Paper unavailable.</p>
          )
        ) : kind === 'papers' ? (
          <>
            {[true, false].map((complete) => (
              <section className="study-section" key={String(complete)}>
                <h2>{complete ? 'Timed papers' : 'Partial papers'}</h2>
                <div className="study-list">
                  {papers
                    .filter((p) => p.complete === complete)
                    .map((p) => (
                      <Link
                        className="study-row"
                        key={p.year}
                        to={'/tests?kind=papers&year=' + p.year}
                      >
                        <strong>NEET {p.year}</strong>
                        <small>
                          {complete ? '180 questions' : p.count + ' available questions'}
                        </small>
                        <ArrowRight size={16} />
                      </Link>
                    ))}
                </div>
                {!papers.some((p) => p.complete === complete) && (
                  <p>No papers available in this section.</p>
                )}
              </section>
            ))}
          </>
        ) : kind === 'practice' ? (
          chapter ? (
            <Setup key={chapter.id + '-' + year} chapter={chapter} year={year} />
          ) : (
            <>
              {year && <p className="study-muted">Questions from NEET {year}</p>}
              <StudyPicker
                practice
                rows={choices}
                params={params}
                subject={subject}
                href={href}
                change={(q) => {
                  const next = new URLSearchParams(params);
                  if (q) next.set('q', q);
                  else next.delete('q');
                  setParams(next, { replace: true });
                }}
              />
            </>
          )
        ) : (
          <div className="study-list">
            <Link className="study-row" to="/tests?kind=papers">
              <CalendarDays />
              <span>
                <strong>Previous-year papers</strong>
                <small>Take a timed paper by year</small>
              </span>
              <ArrowRight size={16} />
            </Link>
            <Link className="study-row" to="/tests?kind=practice">
              <ListChecks />
              <span>
                <strong>Chapter practice</strong>
                <small>Practise questions from one chapter</small>
              </span>
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
        {!kind && !!bookmarks.length && (
          <div className="study-tools">
            <Link to="/test/chapter_drill/bookmarks?instant=1">Bookmarks</Link>
            {bookmarks.some((b) => b.source === 'mistake') && (
              <Link to="/test/chapter_drill/mistakes?instant=1">Mistakes</Link>
            )}
          </div>
        )}
      </div>
    </MobileShell>
  );
}
