import { GlassToaster, toast } from '../components/liquid-glass/glass-toast';
import { SubjectIcon } from '../components/portal/SubjectIcon';
import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { MobileShell } from '../components/layout/MobileShell';
import { LessonReader } from '../components/portal/LessonReader';
import { ChapterSlides } from '../components/portal/ChapterSlides';
import { MindmapViewer } from '../components/portal/MindmapViewer';
import { PracticeSetup } from '../components/portal/PracticeSetup';
import { SynopsisViewer } from '../components/portal/SynopsisViewer';
import { ErrorBanner } from '../components/shared/ErrorBanner';
import { useAuth } from '../contexts/AuthContext';
import { FeatureGateLock } from '../components/portal/FeatureGateLock';
import { useFeatureAccess } from '../lib/featureGates';
import {
  getChapterWorkspaceData,
  listChapterProgress,
  recordDailyStudyActivity,
  setChapterProgress,
  setLastReadChapter,
} from '../lib/api';
import { readLessons } from '../lib/outline';
import { SUBJECT_META, type ChapterProgressStatus } from '../types/database';

export function ChapterWorkspacePage() {
  const { slug = '' } = useParams();
  const [params] = useSearchParams();
  const { hash } = useLocation();
  const { user } = useAuth();
  const slidesGate = useFeatureAccess('slides');
  const mindmapsGate = useFeatureAccess('mindmaps');
  const [data, setData] = useState<Awaited<ReturnType<typeof getChapterWorkspaceData>>>();
  const [error, setError] = useState('');
  const [saveError, setSaveError] = useState('');
  const [saving, setSaving] = useState(false);
  const [retry, setRetry] = useState(0);
  const [mastery, setMastery] = useState<ChapterProgressStatus>('unread');
  useEffect(() => {
    let active = true;
    setData(undefined);
    setError('');
    setSaveError('');
    Promise.all([
      getChapterWorkspaceData(slug),
      listChapterProgress(user?.id ?? null).catch(
        () => ({}) as Record<string, ChapterProgressStatus>,
      ),
    ])
      .then(([res, states]) => {
        if (!active) return;
        setData(res);
        setMastery(states[res.chapter?.id ?? ''] ?? 'unread');
        if (res.chapter) void recordDailyStudyActivity(user?.id ?? null, 0).catch(() => {});
      })
      .catch((err) => {
        if (active) setError(err.message || 'Could not open chapter.');
      });
    return () => {
      active = false;
    };
  }, [slug, user?.id, retry]);
  const chapter = data?.chapter;
  const lessons = useMemo(
    () => readLessons(data?.synopsis?.markdown_content ?? '', slug),
    [data, slug],
  );
  const selected = params.get('lesson');
  const viewingSlides = params.get('view') === 'slides';
  useEffect(() => {
    if (!chapter || chapter.slug !== slug || viewingSlides) return;
    const lesson = lessons.find((l) => l.id === selected);
    setLastReadChapter(
      {
        slug,
        title: chapter.title,
        subject: chapter.subject,
        lesson: lesson?.id,
        topic: lesson?.topics.find((t) => '#' + t.id === hash)?.id,
      },
      user?.id,
    );
  }, [chapter, slug, lessons, selected, hash, user?.id, viewingSlides]);
  if (error)
    return (
      <MobileShell title="Study" showBack upTo="/subjects/all">
        <ErrorBanner message={error} onRetry={() => setRetry((n) => n + 1)} />
      </MobileShell>
    );
  if (!data || !chapter || chapter.slug !== slug)
    return (
      <MobileShell title="Study" showBack upTo="/subjects/all">
        {data && !chapter ? (
          <p>
            Chapter unavailable. <Link to="/subjects/all">Browse subjects</Link>
          </p>
        ) : (
          <p role="status">Loading chapter…</p>
        )}
      </MobileShell>
    );
  const parent = '/subjects/' + chapter.subject + '?class=' + chapter.class_level;
  const base = '/chapter/' + slug;
  const fallback = lessons.length
    ? 'contents'
    : data.mindmaps.length || data.synopsis
      ? 'revision'
      : data.questions.length
        ? 'practice'
        : 'contents';
  const tab = params.get('view') || fallback;
  async function changeProgress(next: ChapterProgressStatus) {
    if (!chapter) return;
    const old = mastery;
    setMastery(next);
    setSaving(true);
    setSaveError('');
    try {
      await setChapterProgress(user?.id ?? null, chapter.id, next);
      toast.success('Chapter progress saved');
    } catch {
      setMastery(old);
      setSaveError('Progress could not be saved. Choose a status to retry.');
    } finally {
      setSaving(false);
    }
  }
  return (
    <MobileShell title="Study" showBack upTo={parent}>
      <div className="study-page">
        <GlassToaster gather={false} />
        <Link className="study-up" to={parent}>
          ‹ <SubjectIcon subject={chapter.subject} /> {SUBJECT_META[chapter.subject].label} · Class {chapter.class_level}
        </Link>
        <header>
          <p className="study-muted">Chapter {chapter.chapter_number}</p>
          <h1 className="study-title">{chapter.title}</h1>
        </header>
        <nav className="study-tabs" aria-label="Chapter sections">
          {['contents', 'revision', 'slides', 'practice'].map((key) => (
            <Link
              key={key}
              aria-current={key === tab ? 'page' : undefined}
              to={
                key === 'practice'
                  ? '/tests?kind=practice&subject=' +
                    chapter.subject +
                    '&class=' +
                    chapter.class_level +
                    '&chapter=' +
                    chapter.id
                  : base + '?view=' + key
              }
            >
              {key[0].toUpperCase() + key.slice(1)}
            </Link>
          ))}
        </nav>
        {viewingSlides ? (
          !slidesGate.allowed ? (
            <FeatureGateLock
              feature="slides"
              requiredTier={slidesGate.requiredTier}
              userTier={slidesGate.userTier}
            />
          ) : (
            <ChapterSlides key={chapter.id + ':' + (user?.id ?? '')} chapterId={chapter.id}
              slug={slug} title={chapter.title} subject={chapter.subject}
              userId={user?.id} accent={'var(--' + chapter.subject + '-ink)'} />
          )
        ) : tab === 'practice' ? (
          <PracticeSetup chapter={chapter} questions={data.questions} />
        ) : tab === 'revision' ? (
          <section className="study-section">
            <h2>Revision</h2>
            {data.synopsis && (
              <details className="study-disclosure" name="revision">
                <summary>Revision cards and common mistakes</summary>
                <SynopsisViewer synopsis={{ ...data.synopsis, markdown_content: '' }} />
              </details>
            )}
            {!!data.mindmaps.length && (
              <details className="study-disclosure" name="revision">
                <summary>Mind maps ({data.mindmaps.length})</summary>
                {!mindmapsGate.allowed ? (
                  <FeatureGateLock
                    feature="mindmaps"
                    requiredTier={mindmapsGate.requiredTier}
                    userTier={mindmapsGate.userTier}
                  />
                ) : (
                  <MindmapViewer mindmaps={data.mindmaps} />
                )}
              </details>
            )}
            {!data.synopsis && !data.mindmaps.length && <p>No revision resources yet.</p>}
          </section>
        ) : (
          <LessonReader lessons={lessons} selected={selected} slug={slug} />
        )}
        <label className="study-row study-list">
          Chapter progress
          <select
            value={mastery}
            disabled={saving}
            onChange={(e) => changeProgress(e.target.value as ChapterProgressStatus)}
          >
            {['unread', 'reading', 'revised', 'mastered'].map((v) => (
              <option key={v} value={v}>
                {v[0].toUpperCase() + v.slice(1)}
              </option>
            ))}
          </select>
        </label>
        {saveError && <p role="alert">{saveError}</p>}
      </div>
    </MobileShell>
  );
}
