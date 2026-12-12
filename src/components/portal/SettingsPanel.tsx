import { useState } from 'react';
import {
  Check,
  Crown,
  LogOut,
  RefreshCw,
  RotateCcw,
  Shield,
  Smartphone,
  Sparkles,
  User,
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

const TARGET_YEARS = [2026, 2027, 2028, 2029];

export function SettingsPanel({
  onNotice,
  onError,
  onResetDemo,
}: {
  onNotice: (msg: string) => void;
  onError: (msg: string) => void;
  onResetDemo: () => Promise<void> | void;
}) {
  const { user, profile, isDemoMode, isAdmin, signOut, updateProfile, setDemoRole } = useAuth();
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

  const [displayName, setDisplayName] = useState(profile?.full_name ?? '');
  const [savingName, setSavingName] = useState(false);
  const [savingYear, setSavingYear] = useState(false);
  const [syncingCache, setSyncingCache] = useState(false);

  const targetYear = profile?.target_year ?? 2026;

  const handleSaveName = async () => {
    const trimmed = displayName.trim();
    if (!trimmed || savingName) return;
    setSavingName(true);
    try {
      await updateProfile({ full_name: trimmed });
      onNotice(`Display name updated to ${trimmed}`);
    } catch {
      onError('Could not save display name right now.');
    } finally {
      setSavingName(false);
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

  return (
    <div className="space-y-4">
      {/* Appearance Studio Card */}
      <section className="air-bento-card p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-[var(--text-primary)]">Appearance</h3>
            <p className="text-xs text-[var(--text-muted)]">
              Opentune Liquid Glass themes, accents, typography &amp; translucency
            </p>
          </div>
          <span className="air-glass-pill px-2.5 py-1 text-xs font-bold text-[var(--accent-primary)]">
            {ACCENT_SPECS.find((a) => a.id === accent)?.name ?? 'Crimson'}
          </span>
        </div>

        {/* Theme Mode */}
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
                  {themeNames[mode].replace('Opentune ', '')}
                </button>
              );
            })}
          </div>
        </div>

        {/* 7 Accent Swatches */}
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

        {/* Glass Look & Font Family */}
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

        {/* Text Scale & Motion / Active Recall */}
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
              <p className="text-xs font-semibold text-[var(--text-primary)]">
                Reduce animations
              </p>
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
              onNotice('Appearance restored to Opentune Light & Crimson');
            }}
            className="interactive-control text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--accent-primary)]"
          >
            Reset appearance defaults
          </button>
        </div>
      </section>

      {/* Account Settings & Target Year Card */}
      <section className="air-bento-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--accent-soft)] text-[var(--accent-primary)]">
              <User className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm font-bold text-[var(--text-primary)]">
                  {profile?.full_name || user?.email || user?.phone || 'Guest aspirant'}
                </h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-bold uppercase text-[var(--accent-primary)]">
                  <Crown size={10} /> {userTier}
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                {user?.email || user?.phone || `${profile?.role ?? 'Guest'} account`}
              </p>
            </div>
          </div>

          {user && !isDemoMode && (
            <button
              type="button"
              onClick={signOut}
              className="interactive-control flex h-10 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 text-xs font-semibold text-[var(--text-primary)]"
            >
              <LogOut className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
              <span>Sign out</span>
            </button>
          )}
        </div>

        {(user || isDemoMode) && (
          <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-4">
            <label htmlFor="settings-display-name" className="text-xs font-semibold text-[var(--text-secondary)]">
              Display name
            </label>
            <input
              id="settings-display-name"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Enter your name"
              className="h-9 min-w-[180px] flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-3 text-xs text-[var(--text-primary)]"
            />
            <button
              type="button"
              disabled={savingName || !displayName.trim()}
              onClick={() => void handleSaveName()}
              className="interactive-control h-9 rounded-full px-4 text-xs font-bold disabled:opacity-50"
              style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-fg)' }}
            >
              {savingName ? 'Saving…' : 'Save name'}
            </button>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
          <span className="text-xs font-semibold text-[var(--text-secondary)]">Target exam year</span>
          <div className="flex gap-1.5">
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

      {/* Web App Version & Companion Android APK Card */}
      <section className="air-bento-card p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sparkles size={15} className="text-[var(--accent-primary)]" />
            <h3 className="text-sm font-bold text-[var(--text-primary)]">
              AIR Web · Opentune Liquid Glass
            </h3>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            Synced with native Android 0.2.0 (`dev.air.study`) over shared Supabase backend
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={syncingCache}
            onClick={() => {
              setSyncingCache(true);
              window.dispatchEvent(new CustomEvent('air:refresh'));
              setTimeout(() => {
                setSyncingCache(false);
                onNotice('Web catalog and student profile synced');
              }, 450);
            }}
            className="interactive-control inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 text-xs font-semibold text-[var(--text-primary)]"
          >
            <RefreshCw size={13} className={syncingCache ? 'animate-spin' : ''} />
            <span>{syncingCache ? 'Syncing…' : 'Sync data'}</span>
          </button>
          <span className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-3 text-xs font-medium text-[var(--text-secondary)]">
            <Smartphone size={13} /> Android companion ready
          </span>
        </div>
      </section>
    </div>
  );
}
