import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Command } from 'cmdk';
import { BookOpen, Calendar, Layers, Search, Sparkles, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { listAvailablePyqYears, listChaptersWithCounts } from '../../lib/api';
import { SUBJECT_META, type ChapterWithCounts } from '../../types/database';

interface CommandSpotlightProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandSpotlight({ open, onOpenChange }: CommandSpotlightProps) {
  const navigate = useNavigate();
  const [chapters, setChapters] = useState<ChapterWithCounts[]>([]);
  const [years, setYears] = useState<{ year: number; count: number }[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!open || loaded) return;
    Promise.all([
      listChaptersWithCounts().catch(() => []),
      listAvailablePyqYears().catch(() => []),
    ]).then(([chRows, yrRows]) => {
      setChapters(chRows);
      setYears(yrRows);
      setLoaded(true);
    });
  }, [open, loaded]);

  const go = (path: string) => {
    onOpenChange(false);
    navigate(path);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/45 transition-opacity duration-150" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-[12vh] z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-[var(--sheet-shadow)]"
        >
          <Dialog.Title className="sr-only">AIR Spotlight Search</Dialog.Title>
          <Command label="AIR Spotlight Search" className="flex flex-col">
            <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] px-4">
              <Search className="h-4 w-4 shrink-0 text-[var(--text-muted)]" strokeWidth={1.5} />
              <Command.Input
                autoFocus
                placeholder="Search chapters, subjects, or PYQ papers"
                className="h-12 w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Close Spotlight search"
                className="interactive-control flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>

            <Command.List className="max-h-[58vh] overflow-y-auto p-2 space-y-2">
              <Command.Empty className="py-8 text-center text-xs text-[var(--text-secondary)]">
                No matching chapters or mock papers found
              </Command.Empty>

              <Command.Group
                heading="Quick Actions"
                className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:text-[var(--text-muted)]"
              >
                <Command.Item
                  value="Browse All 79 Chapters Search"
                  onSelect={() => go('/subjects/all?focus=1')}
                  className="flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-xs text-[var(--text-primary)] aria-selected:bg-[var(--bg-elevated)]"
                >
                  <span className="flex items-center gap-2.5">
                    <Layers className="h-3.5 w-3.5 text-[var(--accent-primary)]" strokeWidth={1.5} />
                    <span>Browse All 79 NCERT Chapters</span>
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">/subjects/all</span>
                </Command.Item>
                <Command.Item
                  value="Practice Mistake Notebook"
                  onSelect={() => go('/test/chapter_drill/mistakes?instant=1')}
                  className="flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-xs text-[var(--text-primary)] aria-selected:bg-[var(--bg-elevated)]"
                >
                  <span className="flex items-center gap-2.5">
                    <Sparkles className="h-3.5 w-3.5 text-[var(--semantic-warn)]" strokeWidth={1.5} />
                    <span>Open Mistake Notebook Drill</span>
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">Practice</span>
                </Command.Item>
              </Command.Group>

              {years.length > 0 && (
                <Command.Group
                  heading="Full PYQ Papers"
                  className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:text-[var(--text-muted)]"
                >
                  {years.map((y) => (
                    <Command.Item
                      key={y.year}
                      value={`NEET ${y.year} Full PYQ Paper`}
                      onSelect={() => go(`/test/full_pyq/${y.year}`)}
                      className="flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-xs text-[var(--text-primary)] aria-selected:bg-[var(--bg-elevated)]"
                    >
                      <span className="flex items-center gap-2.5">
                        <Calendar className="h-3.5 w-3.5 text-[var(--text-secondary)]" strokeWidth={1.5} />
                        <span>NEET-UG {y.year} Paper</span>
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                        {y.count} Qs
                      </span>
                    </Command.Item>
                  ))}
                </Command.Group>
              )}

              {chapters.length > 0 && (
                <Command.Group
                  heading="NCERT Chapters"
                  className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:text-[var(--text-muted)]"
                >
                  {chapters.map((ch) => {
                    const meta = SUBJECT_META[ch.subject];
                    const code = `${meta.code} ${ch.class_level}.${String(ch.chapter_number).padStart(2, '0')}`;
                    return (
                      <Command.Item
                        key={ch.id}
                        value={`${ch.title} ${meta.label} ${code}`}
                        onSelect={() => go(`/chapter/${ch.slug}`)}
                        className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-xs text-[var(--text-primary)] aria-selected:bg-[var(--bg-elevated)]"
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: meta.dotColor }}
                          />
                          <BookOpen className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" strokeWidth={1.5} />
                          <span className="truncate">{ch.title}</span>
                        </span>
                        <span className="shrink-0 font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                          {code}
                        </span>
                      </Command.Item>
                    );
                  })}
                </Command.Group>
              )}
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
