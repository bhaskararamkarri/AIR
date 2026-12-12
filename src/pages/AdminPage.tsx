import { useCallback, useEffect, useState } from 'react';
import { m } from 'motion/react';
import {
  BookOpen,
  BookPlus,
  CheckCircle2,
  Crown,
  Database,
  FileJson,
  FileText,
  Flag,
  LayoutGrid,
  Lock,
  Network,
  Shield,
  ShieldAlert,
  Unlock,
  Users,
  XCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { BulkPyqImporter } from '../components/admin/BulkPyqImporter';
import { ChaptersManager } from '../components/admin/ChaptersManager';
import { MindmapUploader } from '../components/admin/MindmapUploader';
import { QuestionBankManager } from '../components/admin/QuestionBankManager';
import { SynopsisUploader } from '../components/admin/SynopsisUploader';
import { MobileShell } from '../components/layout/MobileShell';
import { AvatarBadge } from '../components/shared/AvatarBadge';
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuTrigger,
} from '../components/liquid-glass/glass-dropdown-menu';
import { ErrorBanner } from '../components/shared/ErrorBanner';
import { useAuth } from '../contexts/AuthContext';
import {
  adminListFeatureGates,
  adminListReports,
  adminListUsers,
  adminResolveReport,
  adminSetFeatureGate,
  adminSetUserAccess,
} from '../lib/adminApi';
import { listChaptersWithCounts } from '../lib/api';
import { DEFAULT_GATES, FEATURE_LABELS } from '../lib/featureGates';
import type {
  AdminUserSummary,
  ChapterWithCounts,
  FeatureGateKey,
  QuestionReport,
  SubscriptionTier,
  UserRole,
} from '../types/database';

type AdminSection = 'overview' | 'users' | 'plans' | 'syllabus' | 'qbank' | 'access';
type ChapterEditorTab = 'chapters' | 'synopsis' | 'mindmaps' | 'pyqs' | 'qbank';

const ADMIN_SECTIONS: { id: AdminSection; label: string; icon: typeof LayoutGrid }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'plans', label: 'Plans', icon: Crown },
  { id: 'syllabus', label: 'Syllabus', icon: BookOpen },
  { id: 'qbank', label: 'Q-Bank', icon: Database },
  { id: 'access', label: 'Access', icon: Shield },
];

const CHAPTER_TABS: { id: ChapterEditorTab; label: string; icon: typeof BookPlus }[] = [
  { id: 'chapters', label: 'Chapters', icon: BookPlus },
  { id: 'synopsis', label: 'Synopsis', icon: FileText },
  { id: 'mindmaps', label: 'Mindmaps', icon: Network },
  { id: 'pyqs', label: 'Bulk PYQs', icon: FileJson },
  { id: 'qbank', label: 'Question Bank', icon: Database },
];

const TIERS: SubscriptionTier[] = ['free', 'plus', 'pro'];
const GATE_KEYS: FeatureGateKey[] = ['slides', 'mindmaps', 'full_pyq_mocks', 'unlimited_practice'];

export function AdminPage() {
  const { user, isAdmin, loading: authLoading, isDemoMode, setDemoRole } = useAuth();
  const [section, setSection] = useState<AdminSection>('overview');

  // Syllabus state
  const [selectedId, setSelectedId] = useState('');
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState('');
  const [level, setLevel] = useState('');
  const [publication, setPublication] = useState('');
  const [chapterTab, setChapterTab] = useState<ChapterEditorTab>('chapters');
  const [chapters, setChapters] = useState<ChapterWithCounts[]>([]);

  // Users / Plans / Gates / Reports state
  const [users, setUsers] = useState<AdminUserSummary[]>([]);
  const [userSearch, setUserSearch] = useState('');
  const [selectedUserId, setSelectedUserId] = useState('');
  const [planTier, setPlanTier] = useState<SubscriptionTier>('plus');
  const [planDays, setPlanDays] = useState<number>(30);
  const [planNotes, setPlanNotes] = useState('');
  const [gates, setGates] = useState<Record<FeatureGateKey, SubscriptionTier>>({
    ...DEFAULT_GATES,
  });
  const [reports, setReports] = useState<QuestionReport[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const refreshAll = useCallback(async () => {
    setLoadError(null);
    try {
      const [chapterRows, userRows, gateMap, reportRows] = await Promise.all([
        listChaptersWithCounts({ includeUnpublished: true }),
        adminListUsers().catch(() => [] as AdminUserSummary[]),
        adminListFeatureGates().catch(() => ({ ...DEFAULT_GATES })),
        adminListReports().catch(() => [] as QuestionReport[]),
      ]);
      setChapters(chapterRows);
      setUsers(userRows);
      setGates(gateMap);
      setReports(reportRows);
      if (!selectedUserId && userRows.length > 0) {
        setSelectedUserId(userRows[0].user_id || userRows[0].id);
        setPlanTier(userRows[0].tier);
      }
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Unable to load admin console');
    } finally {
      setLoading(false);
    }
  }, [selectedUserId]);

  useEffect(() => {
    if (isAdmin) {
      void refreshAll();
    } else {
      setLoading(false);
    }
  }, [isAdmin, refreshAll]);

  if (authLoading) {
    return (
      <MobileShell title="Admin Console" showBack>
        <div className="air-bento-card p-6 text-center text-sm text-[var(--text-secondary)]">
          Checking permissions…
        </div>
      </MobileShell>
    );
  }

  if (!isAdmin) {
    return (
      <MobileShell title="Admin Console" showBack>
        <div className="air-bento-card mx-auto max-w-md p-6 text-center space-y-3">
          <ShieldAlert className="mx-auto h-8 w-8 text-[var(--semantic-warn)]" strokeWidth={1.75} />
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            Admin Access Required
          </h2>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            This console is restricted exclusively to accounts with{' '}
            <code className="font-mono">profiles.role = &apos;admin&apos;</code>.
          </p>
          <div className="flex flex-col gap-2 pt-2">
            {isDemoMode && (
              <button
                type="button"
                onClick={() => setDemoRole('admin')}
                className="interactive-control flex h-11 w-full items-center justify-center rounded-full px-4 text-xs font-bold shadow-sm"
                style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-fg)' }}
              >
                Enable Demo Admin Role
              </button>
            )}
            <Link
              to="/profile"
              className="interactive-control flex h-11 w-full items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 text-xs font-semibold text-[var(--text-primary)]"
            >
              Go to Profile / Sign In
            </Link>
          </div>
        </div>
      </MobileShell>
    );
  }

  const selectedChapter = chapters.find((ch) => ch.id === selectedId);
  const scoped = selectedChapter ? [selectedChapter] : [];
  const matches = chapters.filter(
    (ch) =>
      (!subject || ch.subject === subject) &&
      (!level || String(ch.class_level) === level) &&
      (!publication || ch.is_published === (publication === 'published')) &&
      ch.title.toLowerCase().includes(query.toLowerCase()),
  );

  const filteredUsers = users.filter((u) => {
    const q = userSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      (u.full_name ?? '').toLowerCase().includes(q) ||
      (u.email ?? '').toLowerCase().includes(q) ||
      (u.phone ?? '').toLowerCase().includes(q) ||
      u.tier.toLowerCase().includes(q)
    );
  });

  const activeUser = users.find((u) => u.user_id === selectedUserId) ?? users[0] ?? null;
  const openReports = reports.filter((r) => r.status === 'open');
  const paidCount = users.filter((u) => u.tier !== 'free').length;

  const handleAssignPlan = async () => {
    if (!activeUser || saving) return;
    setSaving(true);
    setStatusMsg(null);
    try {
      const expiresAt =
        planTier === 'free' || planDays <= 0
          ? null
          : new Date(Date.now() + planDays * 86_400_000).toISOString();
      await adminSetUserAccess({
        targetUserId: activeUser.user_id || activeUser.id,
        tier: planTier,
        daysValid: planTier === 'free' || planDays <= 0 ? null : planDays,
        expiresAt,
        notes: planNotes.trim() || null,
      });
      await refreshAll();
      setStatusMsg(
        `Updated ${activeUser.full_name || activeUser.email || 'user'} to ${planTier.toUpperCase()}`,
      );
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Unable to save subscription plan');
    } finally {
      setSaving(false);
    }
  };

  const handleSetRole = async (u: AdminUserSummary, role: UserRole) => {
    const uid = u.user_id || u.id;
    if (saving || (user?.id === uid && role !== 'admin')) return;
    setSaving(true);
    setStatusMsg(null);
    try {
      await adminSetUserAccess({
        targetUserId: uid,
        role,
        currentRole: u.role,
        currentSuspended: u.is_suspended,
      });
      await refreshAll();
      setStatusMsg(`Set ${u.full_name || u.email || 'user'} role to ${role}`);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Unable to change user role');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleSuspend = async (u: AdminUserSummary) => {
    const uid = u.user_id || u.id;
    if (saving || user?.id === uid) return;
    setSaving(true);
    setStatusMsg(null);
    try {
      await adminSetUserAccess({
        targetUserId: uid,
        isSuspended: !u.is_suspended,
        currentRole: u.role,
        currentSuspended: u.is_suspended,
      });
      await refreshAll();
      setStatusMsg(
        `${u.full_name || u.email || 'User'} ${!u.is_suspended ? 'paused' : 'restored'}`,
      );
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Unable to toggle user access');
    } finally {
      setSaving(false);
    }
  };

  const handleGateChange = async (key: FeatureGateKey, tier: SubscriptionTier) => {
    setSaving(true);
    setStatusMsg(null);
    try {
      await adminSetFeatureGate(key, tier);
      setGates((prev) => ({ ...prev, [key]: tier }));
      setStatusMsg(`${FEATURE_LABELS[key]} set to ${tier.toUpperCase()} tier`);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Failed to update feature gate');
    } finally {
      setSaving(false);
    }
  };

  return (
    <MobileShell title="Admin Console" showBack onRefresh={refreshAll}>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="study-title !text-2xl sm:!text-3xl">Admin Console</h1>
              <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-extrabold tracking-wider text-[var(--accent-primary)]">
                ADMIN
              </span>
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              Users, plans, syllabus, Q-Bank, and live feature access controls
            </p>
          </div>
        </div>

        {/* 6-Module Scrollable Glass Pill Bar */}
        <nav
          aria-label="Admin Console modules"
          className="air-glass-pill flex gap-1.5 overflow-x-auto p-1.5"
        >
          {ADMIN_SECTIONS.map((mod) => {
            const Icon = mod.icon;
            const active = section === mod.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setSection(mod.id)}
                className={`interactive-control inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold ${
                  active
                    ? 'bg-[var(--cta-bg)] text-[var(--cta-fg)] shadow-sm'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--accent-soft)]/60 hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon size={14} />
                <span>{mod.label}</span>
              </button>
            );
          })}
        </nav>

        {loadError && <ErrorBanner message={loadError} onRetry={refreshAll} />}
        {statusMsg && (
          <p
            role="status"
            className="rounded-2xl border border-[var(--semantic-pos)]/40 bg-[var(--semantic-pos-soft)] p-3 text-xs font-medium text-[var(--semantic-pos)]"
          >
            {statusMsg}
          </p>
        )}

        {/* 1. OVERVIEW */}
        {section === 'overview' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <button
                type="button"
                onClick={() => setSection('users')}
                className="air-bento-card interactive-control p-4 text-left"
              >
                <p className="text-xs text-[var(--text-muted)]">Users</p>
                <p className="mt-1 font-mono text-2xl font-extrabold text-[var(--text-primary)] tabular-nums">
                  {users.length}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-[var(--accent-primary)]">
                  Directory &amp; activity →
                </p>
              </button>

              <button
                type="button"
                onClick={() => setSection('plans')}
                className="air-bento-card interactive-control p-4 text-left"
              >
                <p className="text-xs text-[var(--text-muted)]">Subscriptions</p>
                <p className="mt-1 font-mono text-2xl font-extrabold text-[var(--accent-primary)] tabular-nums">
                  {paidCount}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-[var(--text-secondary)]">
                  Plus / Pro plans →
                </p>
              </button>

              <button
                type="button"
                onClick={() => setSection('syllabus')}
                className="air-bento-card interactive-control p-4 text-left"
              >
                <p className="text-xs text-[var(--text-muted)]">Syllabus</p>
                <p className="mt-1 font-mono text-2xl font-extrabold text-[var(--semantic-pos)] tabular-nums">
                  {chapters.length}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-[var(--text-secondary)]">
                  {chapters.filter((c) => c.is_published).length} published →
                </p>
              </button>

              <button
                type="button"
                onClick={() => setSection('access')}
                className="air-bento-card interactive-control p-4 text-left"
              >
                <p className="text-xs text-[var(--text-muted)]">Reports</p>
                <p className="mt-1 font-mono text-2xl font-extrabold text-[var(--semantic-warn)] tabular-nums">
                  {openReports.length}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-[var(--text-secondary)]">
                  Moderation queue →
                </p>
              </button>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {/* Quick Manage Featured User */}
              <div className="air-bento-card p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-[var(--text-primary)]">Quick manage</h2>
                  <button
                    type="button"
                    onClick={() => setSection('plans')}
                    className="text-xs font-semibold text-[var(--accent-primary)]"
                  >
                    Manage plans →
                  </button>
                </div>
                {activeUser ? (
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 p-3.5 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[var(--text-primary)]">
                        {activeUser.full_name || activeUser.email || 'Student'}
                      </span>
                      <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-bold uppercase text-[var(--accent-primary)]">
                        {activeUser.tier} · {activeUser.role}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)]">
                      {activeUser.email || activeUser.phone || 'No contact'} ·{' '}
                      {activeUser.attempts_count} saved attempts
                    </p>
                  </div>
                ) : (
                  <p className="text-xs text-[var(--text-muted)]">No users loaded yet.</p>
                )}

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setSection('syllabus');
                      setSelectedId('new');
                      setChapterTab('chapters');
                    }}
                    className="interactive-control inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold"
                    style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-fg)' }}
                  >
                    <BookPlus size={14} /> + Add Chapter
                  </button>
                  <button
                    type="button"
                    onClick={() => setSection('syllabus')}
                    className="interactive-control inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    Manage Syllabus
                  </button>
                </div>
              </div>

              {/* Slides & Feature Gate Quick Switch */}
              <div className="air-bento-card p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-[var(--text-primary)]">
                    Slides &amp; Feature Access
                  </h2>
                  <button
                    type="button"
                    onClick={() => setSection('access')}
                    className="text-xs font-semibold text-[var(--accent-primary)]"
                  >
                    All gates →
                  </button>
                </div>
                <div className="space-y-2">
                  {(['slides', 'mindmaps'] as FeatureGateKey[]).map((key) => (
                    <div
                      key={key}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 p-3"
                    >
                      <span className="text-xs font-semibold text-[var(--text-primary)]">
                        {FEATURE_LABELS[key]}
                      </span>
                      <div className="flex gap-1">
                        {TIERS.map((tier) => (
                          <button
                            key={tier}
                            type="button"
                            disabled={saving}
                            onClick={() => void handleGateChange(key, tier)}
                            className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase ${
                              gates[key] === tier
                                ? 'bg-[var(--cta-bg)] text-[var(--cta-fg)]'
                                : 'bg-[var(--bg-card)] text-[var(--text-muted)]'
                            }`}
                          >
                            {tier}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. USERS */}
        {section === 'users' && (
          <section className="space-y-4">
            <label className="study-search">
              <input
                type="search"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Search users by name, email, phone or tier"
                aria-label="Search users"
              />
            </label>
            <div className="study-list">
              {filteredUsers.map((u) => {
                const uid = u.user_id || u.id;
                return (
                <button
                  key={uid}
                  type="button"
                  onClick={() => {
                    setSelectedUserId(uid);
                    setPlanTier(u.tier);
                    setPlanNotes(u.notes ?? '');
                  }}
                  className={`study-row ${
                    selectedUserId === uid ? 'bg-[var(--accent-soft)]/50' : ''
                  }`}
                >
                  <AvatarBadge src={u.avatar_url} name={u.full_name || u.email} size={34} />
                  <span>
                    <strong>
                      {u.full_name || u.email || u.phone || 'Unnamed aspirant'}
                      {u.is_suspended && ' · SUSPENDED'}
                    </strong>
                    <small>
                      {u.email || u.phone || 'No contact'} · {u.role.toUpperCase()} ·{' '}
                      {u.tier.toUpperCase()} · {u.attempts_count ?? u.attempt_count ?? 0} attempts
                    </small>
                  </span>
                  <span className="font-mono text-xs font-bold uppercase text-[var(--accent-primary)]">
                    NEET {u.target_year ?? '—'}
                  </span>
                </button>
              );
              })}
              {!filteredUsers.length && (
                <p className="p-4 text-xs text-[var(--text-muted)]">No matching users found.</p>
              )}
            </div>
          </section>
        )}

        {/* 3. PLANS */}
        {section === 'plans' && (
          <section className="grid gap-4 lg:grid-cols-2">
            <div className="air-bento-card p-5 space-y-4">
              <h2 className="text-sm font-bold text-[var(--text-primary)]">
                Assign Subscription Plan
              </h2>
              <label className="block space-y-1 text-xs">
                <span className="font-semibold text-[var(--text-secondary)]">Student / User</span>
                <select
                  value={activeUser?.user_id ?? ''}
                  onChange={(e) => {
                    const nextU = users.find((u) => u.user_id === e.target.value);
                    setSelectedUserId(e.target.value);
                    if (nextU) {
                      setPlanTier(nextU.tier);
                      setPlanNotes(nextU.notes ?? '');
                    }
                  }}
                  className="h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-3 text-xs text-[var(--text-primary)]"
                >
                  {users.map((u) => (
                    <option key={u.user_id} value={u.user_id}>
                      {u.full_name || u.email || u.user_id} ({u.tier.toUpperCase()})
                    </option>
                  ))}
                </select>
              </label>

              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">Plan tier</span>
                <div className="grid grid-cols-3 gap-2">
                  {TIERS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setPlanTier(t)}
                      className={`h-10 rounded-xl border text-xs font-bold uppercase ${
                        planTier === t
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 text-[var(--text-secondary)]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">Validity</span>
                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { days: 30, label: '30d' },
                    { days: 90, label: '90d' },
                    { days: 365, label: '365d' },
                    { days: 0, label: 'Lifetime' },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setPlanDays(opt.days)}
                      className={`h-9 rounded-xl border text-xs font-semibold ${
                        planDays === opt.days
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 text-[var(--text-secondary)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block space-y-1 text-xs">
                <span className="font-semibold text-[var(--text-secondary)]">Notes (optional)</span>
                <input
                  type="text"
                  value={planNotes}
                  onChange={(e) => setPlanNotes(e.target.value)}
                  placeholder="Receipt ID, batch code, or admin note"
                  className="h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-3 text-xs text-[var(--text-primary)]"
                />
              </label>

              <button
                type="button"
                disabled={saving || !activeUser}
                onClick={() => void handleAssignPlan()}
                className="interactive-control flex h-11 w-full items-center justify-center rounded-full text-xs font-bold disabled:opacity-50"
                style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-fg)' }}
              >
                {saving ? 'Saving plan…' : 'Save Plan Assignment'}
              </button>
            </div>

            <div className="air-bento-card p-5 space-y-3">
              <h2 className="text-sm font-bold text-[var(--text-primary)]">Active Plans</h2>
              <div className="space-y-2">
                {users.map((u) => (
                  <div
                    key={u.user_id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 p-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-[var(--text-primary)]">
                        {u.full_name || u.email || u.user_id}
                      </p>
                      <p className="text-[11px] text-[var(--text-muted)]">
                        {u.expires_at
                          ? `Expires ${new Date(u.expires_at).toLocaleDateString()}`
                          : u.tier === 'free'
                            ? 'Standard free access'
                            : 'Lifetime access'}
                      </p>
                    </div>
                    <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[var(--accent-primary)]">
                      {u.tier}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 4. SYLLABUS (Chapters, Synopsis, Mindmaps, Slides) */}
        {section === 'syllabus' && (
          <div className="space-y-4">
            <h2 className="study-title !text-xl">
              {selectedChapter?.title ?? (selectedId === 'new' ? 'Add chapter' : 'Manage chapters')}
            </h2>
            {!selectedId ? (
              <section className="study-section">
                <div className="study-tools">
                  <button
                    onClick={() => {
                      setSelectedId('new');
                      setChapterTab('chapters');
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
                  <select aria-label="Subject" value={subject} onChange={(e) => setSubject(e.target.value)}>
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
                        setChapterTab('chapters');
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
                {selectedChapter && (
                  <div className="sm:hidden">
                    <GlassDropdownMenu>
                      <GlassDropdownMenuTrigger className="w-full" aria-label="Choose chapter editor">
                        {CHAPTER_TABS.find((tab) => tab.id === chapterTab)?.label}
                      </GlassDropdownMenuTrigger>
                      <GlassDropdownMenuContent>
                        {CHAPTER_TABS.map((tab) => (
                          <GlassDropdownMenuItem key={tab.id} onSelect={() => setChapterTab(tab.id)}>
                            <tab.icon size={16} aria-hidden /> {tab.label}
                          </GlassDropdownMenuItem>
                        ))}
                      </GlassDropdownMenuContent>
                    </GlassDropdownMenu>
                  </div>
                )}
                <div className="surface-card hidden gap-1 rounded-2xl p-1.5 sm:grid sm:grid-cols-5">
                  {CHAPTER_TABS.filter((tab) => selectedChapter || tab.id === 'chapters').map(
                    (tab) => {
                      const Icon = tab.icon;
                      const active = chapterTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setChapterTab(tab.id)}
                          className={`interactive-control relative flex min-h-[42px] items-center justify-center gap-2 rounded-xl px-2 text-xs font-semibold ${
                            active
                              ? 'text-[var(--cta-fg)]'
                              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {active && (
                            <m.span
                              layoutId="admin-cms-tab"
                              transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                              className="absolute inset-0 rounded-xl bg-[var(--cta-bg)]"
                            />
                          )}
                          <Icon className="relative z-10 h-4 w-4 shrink-0" strokeWidth={1.5} />
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    },
                  )}
                </div>

                {loading ? (
                  <div className="air-bento-card p-6 text-center text-sm text-[var(--text-secondary)]">
                    Loading chapters…
                  </div>
                ) : (
                  <>
                    {chapterTab === 'chapters' && (
                      <ChaptersManager key={selectedId} chapters={scoped} onRefresh={refreshAll} />
                    )}
                    {chapterTab === 'synopsis' && (
                      <SynopsisUploader chapters={scoped} onRefresh={refreshAll} />
                    )}
                    {chapterTab === 'mindmaps' && (
                      <MindmapUploader chapters={scoped} onRefresh={refreshAll} />
                    )}
                    {chapterTab === 'pyqs' && (
                      <BulkPyqImporter chapters={scoped} onRefresh={refreshAll} />
                    )}
                    {chapterTab === 'qbank' && (
                      <QuestionBankManager chapters={scoped} onRefresh={refreshAll} />
                    )}
                  </>
                )}
              </>
            )}
          </div>
        )}

        {/* 5. Q-BANK (Global Cross-Chapter Questions & Bulk Importer) */}
        {section === 'qbank' && (
          <div className="space-y-6">
            <BulkPyqImporter chapters={chapters} onRefresh={refreshAll} />
            <QuestionBankManager chapters={chapters} onRefresh={refreshAll} />
          </div>
        )}

        {/* 6. ACCESS CONTROLS & QUESTION REPORTS */}
        {section === 'access' && (
          <div className="space-y-6">
            {/* Feature Gates */}
            <section className="air-bento-card p-5 space-y-3">
              <div>
                <h2 className="text-sm font-bold text-[var(--text-primary)]">
                  Subscription Feature Gates
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Control minimum plan tier across both Android and Web immediately
                </p>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {GATE_KEYS.map((key) => (
                  <div
                    key={key}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 p-3"
                  >
                    <span className="text-xs font-semibold text-[var(--text-primary)]">
                      {FEATURE_LABELS[key]}
                    </span>
                    <div className="flex gap-1">
                      {TIERS.map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          disabled={saving}
                          onClick={() => void handleGateChange(key, tier)}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase ${
                            gates[key] === tier
                              ? 'bg-[var(--cta-bg)] text-[var(--cta-fg)]'
                              : 'bg-[var(--bg-card)] text-[var(--text-muted)]'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* User Role & Account Suspension */}
            <section className="air-bento-card p-5 space-y-3">
              <h2 className="text-sm font-bold text-[var(--text-primary)]">
                User Roles &amp; Account Suspension
              </h2>
              <div className="space-y-2">
                {users.map((u) => {
                  const isSelf = user?.id === u.user_id;
                  return (
                    <div
                      key={u.user_id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 p-3 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[var(--text-primary)]">
                          {u.full_name || u.email || u.user_id}{' '}
                          {isSelf && <span className="text-[var(--accent-primary)]">(You)</span>}
                        </p>
                        <p className="text-[11px] text-[var(--text-muted)]">
                          Role: {u.role.toUpperCase()} · Status:{' '}
                          {u.is_suspended ? 'Paused' : 'Active'}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          disabled={saving || isSelf}
                          onClick={() =>
                            void handleSetRole(u, u.role === 'admin' ? 'student' : 'admin')
                          }
                          className="inline-flex h-8 items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-[11px] font-semibold text-[var(--text-primary)] disabled:opacity-40"
                        >
                          <Shield size={12} />
                          <span>{u.role === 'admin' ? 'Demote to Student' : 'Make Admin'}</span>
                        </button>
                        <button
                          type="button"
                          disabled={saving || isSelf}
                          onClick={() => void handleToggleSuspend(u)}
                          className={`inline-flex h-8 items-center gap-1 rounded-full border px-3 text-[11px] font-semibold disabled:opacity-40 ${
                            u.is_suspended
                              ? 'border-[var(--semantic-pos)]/40 bg-[var(--semantic-pos-soft)] text-[var(--semantic-pos)]'
                              : 'border-[var(--semantic-neg)]/40 bg-[var(--semantic-neg-soft)] text-[var(--semantic-neg)]'
                          }`}
                        >
                          {u.is_suspended ? <Unlock size={12} /> : <Lock size={12} />}
                          <span>{u.is_suspended ? 'Restore Access' : 'Pause Account'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Reported Question Moderation */}
            <section className="air-bento-card p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Flag size={15} className="text-[var(--semantic-warn)]" />
                  <h2 className="text-sm font-bold text-[var(--text-primary)]">
                    Question Reports ({openReports.length} open)
                  </h2>
                </div>
              </div>
              {reports.length === 0 ? (
                <p className="text-xs text-[var(--text-muted)]">No student reports logged yet.</p>
              ) : (
                <div className="space-y-2">
                  {reports.slice(0, 20).map((rep) => (
                    <div
                      key={rep.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 p-3 text-xs"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <p className="font-semibold text-[var(--text-primary)]">
                          {rep.reason.replace(/_/g, ' ')} ·{' '}
                          <span className="uppercase text-[var(--accent-primary)]">
                            {rep.status}
                          </span>
                        </p>
                        {rep.details && (
                          <p className="text-[11px] text-[var(--text-secondary)]">{rep.details}</p>
                        )}
                      </div>
                      {rep.status === 'open' && (
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={async () => {
                              await adminResolveReport(rep.id, 'resolved');
                              await refreshAll();
                            }}
                            className="inline-flex h-8 items-center gap-1 rounded-full bg-[var(--semantic-pos-soft)] px-2.5 text-[11px] font-bold text-[var(--semantic-pos)]"
                          >
                            <CheckCircle2 size={12} /> Resolve
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await adminResolveReport(rep.id, 'dismissed');
                              await refreshAll();
                            }}
                            className="inline-flex h-8 items-center gap-1 rounded-full bg-[var(--bg-card)] px-2.5 text-[11px] font-semibold text-[var(--text-muted)]"
                          >
                            <XCircle size={12} /> Dismiss
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </MobileShell>
  );
}
