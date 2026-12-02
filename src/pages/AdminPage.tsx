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
          <ShieldAlert
            className="mx-auto h-8 w-8 text-[var(--semantic-warn)]"
            strokeWidth={1.5}
          />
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

  return (
    <MobileShell title="Admin CMS" showBack>
      <div className="space-y-4">
        {loadError && <ErrorBanner message={loadError} onRetry={refreshChapters} />}

        <div className="surface-card grid grid-cols-2 gap-1 rounded-xl p-1 sm:grid-cols-5">
          {TABS.map((tab) => {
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
              <ChaptersManager chapters={chapters} onRefresh={refreshChapters} />
            )}
            {activeTab === 'synopsis' && (
              <SynopsisUploader chapters={chapters} onRefresh={refreshChapters} />
            )}
            {activeTab === 'mindmaps' && (
              <MindmapUploader chapters={chapters} onRefresh={refreshChapters} />
            )}
            {activeTab === 'pyqs' && (
              <BulkPyqImporter chapters={chapters} onRefresh={refreshChapters} />
            )}
            {activeTab === 'qbank' && (
              <QuestionBankManager chapters={chapters} onRefresh={refreshChapters} />
            )}
          </>
        )}
      </div>
    </MobileShell>
  );
}
