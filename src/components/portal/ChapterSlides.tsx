import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import type { Subject } from '../../types/database';
import { getChapterSlide, slidePdfUrl } from '../../lib/chapterSlides';
import { supabase } from '../../lib/supabase';
import { setLastReadChapter } from '../../lib/api';
import { getStoredSlidePage, saveSlidePage } from '../../lib/slideProgress';

const SlideViewer = lazy(() => import('./SlideViewer'));

export interface ChapterSlidesProps {
  chapterId: string;
  slug: string;
  title: string;
  subject: Subject;
  userId?: string;
  accent: string;
}

interface ChapterSlideRow {
  path: string;
  page_count?: number | null;
  allow_download?: boolean | null;
}

type LoadState =
  | { status: 'loading' }
  | { status: 'empty' }
  | { status: 'error'; message: string }
  | {
      status: 'ready';
      url: string;
      path: string;
      pageCount: number | null;
      allowDownload: boolean;
      accessToken?: string;
      initialPage: number;
    };

async function getOptionalAccessToken(): Promise<string | undefined> {
  if (!supabase) return undefined;
  try {
    const { data } = await supabase.auth.getSession();
    return data?.session?.access_token ?? undefined;
  } catch {
    return undefined;
  }
}

function SlidesSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading chapter slides"
      className="w-full rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="h-5 w-44 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
        <div className="flex items-center gap-2">
          <div className="h-8 w-20 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
          <div className="h-8 w-20 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
      <div className="aspect-[16/10] w-full animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800/70" />
    </div>
  );
}

export function ChapterSlides({
  chapterId,
  slug,
  title,
  subject,
  userId,
  accent,
}: ChapterSlidesProps) {
  const [state, setState] = useState<LoadState>({ status: 'loading' });
  const [retryCount, setRetryCount] = useState(0);

  const latestRef = useRef({
    chapterId,
    slug,
    title,
    subject,
    userId,
    state,
  });
  latestRef.current = { chapterId, slug, title, subject, userId, state };

  useEffect(() => {
    let cancelled = false;
    const abortController = new AbortController();

    setState({ status: 'loading' });

    async function load() {
      try {
        const [rowResult, accessToken] = await Promise.all([
          getChapterSlide(chapterId),
          getOptionalAccessToken(),
        ]);

        if (cancelled || abortController.signal.aborted) {
          return;
        }

        const row = rowResult as ChapterSlideRow | null | undefined;
        const url = row?.path ? slidePdfUrl(chapterId, row.path) : '';

        if (!row || !row.path || !url) {
          setState({ status: 'empty' });
          return;
        }

        const initialPage = getStoredSlidePage(
          chapterId,
          userId,
          row.path,
          row.page_count
        );

        setState({
          status: 'ready',
          url,
          path: row.path,
          pageCount: row.page_count ?? null,
          allowDownload: Boolean(row.allow_download),
          accessToken,
          initialPage,
        });

        const current = latestRef.current;
        try {
          await Promise.resolve(
            setLastReadChapter(
              {
                slug: current.slug,
                title: current.title,
                subject: current.subject,
                slide: initialPage,
              },
              current.userId
            )
          );
        } catch {
          // Non-fatal: last-read persistence failure should not block viewing.
        }
      } catch (err) {
        if (cancelled || abortController.signal.aborted) {
          return;
        }
        const message =
          err instanceof Error && err.message
            ? err.message
            : 'Unable to load slides for this chapter.';
        setState({ status: 'error', message });
      }
    }

    void load();

    return () => {
      cancelled = true;
      abortController.abort();
    };
  }, [chapterId, userId, retryCount]);

  const handlePageChange = useCallback((page: number) => {
    const current = latestRef.current;
    if (current.state.status !== 'ready') {
      return;
    }

    const clamped = saveSlidePage(
      current.chapterId,
      page,
      current.userId,
      current.state.path,
      current.state.pageCount
    );

    try {
      void Promise.resolve(
        setLastReadChapter(
          {
            slug: current.slug,
            title: current.title,
            subject: current.subject,
            slide: clamped,
          },
          current.userId
        )
      ).catch(() => {});
    } catch {
      // Non-fatal
    }
  }, []);

  const handleRetry = useCallback(() => {
    setRetryCount((count) => count + 1);
  }, []);

  if (state.status === 'loading') {
    return <SlidesSkeleton />;
  }

  if (state.status === 'error') {
    return (
      <div
        role="alert"
        className="flex flex-col items-center justify-center gap-3 rounded-xl border border-red-200 bg-red-50/70 p-8 text-center dark:border-red-900/50 dark:bg-red-950/30"
      >
        <p className="text-sm font-medium text-red-700 dark:text-red-300">
          {state.message}
        </p>
        <button
          type="button"
          onClick={handleRetry}
          style={{ backgroundColor: accent }}
          className="rounded-lg px-4 py-2 text-sm font-medium text-white shadow-sm transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2"
        >
          Retry
        </button>
      </div>
    );
  }

  if (state.status === 'empty') {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-10 text-center dark:border-slate-700 dark:bg-slate-900/40">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Slides for this chapter are coming soon.
        </p>
      </div>
    );
  }

  return (
    <Suspense fallback={<SlidesSkeleton />}>
      <SlideViewer
        key={`${chapterId}:${state.url}`}
        url={state.url}
        title={title}
        initialPage={state.initialPage}
        onPageChange={handlePageChange}
        allowDownload={state.allowDownload}
        accessToken={state.accessToken}
        accent={accent}
      />
    </Suspense>
  );
}
