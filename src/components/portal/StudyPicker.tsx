import { SubjectIcon } from './SubjectIcon';
import { ChevronRight, Presentation, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { type CatalogChapter, searchCatalog, subjects } from '../../lib/catalogModel';
import { SUBJECT_META, type Subject } from '../../types/database';
import { SubjectTiles } from './SubjectTiles';

export function SearchField({
  value,
  onChange,
  label,
  focus = false,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  focus?: boolean;
}) {
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (focus) input.current?.focus();
  }, [focus]);
  return (
    <label className="study-search">
      <Search size={19} aria-hidden />
      <input
        ref={input}
        type="search"
        aria-label={label}
        placeholder={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
export function StudyPicker({
  rows,
  subject,
  params,
  change,
  href,
  practice = false,
  progress = {},
  showCounts = true,
  pending = false,
}: {
  rows: CatalogChapter[];
  subject?: Subject;
  params: URLSearchParams;
  change: (q: string) => void;
  href: (subject?: Subject, level?: number, chapter?: CatalogChapter) => string;
  showCounts?: boolean;
  pending?: boolean;
  practice?: boolean;
  progress?: Record<string, string>;
}) {
  const q = params.get('q') || '';
  const scope = rows.filter((ch) => !subject || ch.subject === subject);
  const level =
    Number(params.get('class')) === 12
      ? 12
      : Number(params.get('class')) === 11
        ? 11
        : scope.some((ch) => ch.class_level === 11)
          ? 11
          : 12;
  const counts = Object.fromEntries(
    subjects.map((s) => [s, rows.filter((ch) => ch.subject === s).length]),
  );
  const hits = searchCatalog(scope, q).filter((hit) => !practice || hit.kind === 'Chapter');
  const chapters = scope
    .filter((ch) => ch.class_level === level)
    .sort((a, b) => a.chapter_number - b.chapter_number);
  return (
    <>
      <SearchField
        label={
          practice
            ? 'Search practice chapters'
            : subject
              ? 'Search ' + SUBJECT_META[subject].label
              : 'Search chapters and topics'
        }
        value={q}
        onChange={change}
        focus={params.get('focus') === '1'}
      />
      {pending ? (
        <p role="status">Searching…</p>
      ) : q.trim() ? (
        <section className="study-section">
          <h2>Search results</h2>
          <p className="study-muted" role="status">
            {hits.length} matches{subject && ' in ' + SUBJECT_META[subject].label}
          </p>
          <div className="study-tools">
            <button onClick={() => change('')}>Clear search</button>
            {subject && (
              <Link to={href() + (href().includes('?') ? '&' : '?') + 'q=' + encodeURIComponent(q)}>
                Search all subjects
              </Link>
            )}
          </div>
          <div className="study-list">
            {hits.map((hit) => {
              const chapter = practice
                ? scope.find((ch) => '/chapter/' + ch.slug === hit.href)
                : null;
              return (
                <Link
                  className="study-row"
                  key={hit.href}
                  to={chapter ? href(chapter.subject, chapter.class_level, chapter) : hit.href}
                >
                  <span>
                    <strong>{hit.label}</strong>
                    <small>
                      {hit.kind} · {hit.path}
                    </small>
                  </span>
                  <ChevronRight size={16} />
                </Link>
              );
            })}
          </div>
          {!hits.length && <p>No matches for “{q}”. Try a chapter name or a shorter phrase.</p>}
        </section>
      ) : !subject ? (
        <section className="study-section">
          <h2>Subjects</h2>
          <SubjectTiles href={(s) => href(s)} counts={showCounts ? counts : undefined} />
        </section>
      ) : (
        <section className="study-section">
          <nav className="study-tabs" aria-label="School class">
            {[11, 12].map((n) => (
              <Link key={n} aria-current={n === level ? 'page' : undefined} to={href(subject, n)}>
                Class {n} <small>({scope.filter((ch) => ch.class_level === n).length})</small>
              </Link>
            ))}
          </nav>
          <h2>Chapters</h2>
          <div className="study-list">
            {chapters.map((ch) => (
              <Link className="study-row" key={ch.id} to={href(subject, level, ch)}>
                <span className="chapter-num" aria-hidden>
                  {String(ch.chapter_number).padStart(2, '0')}
                </span>
                <span>
                  <strong>{ch.title}</strong>
                  {practice ? (
                    <small>{ch.question_count} questions</small>
                  ) : progress[ch.id] && progress[ch.id] !== 'unread' ? (
                    <small>{progress[ch.id]}</small>
                  ) : !ch.has_slides && !ch.has_synopsis && !ch.question_count && !ch.mindmap_count ? (
                    <small>Material coming soon</small>
                  ) : null}
                </span>
                {!practice && ch.has_slides && <Presentation size={16} role="img" aria-label="Slides available" />}
                {(ch.slug === 'cell-the-unit-of-life' || ch.slug === 'microbes-in-human-welfare') && (
                  <i className="chapter-art" aria-hidden><SubjectIcon subject="cells" /></i>
                )}
                <ChevronRight size={16} />
              </Link>
            ))}
          </div>
          {!chapters.length && (
            <p className="study-muted">
              No {practice ? 'practice questions' : 'published chapters'} in this class yet.
            </p>
          )}
        </section>
      )}
    </>
  );
}
