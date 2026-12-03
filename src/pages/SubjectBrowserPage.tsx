import { SubjectIcon } from '../components/portal/SubjectIcon';
import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { MobileShell } from '../components/layout/MobileShell';
import { ErrorBanner } from '../components/shared/ErrorBanner';
import { StudyPicker } from '../components/portal/StudyPicker';
import { useCatalog } from '../lib/catalog';
import { listChapterProgress } from '../lib/api';
import { useAuth } from '../contexts/AuthContext';
import { subjects } from '../lib/catalogModel';
import { SUBJECT_META, type Subject } from '../types/database';

export function SubjectBrowserPage() {
  const raw = useParams().subject;
  const subject = subjects.find((s) => s === raw);
  const [params, setParams] = useSearchParams();
  const { rows, loading, error, retry } = useCatalog();
  const { user } = useAuth();
  const [progress, setProgress] = useState<Record<string, string>>({});
  useEffect(() => {
    let active = true;
    listChapterProgress(user?.id ?? null)
      .then((data) => {
        if (active) setProgress(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [user?.id]);
  const title = subject ? SUBJECT_META[subject].label : 'Study';
  return (
    <MobileShell title="Study" showBack upTo="/subjects/all">
      <div className="study-page">
        {subject && (
          <Link className="study-up" to="/subjects/all">
            ‹ All subjects
          </Link>
        )}
        <h1 className="study-title subject-heading">
          {subject && <SubjectIcon subject={subject} />}
          {title}
        </h1>
        {!subject && raw !== 'all' ? (
          <p>
            Subject unavailable. <Link to="/subjects/all">Browse subjects</Link>
          </p>
        ) : error ? (
          <ErrorBanner message={error} onRetry={retry} />
        ) : loading ? (
          <p role="status">Loading study library…</p>
        ) : (
          <StudyPicker
            rows={rows}
            subject={subject}
            params={params}
            progress={progress}
            change={(q) => {
              const next = new URLSearchParams(params);
              if (q) next.set('q', q);
              else next.delete('q');
              setParams(next, { replace: true });
            }}
            href={(s?: Subject, n?, ch?) =>
              ch ? '/chapter/' + ch.slug : '/subjects/' + (s || 'all') + (n ? '?class=' + n : '')
            }
          />
        )}
      </div>
    </MobileShell>
  );
}
