import { useEffect, useMemo, useRef } from 'react';
import { BookOpen, CalendarDays } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { GlassSearch, type GlassSearchLayer } from '../liquid-glass/glass-search';
import {
  GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogClose,
} from '../liquid-glass/glass-dialog';
import { useCatalog } from '../../lib/catalog';
import { searchCatalog, paperYears } from '../../lib/catalogModel';

export function CommandSpotlight({ open, onOpenChange }: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { rows, loading, error, retry } = useCatalog(open);
  const field = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const layers = useMemo<GlassSearchLayer[]>(() => [
    {
      value: 'study', label: 'Study', icon: <BookOpen size={18} />,
      search: async (query) => searchCatalog(rows, query).map(hit => ({
        value: hit.href, label: hit.label, description: hit.kind + ' · ' + hit.path,
      })),
    },
    {
      value: 'papers', label: 'Exam papers', icon: <CalendarDays size={18} />,
      items: paperYears(rows).map(paper => ({
        value: '/tests?kind=papers&year=' + paper.year,
        label: 'NEET ' + paper.year, keywords: ['previous-year paper'],
        description: paper.complete ? 'Timed paper' : 'Partial paper',
      })),
    },
  ], [rows]);
  useEffect(() => {
    if (open && !loading) field.current?.querySelector('input')?.focus();
  }, [open, loading]);
  return (
    <GlassDialog open={open} onOpenChange={onOpenChange}>
      <GlassDialogContent className="air-search-dialog" dim={0.4}>
        <div className="air-search-actions">
          <GlassDialogTitle>Search the library</GlassDialogTitle>
          <GlassDialogClose>Close search</GlassDialogClose>
        </div>
        {error ? <button onClick={retry}>Retry search</button> : loading ? <p role="status">Loading…</p> : (
          <div ref={field}>
            <GlassSearch inlineResults layers={layers} label="Search chapters, topics or papers"
              placeholder="Search chapters, topics or papers" className="w-full"
              tempo="quick" empty="No matches. Try a shorter phrase."
              onAction={item => { onOpenChange(false); navigate(item.value); }} />
          </div>
        )}
        <Link className="air-browse-subjects" to="/subjects/all" onClick={() => onOpenChange(false)}>Browse subjects</Link>
      </GlassDialogContent>
    </GlassDialog>
  );
}
