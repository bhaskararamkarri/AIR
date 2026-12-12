import { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Check,
  Crown,
  KeyRound,
  LogOut,
  RefreshCw,
  RotateCcw,
  Shield,
  Smartphone,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  ACCENT_SPECS,
  FONT_CHOICES,
  GLASS_LOOKS,
  TEXT_SCALES,
  THEME_MODES,
  themeNames,
  useTheme,
} from '../../contexts/ThemeContext';
import { useFeatureAccess } from '../../lib/featureGates';
import { resetLocalDemoData } from '../../lib/api';
import type { PrepTrack } from '../../types/database';
import { AvatarBadge } from '../shared/AvatarBadge';
import { AvatarCropModal } from './AvatarCropModal';

const TARGET_YEARS = [2026, 2027, 2028, 2029];
const PREP_TRACKS: { id: PrepTrack; label: string }[] = [
  { id: 'class_11', label: 'Class 11' },
  { id: 'class_12', label: 'Class 12' },
  { id: 'dropper', label: 'Dropper / Repeater' },
];
const DAILY_GOALS = [20, 45, 90, 180];

export function SettingsPanel({
  onNotice,
  onError,
  onResetDemo,
  onCheckUpdates,
}: {
  onNotice: (msg: string) => void;
  onError: (msg: string) => void;
  onResetDemo: () => Promise<void> | void;
  onCheckUpdates?: () => void;
}) {
  const {
    user,
    profile,
    isDemoMode,
    isAdmin,
    googleAvatarUrl,
    resolvedAvatarUrl,
    signOut,
    signOutEverywhere,
    updateProfile,
    uploadAvatar,
    removeAvatar,
    updatePassword,
    sendPasswordReset,
    setDemoRole,
  } = useAuth();
  const {
    theme,
    setTheme,
    accent,
    setAccent,
    glassLook,
    setGlassLook,
    textScale,
    setTextScale,
    fontChoice,
    setFontChoice,
    reduceAnimations,
    setReduceAnimations,
    defaultActiveRecall,
    setDefaultActiveRecall,
    resetAppearance,
  } = useTheme();
  const { userTier } = useFeatureAccess();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const [cropFile, setCropFile] = useState<File | null>(null);
  const [cropOpen, setCropOpen] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const [displayName, setDisplayName] = useState(profile?.full_name ?? '');
  const [bio, setBio] = useState(profile?.bio ?? '');
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingYear, setSavingYear] = useState(false);
  const [syncingCache, setSyncingCache] = useState(false);

  const [passwordOpen, setPasswordOpen] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    setDisplayName(profile?.full_name ?? '');
    setBio(profile?.bio ?? '');
  }, [profile?.full_name, profile?.bio]);

  const targetYear = profile?.target_year ?? 2026;
  const prepTrack = profile?.prep_track ?? '';
  const dailyGoal = profile?.daily_goal ?? 45;
  const hasCustomAvatar = Boolean(profile?.avatar_url?.trim());

  const providers: string[] = Array.isArray(user?.app_metadata?.providers)
    ? (user.app_metadata.providers as string[])
    : user?.app_metadata?.provider
      ? [String(user.app_metadata.provider)]
      : [];

  const handleSaveIdentity = async () => {
    const trimmedName = displayName.trim();
    const trimmedBio = bio.trim();
    if (!trimmedName || savingProfile) return;
    setSavingProfile(true);
    try {
      await updateProfile({ full_name: trimmedName, bio: trimmedBio });
      onNotice('Profile name and study mantra saved');
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Could not save profile details right now.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleTargetYearSave = async (yr: number) => {
    if (savingYear || yr === targetYear) return;
    setSavingYear(true);
    try {
      await updateProfile({ target_year: yr });
      onNotice(`Target NEET year set to ${yr}`);
    } catch {
      onError('Could not save your target year. Select it again to retry.');
    } finally {
      setSavingYear(false);
    }
  };

  const handlePrepTrackSave = async (track: PrepTrack) => {
    if (savingYear || track === prepTrack) return;
    setSavingYear(true);
    try {
      await updateProfile({ prep_track: track });
      onNotice('Preparation track updated');
    } catch {
      onError('Could not save preparation track.');
    } finally {
      setSavingYear(false);
    }
  };

  const handleDailyGoalSave = async (goal: number) => {
    if (savingYear || goal === dailyGoal) return;
    setSavingYear(true);
    try {
      await updateProfile({ daily_goal: goal });
      onNotice(`Daily practice target set to ${goal} questions/day`);
    } catch {
      onError('Could not save daily goal.');
    } finally {
      setSavingYear(false);
    }
  };

  const handleConfirmCroppedAvatar = async (blob: Blob) => {
    setUploadingAvatar(true);
    try {
      await uploadAvatar(blob);
      setCropOpen(false);
      setCropFile(null);
      onNotice('Profile picture updated across AIR Web & Android');
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to upload profile photo.');
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleRemoveCustomAvatar = async () => {
    if (uploadingAvatar) return;
    setUploadingAvatar(true);
    try {
      await removeAvatar();
      onNotice(
        googleAvatarUrl
          ? 'Reverted to your default Google profile picture'
          : 'Custom profile picture removed',
      );
    } catch {
      onError('Could not remove profile picture.');
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleSavePassword = async () => {
    if (newPassword.length < 6 || savingPassword) return;
    setSavingPassword(true);
    try {
      await updatePassword(newPassword);
      setNewPassword('');
      setPasswordOpen(false);
      onNotice('Account password updated cleanly');
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to update password right now.');
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="space-y-4">
      <AvatarCropModal
        file={cropFile}
        open={cropOpen}
        saving={uploadingAvatar}
        onOpenChange={setCropOpen}
        onConfirm={handleConfirmCroppedAvatar}
      />

      {/* Profile Picture & Account Settings Card */}
      <section className="air-bento-card p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <AvatarBadge
              src={resolvedAvatarUrl}
              name={profile?.full_name || user?.email || user?.phone || 'Aspirant'}
              size={60}
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="truncate text-base font-bold text-[var(--text-primary)]">
                  {profile?.full_name || user?.email || user?.phone || 'Guest aspirant'}
                </h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-bold uppercase text-[var(--accent-primary)]">
                  <Crown size={10} /> {userTier}
                </span>
              </div>
              <p className="truncate text-xs text-[var(--text-secondary)]">
                {user?.email || user?.phone || `${profile?.role ?? 'Guest'} account`}
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-[var(--text-muted)]">
                {hasCustomAvatar
                  ? 'Using uploaded profile picture'
                  : googleAvatarUrl
                    ? 'Defaulting to your Google / Gmail picture'
                    : 'No photo uploaded · showing initial'}
              </p>
            </div>
          </div>

          {user && !isDemoMode && (
            <button
              type="button"
              onClick={() => void signOut()}
              className="interactive-control flex h-10 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 text-xs font-semibold text-[var(--text-primary)]"
            >
              <LogOut className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
              <span>Sign out</span>
            </button>
          )}
        </div>

        {(user || isDemoMode) && (
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              aria-label="Upload profile picture file"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                e.target.value = '';
                if (f) {
                  setCropFile(f);
                  setCropOpen(true);
                }
              }}
            />
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="user"
              aria-label="Take profile photo"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                e.target.value = '';
                if (f) {
                  setCropFile(f);
                  setCropOpen(true);
                }
              }}
            />
            <button
              type="button"
              disabled={uploadingAvatar}
              onClick={() => fileInputRef.current?.click()}
              className="interactive-control inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold"
              style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-fg)' }}
            >
              <Upload size={13} />
              <span>{hasCustomAvatar ? 'Change photo' : 'Upload photo'}</span>
            </button>
            <button
              type="button"
              disabled={uploadingAvatar}
              onClick={() => cameraInputRef.current?.click()}
              className="interactive-control inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 text-xs font-semibold text-[var(--text-primary)] sm:hidden"
            >
              <Camera size={13} />
              <span>Take photo</span>
            </button>
            {hasCustomAvatar && (
              <button
                type="button"
                disabled={uploadingAvatar}
                onClick={() => void handleRemoveCustomAvatar()}
                className="interactive-control inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--semantic-neg)]"
              >
                <Trash2 size={13} />
                <span>{googleAvatarUrl ? 'Use Google photo' : 'Remove photo'}</span>
              </button>
            )}
          </div>
        )}

        {(user || isDemoMode) && (
          <div className="space-y-3 border-t border-[var(--border-subtle)] pt-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block space-y-1 text-xs">
                <span className="font-semibold text-[var(--text-secondary)]">Display name</span>
                <input
                  id="settings-display-name"
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Enter your name"
                  className="h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-3 text-xs text-[var(--text-primary)]"
                />
              </label>
              <label className="block space-y-1 text-xs">
                <span className="font-semibold text-[var(--text-secondary)]">
                  Study bio / mantra
                </span>
                <input
                  id="settings-study-bio"
                  type="text"
                  maxLength={80}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="e.g. Consistency beats intensity · 650+"
                  className="h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-3 text-xs text-[var(--text-primary)]"
                />
              </label>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                disabled={savingProfile || !displayName.trim()}
                onClick={() => void handleSaveIdentity()}
                className="interactive-control h-9 rounded-full px-4 text-xs font-bold disabled:opacity-50"
                style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-fg)' }}
              >
                {savingProfile ? 'Saving…' : 'Save profile details'}
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
          <span className="text-xs font-semibold text-[var(--text-secondary)]">Target exam year</span>
          <div className="flex flex-wrap gap-1.5">
            {TARGET_YEARS.map((yr) => (
              <button
                key={yr}
                type="button"
                disabled={(!user && !isDemoMode) || savingYear}
                onClick={() => void handleTargetYearSave(yr)}
                className={`interactive-control min-h-[36px] rounded-full border px-3.5 font-mono text-xs font-semibold tabular-nums disabled:opacity-60 ${
                  targetYear === yr
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 text-[var(--text-secondary)]'
                }`}
              >
                {yr}
              </button>
            ))}
          </div>
        </div>

        {(user || isDemoMode) && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                Preparation track
              </span>
              <div className="flex flex-wrap gap-1.5">
                {PREP_TRACKS.map((tr) => (
                  <button
                    key={tr.id}
                    type="button"
                    disabled={savingYear}
                    onClick={() => void handlePrepTrackSave(tr.id)}
                    className={`interactive-control min-h-[34px] rounded-full border px-3 text-xs font-semibold ${
                      prepTrack === tr.id
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 text-[var(--text-secondary)]'
                    }`}
                  >
                    {tr.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                Daily question goal
              </span>
              <div className="flex flex-wrap gap-1.5">
                {DAILY_GOALS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    disabled={savingYear}
                    onClick={() => void handleDailyGoalSave(g)}
                    className={`interactive-control min-h-[34px] rounded-full border px-3 font-mono text-xs font-semibold tabular-nums ${
                      dailyGoal === g
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 text-[var(--text-secondary)]'
                    }`}
                  >
                    {g} Q
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Linked Account & Password Security */}
        {user && !isDemoMode && (
          <div className="space-y-3 border-t border-[var(--border-subtle)] pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="font-semibold text-[var(--text-secondary)]">Sign-in linked:</span>
                {(providers.length ? providers : ['account']).map((p) => (
                  <span
                    key={p}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[11px] font-bold uppercase text-[var(--text-primary)]"
                  >
                    {p}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setPasswordOpen((v) => !v)}
                  className="interactive-control inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-xs font-semibold text-[var(--text-primary)]"
                >
                  <KeyRound size={12} />
                  <span>{passwordOpen ? 'Hide password' : 'Set / Change password'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void signOutEverywhere()}
                  className="interactive-control inline-flex h-8 items-center gap-1 rounded-full border border-[var(--semantic-neg)]/35 bg-[var(--semantic-neg-soft)] px-3 text-xs font-semibold text-[var(--semantic-neg)]"
                >
                  Sign out all devices
                </button>
              </div>
            </div>

            {passwordOpen && (
              <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 p-3">
                <input
                  type="password"
                  minLength={6}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New password (min 6 characters)"
                  className="h-9 min-w-[180px] flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs text-[var(--text-primary)]"
                />
                <button
                  type="button"
                  disabled={savingPassword || newPassword.length < 6}
                  onClick={() => void handleSavePassword()}
                  className="h-9 rounded-full px-4 text-xs font-bold disabled:opacity-50"
                  style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-fg)' }}
                >
                  {savingPassword ? 'Updating…' : 'Update password'}
                </button>
                {user.email && (
                  <button
                    type="button"
                    onClick={async () => {
                      await sendPasswordReset(user.email!);
                      onNotice(`Password reset link sent to ${user.email}`);
                    }}
                    className="h-9 rounded-full border border-[var(--border-subtle)] px-3 text-xs font-semibold text-[var(--text-secondary)]"
                  >
                    Email reset link
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {isDemoMode && (
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 p-3.5 space-y-3">
            <p className="text-xs font-semibold text-[var(--text-secondary)]">
              Local browser session role
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDemoRole('student')}
                className={`interactive-control min-h-[40px] rounded-xl border text-xs font-semibold ${
                  !isAdmin
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
                }`}
              >
                Student View
              </button>
              <button
                type="button"
                onClick={() => setDemoRole('admin')}
                className={`interactive-control min-h-[40px] rounded-xl border text-xs font-semibold ${
                  isAdmin
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
                }`}
              >
                Admin View
              </button>
            </div>
            <button
              type="button"
              onClick={async () => {
                await resetLocalDemoData();
                await onResetDemo();
                onNotice('Local study store reset to default 79-chapter baseline');
              }}
              className="interactive-control flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
              <span>Reset local data</span>
            </button>
          </div>
        )}

        {isAdmin && (
          <Link
            to="/admin"
            className="interactive-control flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[var(--cta-bg)] px-4 text-sm font-bold text-[var(--cta-fg)] shadow-sm"
          >
            <Shield className="h-4 w-4" strokeWidth={1.75} />
            <span>Open Admin Dashboard</span>
          </Link>
        )}
      </section>

      {/* Appearance Studio Card */}
      <section className="air-bento-card p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-[var(--text-primary)]">Appearance</h3>
            <p className="text-xs text-[var(--text-muted)]">
              Liquid Glass themes, accents, typography &amp; translucency
            </p>
          </div>
          <span className="air-glass-pill px-2.5 py-1 text-xs font-bold text-[var(--accent-primary)]">
            {ACCENT_SPECS.find((a) => a.id === accent)?.name ?? 'Crimson'}
          </span>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-[var(--text-secondary)]">Theme mode</p>
          <div className="grid grid-cols-3 gap-2">
            {THEME_MODES.map((mode) => {
              const active = theme === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setTheme(mode)}
                  className={`interactive-control min-h-[42px] rounded-xl border px-3 text-xs font-semibold ${
                    active
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {themeNames[mode]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-[var(--text-secondary)]">Accent color</p>
          <div className="flex flex-wrap gap-2">
            {ACCENT_SPECS.map((spec) => {
              const selected = accent === spec.id;
              return (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => setAccent(spec.id)}
                  aria-label={`Accent ${spec.name}`}
                  className={`interactive-control flex min-w-[68px] flex-col items-center gap-1.5 rounded-2xl border p-2 text-[11px] font-semibold ${
                    selected
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/45 text-[var(--text-secondary)]'
                  }`}
                >
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 shadow-sm"
                    style={{ backgroundColor: spec.swatch }}
                  >
                    {selected && <Check size={14} className="text-white" strokeWidth={2.5} />}
                  </span>
                  <span>{spec.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[var(--text-secondary)]">Glass look</p>
            <div className="grid grid-cols-3 gap-1.5">
              {GLASS_LOOKS.map((look) => (
                <button
                  key={look.id}
                  type="button"
                  onClick={() => setGlassLook(look.id)}
                  className={`interactive-control min-h-[38px] rounded-xl border text-xs font-semibold ${
                    glassLook === look.id
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 text-[var(--text-secondary)]'
                  }`}
                >
                  {look.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-[var(--text-secondary)]">Font family</p>
            <div className="grid grid-cols-3 gap-1.5">
              {FONT_CHOICES.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFontChoice(f.id)}
                  className={`interactive-control min-h-[38px] rounded-xl border text-xs font-semibold ${
                    fontChoice === f.id
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 text-[var(--text-secondary)]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-[var(--text-secondary)]">Reading text size</p>
          <div className="grid grid-cols-4 gap-1.5">
            {TEXT_SCALES.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setTextScale(sc.id)}
                className={`interactive-control min-h-[38px] rounded-xl border text-xs font-semibold ${
                  textScale === sc.id
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 text-[var(--text-secondary)]'
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 border-t border-[var(--border-subtle)] pt-4">
          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/45 p-3">
            <div>
              <p className="text-xs font-semibold text-[var(--text-primary)]">
                Active recall ON by default
              </p>
              <p className="text-[11px] text-[var(--text-muted)]">
                Auto-mask key bold terms when opening lessons
              </p>
            </div>
            <input
              type="checkbox"
              checked={defaultActiveRecall}
              onChange={(e) => setDefaultActiveRecall(e.target.checked)}
              className="h-4 w-4 accent-[var(--accent-primary)]"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/45 p-3">
            <div>
              <p className="text-xs font-semibold text-[var(--text-primary)]">Reduce animations</p>
              <p className="text-[11px] text-[var(--text-muted)]">
                Minimize springs, transitions and pulse motion
              </p>
            </div>
            <input
              type="checkbox"
              checked={reduceAnimations}
              onChange={(e) => setReduceAnimations(e.target.checked)}
              className="h-4 w-4 accent-[var(--accent-primary)]"
            />
          </label>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => {
              resetAppearance();
              onNotice('Appearance restored to Light & Crimson');
            }}
            className="interactive-control text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--accent-primary)]"
          >
            Reset appearance defaults
          </button>
        </div>
      </section>

      {/* Web App Version & Companion Android APK Card */}
      <section className="air-bento-card p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sparkles size={15} className="text-[var(--accent-primary)]" />
            <h3 className="text-sm font-bold text-[var(--text-primary)]">AIR Web · Liquid Glass</h3>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            Synced with native Android (`dev.air.study`) over shared Supabase backend
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={syncingCache}
            onClick={() => {
              setSyncingCache(true);
              window.dispatchEvent(new CustomEvent('air:refresh'));
              onCheckUpdates?.();
              setTimeout(() => {
                setSyncingCache(false);
                onNotice('Web catalog and student profile synced');
              }, 450);
            }}
            className="interactive-control inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 text-xs font-semibold text-[var(--text-primary)]"
          >
            <RefreshCw size={13} className={syncingCache ? 'animate-spin' : ''} />
            <span>{syncingCache ? 'Syncing…' : 'Sync & Check Updates'}</span>
          </button>
          <a
            href="/downloads/air-latest.apk"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-3 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <Smartphone size={13} /> Download Android APK
          </a>
        </div>
      </section>
    </div>
  );
}
