import * as Dialog from '@radix-ui/react-dialog';
import { Command } from 'cmdk';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import { useCatalog } from '../../lib/catalog';
import { searchCatalog, paperYears } from '../../lib/catalogModel';

export function CommandSpotlight({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { rows, loading, error, retry } = useCatalog(open);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const go = (url: string) => {
    onOpenChange(false);
    setQuery('');
    navigate(url);
  };
  const papers = paperYears(rows).filter((p) =>
    ('neet ' + p.year + ' previous-year paper').includes(query.toLowerCase()),
  );
  const hits = searchCatalog(rows, query);
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/45" />
        <Dialog.Content aria-describedby={undefined} className="study-dialog">
          <Dialog.Title>Search the library</Dialog.Title>
          <Dialog.Close className="dialog-close" aria-label="Close search">
            <X size={20} />
          </Dialog.Close>
          <Command shouldFilter={false}>
            <Command.Input
              aria-label="Search chapters, topics or papers"
              value={query}
              onValueChange={setQuery}
              placeholder="Search chapters, topics or papers"
            />
            <Command.List>
              {error ? (
                <button onClick={retry}>Retry search</button>
              ) : loading ? (
                <p>Loading…</p>
              ) : (
                <>
                  {!query && (
                    <Command.Item value="directory" onSelect={() => go('/subjects/all')}>
                      Browse subjects
                    </Command.Item>
                  )}
                  {hits.map((h) => (
                    <Command.Item key={h.href} value={h.href} onSelect={() => go(h.href)}>
                      <strong>{h.label}</strong>
                      <small>
                        {h.kind} · {h.path}
                      </small>
                    </Command.Item>
                  ))}
                  {!!papers.length && (
                    <Command.Group heading="Exams">
                      {papers.map((p) => (
                        <Command.Item
                          key={p.year}
                          value={'paper' + p.year}
                          onSelect={() => go('/tests?kind=papers&year=' + p.year)}
                        >
                          NEET {p.year} · {p.complete ? 'Timed paper' : 'Partial paper'}
                        </Command.Item>
                      ))}
                    </Command.Group>
                  )}
                  {!hits.length && !papers.length && query && (
                    <p>No matches. Try a shorter phrase.</p>
                  )}
                </>
              )}
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
