import { useCallback, useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from './supabase';
import type { CatalogChapter } from './catalogModel';
import { listSlideChapterIds } from './chapterSlides';

export async function loadCatalog(): Promise<CatalogChapter[]> {
  if (isSupabaseConfigured && supabase) {
    const [{ data, error }, slideIds] = await Promise.all([
      supabase.rpc('get_study_catalog'),
      listSlideChapterIds().catch(() => new Set<string>()),
    ]);
    if (error) throw error;
    return (data ?? []).map((chapter: CatalogChapter) => ({
      ...chapter, has_slides: slideIds.has(chapter.id),
    }));
  }
  if (localStorage.getItem('neet_portal_demo_store_v10')) {
    const [{ buildDemoCatalog }, { loadDemoStore }] = await Promise.all([
      import('./demoCatalog'),
      import('./demoData'),
    ]);
    return buildDemoCatalog(loadDemoStore());
  }
  return (await import('virtual:study-catalog')).default;
}

export function useCatalog(enabled = true) {
  const [rows, setRows] = useState<CatalogChapter[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [version, setVersion] = useState(0);
  const retry = useCallback(() => setVersion((n) => n + 1), []);
  useEffect(() => {
    const onRefresh = () => retry();
    window.addEventListener('air:refresh', onRefresh);
    return () => window.removeEventListener('air:refresh', onRefresh);
  }, [retry]);
  useEffect(() => {
    if (!enabled) return;
    let active = true;
    setLoading(true);
    setError('');
    loadCatalog()
      .then((data) => {
        if (active) setRows(data);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Could not load study materials.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [enabled, version]);
  return { rows, loading, error, retry };
}
