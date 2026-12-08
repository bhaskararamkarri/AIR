import { GlassDropdownMenu, GlassDropdownMenuTrigger, GlassDropdownMenuContent, GlassDropdownMenuItem } from '../components/liquid-glass/glass-dropdown-menu';
import { useCallback, useEffect, useState } from 'react';
import { m } from 'motion/react';
import { BookPlus, Database, FileJson, FileText, Network, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MobileShell } from '../components/layout/MobileShell';
import { BulkPyqImporter } from '../components/admin/BulkPyqImporter';
import { ChaptersManager } from '../components/admin/ChaptersManager';
import { MindmapUploader } from '../components/admin/MindmapUploader';
import { QuestionBankManager } from '../components/admin/QuestionBankManager';
import { SynopsisUploader } from '../components/admin/SynopsisUploader';
import { ErrorBanner } from '../components/shared/ErrorBanner';
import { useAuth } from '../contexts/AuthContext';
import { listChaptersWithCounts } from '../lib/api';
import type { ChapterWithCounts } from '../types/database';

type AdminTab = 'chapters' | 'synopsis' | 'mindmaps' | 'pyqs' | 'qbank';

const TABS: { id: AdminTab; label: string; icon: typeof BookPlus }[] = [
  { id: 'chapters', label: 'Chapters', icon: BookPlus },
  { id: 'synopsis', label: 'Synopsis', icon: FileText },
  { id: 'mindmaps', label: 'Mindmaps', icon: Network },
  { id: 'pyqs', label: 'Bulk PYQs', icon: FileJson },
  { id: 'qbank', label: 'Question Bank', icon: Database },
];

export function AdminPage() {
  const { isAdmin, loading: authLoading, isDemoMode, setDemoRole } = useAuth();
  const [selectedId, setSelectedId] = useState('');
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState('');
  const [level, setLevel] = useState('');
  const [publication, setPublication] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('chapters');
  const [chapters, setChapters] = useState<ChapterWithCounts[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const refreshChapters = useCallback(async () => {
    setLoadError(null);
    try {
      const data = await listChaptersWithCounts({ includeUnpublished: true });
      setChapters(data);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Unable to load admin chapters');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAdmin) {
      refreshChapters();
    } else {
      setLoading(false);
    }
  }, [isAdmin, refreshChapters]);

  if (authLoading) {
    return (
      <MobileShell title="Admin Dashboard" showBack>
        <div className="surface-card rounded-xl p-6 text-center text-sm text-[var(--text-secondary)]">
          Checking permissions
        </div>
      </MobileShell>
    );
  }

  if (!isAdmin) {
    return (
      <MobileShell title="Admin Dashboard" showBack>
        <div className="surface-card mx-auto max-w-md rounded-xl p-6 text-center space-y-3">
          <ShieldAlert className="mx-auto h-8 w-8 text-[var(--semantic-warn)]" strokeWidth={1.5} />
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            Admin Access Required
          </h2>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            This CMS is accessible only to accounts with{' '}
            <code className="font-mono">profiles.role = &apos;admin&apos;</code>
          </p>
          <div className="flex flex-col gap-2 pt-2">
            {isDemoMode && (
              <button
                type="button"
                onClick={() => setDemoRole('admin')}
                className="interactive-control flex h-11 w-full items-center justify-center rounded-lg bg-[var(--cta-bg)] px-4 text-xs font-medium text-[var(--cta-fg)]"
              >
                Enable Demo Admin Role
              </button>
            )}
            <Link
              to="/profile"
              className="interactive-control flex h-11 w-full items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 text-xs font-medium text-[var(--text-primary)]"
            >
              Go to Profile / Sign In
            </Link>
          </div>
        </div>
      </MobileShell>
    );
  }

  const selected = chapters.find((ch) => ch.id === selectedId);
  const scoped = selected ? [selected] : [];
  const matches = chapters.filter(
    (ch) =>
      (!subject || ch.subject === subject) &&
      (!level || String(ch.class_level) === level) &&
      (!publication || ch.is_published === (publication === 'published')) &&
      ch.title.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <MobileShell title="Admin CMS" showBack>
      <div className="space-y-4">
        {loadError && <ErrorBanner message={loadError} onRetry={refreshChapters} />}

        <h1 className="study-title">
          {selected?.title ?? (selectedId === 'new' ? 'Add chapter' : 'Manage chapters')}
        </h1>
        {!selectedId ? (
          <section className="study-section">
            <div className="study-tools">
              <button
                onClick={() => {
                  setSelectedId('new');
                  setActiveTab('chapters');
                }}
              >
                Add chapter
              </button>
            </div>
            <label className="study-search">
              <input
                type="search"
                placeholder="Find a chapter"
                aria-label="Find a chapter"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <div className="study-fields">
              <select
                aria-label="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                <option value="">All subjects</option>
                {['physics', 'chemistry', 'botany', 'zoology'].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <select aria-label="Class" value={level} onChange={(e) => setLevel(e.target.value)}>
                <option value="">Both classes</option>
                <option>11</option>
                <option>12</option>
              </select>
              <select
                aria-label="Publication status"
                value={publication}
                onChange={(e) => setPublication(e.target.value)}
              >
                <option value="">All statuses</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
            <div className="study-list">
              {matches.map((ch) => (
                <button
                  className="study-row"
                  key={ch.id}
                  onClick={() => {
                    setSelectedId(ch.id);
                    setActiveTab('chapters');
                  }}
                >
                  <span>
                    <strong>{ch.title}</strong>
                    <small>
                      {ch.subject} · Class {ch.class_level} ·{' '}
                      {ch.is_published ? 'Published' : 'Draft'}
                    </small>
                  </span>
                </button>
              ))}
            </div>
            {!loading && !matches.length && <p>No matching chapters.</p>}
          </section>
        ) : (
          <>
            <button className="study-up" onClick={() => setSelectedId('')}>
              ‹ Chapter directory
            </button>
            {selected && <div className="sm:hidden">
              <GlassDropdownMenu>
                <GlassDropdownMenuTrigger className="w-full" aria-label="Choose chapter editor">
                  {TABS.find(tab => tab.id === activeTab)?.label}
                </GlassDropdownMenuTrigger>
                <GlassDropdownMenuContent>
                  {TABS.map(tab => <GlassDropdownMenuItem key={tab.id} onSelect={() => setActiveTab(tab.id)}>
                    <tab.icon size={16} aria-hidden /> {tab.label}
                  </GlassDropdownMenuItem>)}
                </GlassDropdownMenuContent>
              </GlassDropdownMenu>
            </div>}
            <div className="surface-card hidden gap-1 rounded-xl p-1 sm:grid sm:grid-cols-5">
              {TABS.filter((tab) => selected || tab.id === 'chapters').map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`interactive-control relative flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-2 text-xs font-medium ${
                      active
                        ? 'text-[var(--cta-fg)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {active && (
                      <m.span
                        layoutId="admin-cms-tab"
                        transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                        className="absolute inset-0 rounded-lg bg-[var(--cta-bg)]"
                      />
                    )}
                    <Icon className="relative z-10 h-4 w-4 shrink-0" strokeWidth={1.5} />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {loading ? (
              <div className="surface-card rounded-xl p-6 text-center text-sm text-[var(--text-secondary)]">
                Loading chapters
              </div>
            ) : (
              <>
                {activeTab === 'chapters' && (
                  <ChaptersManager key={selectedId} chapters={scoped} onRefresh={refreshChapters} />
                )}
                {activeTab === 'synopsis' && (
                  <SynopsisUploader chapters={scoped} onRefresh={refreshChapters} />
                )}
                {activeTab === 'mindmaps' && (
                  <MindmapUploader chapters={scoped} onRefresh={refreshChapters} />
                )}
                {activeTab === 'pyqs' && (
                  <BulkPyqImporter chapters={scoped} onRefresh={refreshChapters} />
                )}
                {activeTab === 'qbank' && (
                  <QuestionBankManager chapters={scoped} onRefresh={refreshChapters} />
                )}
              </>
            )}
          </>
        )}
      </div>
    </MobileShell>
  );
}
