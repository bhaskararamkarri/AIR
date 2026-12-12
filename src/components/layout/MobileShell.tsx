import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  Flame,
  LogOut,
  Moon,
  Search,
  Settings,
  Shield,
  Sparkles,
  Star,
  Sun,
  Target,
  User,
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
  GlassMenuTrigger,
} from '../liquid-glass/glass-menu';
import { useAuth } from '../../contexts/AuthContext';
import { THEME_MODES, themeNames, useTheme } from '../../contexts/ThemeContext';
import { listStudyActivityDates, listTestAttempts } from '../../lib/api';
import { computeStreakMetrics } from '../../lib/analytics';
import { AirBrandMark, AirLogoRefreshPill } from '../shared/AirBrandMark';
import { AvatarBadge } from '../shared/AvatarBadge';
import { ADMIN_NAV_ITEM, BottomNav, PRIMARY_NAV_ITEMS } from './BottomNav';

const CommandSpotlight = lazy(() =>
  import('./CommandSpotlight').then((module) => ({ default: module.CommandSpotlight })),
);

function timeOfDayGreeting(hour: number): string {
  if (hour >= 4 && hour < 12) return 'Good morning';
  if (hour >= 12 && hour < 17) return 'Good afternoon';
  if (hour >= 17 && hour < 21) return 'Good evening';
  return 'Late night';
}

function resolveDisplayName(fullName?: string | null, email?: string | null, phone?: string | null): string {
  const raw = fullName?.trim();
  if (raw) return raw;
  if (email?.includes('@')) return email.split('@')[0];
  if (phone?.trim()) return phone.trim();
  return 'Aspirant';
}

interface MobileShellProps {
  title?: string;
  upTo?: string;
  showBack?: boolean;
  hideBottomNav?: boolean;
  editorialGreeting?: boolean;
  maxWidthClass?: string;
  headerRight?: ReactNode;
  onRefresh?: () => Promise<unknown> | void;
  children: ReactNode;
}

export function MobileShell({
  title = 'AIR',
  upTo = '/',
  showBack = false,
  hideBottomNav = false,
  editorialGreeting = false,
  maxWidthClass = 'max-w-5xl',
  headerRight,
  onRefresh,
  children,
}: MobileShellProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { theme, next, isDark, toggleTheme, setTheme } = useTheme();
  const ThemeIcon = isDark ? Sun : next === 'oled' ? Sparkles : Moon;
  const themeAction = 'Switch to ' + next + ' mode (' + themeNames[next] + ')';
  const { isDemoMode, isAdmin, profile, user, resolvedAvatarUrl, signOut } = useAuth();
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState<{ streak: number; weeklyExams: number; todaySolved: number }>({
    streak: 0,
    weeklyExams: 0,
    todaySolved: 0,
  });
  const searchOpener = useRef<HTMLElement | null>(null);
  const touchStartY = useRef<number | null>(null);

  const displayName = resolveDisplayName(profile?.full_name, user?.email, user?.phone);
  const dailyGoal = profile?.daily_goal ?? 45;

  useEffect(() => {
    if (!editorialGreeting) return;
    let active = true;
    const weekAgo = Date.now() - 7 * 86_400_000;
    const todayKey = new Date().toISOString().slice(0, 10);
    Promise.all([
      listStudyActivityDates(user?.id ?? null).catch(() => [] as string[]),
      listTestAttempts(user?.id ?? null, 50).catch(() => []),
    ]).then(([dates, attempts]) => {
      if (!active) return;
      const metrics = computeStreakMetrics(dates);
      const weekly = attempts.filter((a) => new Date(a.created_at).getTime() >= weekAgo).length;
      const todaySolved = attempts
        .filter((a) => (a.created_at || '').slice(0, 10) === todayKey)
        .reduce((sum, a) => sum + Object.values(a.responses ?? {}).filter((r) => r.selected_index !== null).length, 0);
      setStats({ streak: metrics.currentStreak, weeklyExams: weekly, todaySolved });
    });
    return () => {
      active = false;
    };
  }, [editorialGreeting, user?.id, refreshing]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (!spotlightOpen && document.activeElement instanceof HTMLElement) {
          searchOpener.current = document.activeElement;
        }
        setSpotlightOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [spotlightOpen]);

  useEffect(() => {
    if (spotlightOpen || !searchOpener.current) return;
    const opener = searchOpener.current;
    searchOpener.current = null;
    if (opener.isConnected && document.activeElement === document.body) {
      opener.focus({ preventScroll: true });
    }
  }, [spotlightOpen]);

  const handleTriggerRefresh = async () => {
    if (refreshing) return;
    setRefreshing(true);
    try {
      window.dispatchEvent(new CustomEvent('air:refresh'));
      await onRefresh?.();
    } finally {
      setTimeout(() => setRefreshing(false), 550);
    }
  };

  const openSpotlight = (el?: HTMLElement | null) => {
    if (el) searchOpener.current = el;
    setSpotlightOpen(true);
  };

  const desktopItems = isAdmin ? [...PRIMARY_NAV_ITEMS, ADMIN_NAV_ITEM] : PRIMARY_NAV_ITEMS;

  const accountCapsule = (
    <div className="air-header-capsule">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={themeAction}
        title={themeAction}
        className="interactive-control flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-primary)]"
      >
        <ThemeIcon size={17} aria-hidden />
      </button>

      <GlassMenu>
        <GlassMenuTrigger
          aria-label={`Account menu for ${displayName}`}
          className="!h-9 !w-9 !min-w-0 !rounded-full !border-0 !bg-transparent !p-0"
        >
          <AvatarBadge src={resolvedAvatarUrl} name={displayName} size={32} />
        </GlassMenuTrigger>
        <GlassMenuContent align="end" side="bottom">
          <div className="flex items-center gap-2.5 px-3 py-2 text-xs">
            <AvatarBadge src={resolvedAvatarUrl} name={displayName} size={32} />
            <div className="min-w-0">
              <p className="truncate font-bold text-[var(--text-primary)]">{displayName}</p>
              <p className="text-[11px] text-[var(--text-muted)]">
                {isAdmin ? 'Admin · AIR' : 'NEET Aspirant'}
                {profile?.target_year ? ` · ${profile.target_year}` : ''}
              </p>
            </div>
          </div>
          <GlassMenuSeparator />
          <GlassMenuItem onSelect={() => navigate('/profile')}>
            <span className="inline-flex items-center gap-2">
              <User size={14} /> Profile &amp; Analytics
            </span>
          </GlassMenuItem>
          <GlassMenuItem onSelect={() => navigate('/profile?tab=settings')}>
            <span className="inline-flex items-center gap-2">
              <Settings size={14} /> Settings &amp; Appearance
            </span>
          </GlassMenuItem>
          {isAdmin && (
            <GlassMenuItem onSelect={() => navigate('/admin')}>
              <span className="inline-flex items-center gap-2 text-[var(--accent-primary)] font-semibold">
                <Shield size={14} /> Admin Console
              </span>
            </GlassMenuItem>
          )}
          <GlassMenuSeparator />
          {THEME_MODES.map((mode) => (
            <GlassMenuItem key={mode} onSelect={() => setTheme(mode)}>
              {theme === mode ? `✓ ${themeNames[mode]}` : themeNames[mode]}
            </GlassMenuItem>
          ))}
          {user && (
            <>
              <GlassMenuSeparator />
              <GlassMenuItem onSelect={() => void signOut()}>
                <span className="inline-flex items-center gap-2 text-[var(--semantic-neg)]">
                  <LogOut size={14} /> Sign out
                </span>
              </GlassMenuItem>
            </>
          )}
        </GlassMenuContent>
      </GlassMenu>
    </div>
  );

  return (
    <div
      className="air-glass-shell min-h-dvh text-[var(--text-primary)] flex flex-col md:pl-60"
      onTouchStart={(e) => {
        if (window.scrollY <= 2 && e.touches.length === 1) {
          touchStartY.current = e.touches[0].clientY;
        } else {
          touchStartY.current = null;
        }
      }}
      onTouchEnd={(e) => {
        if (touchStartY.current === null || window.scrollY > 2) return;
        const delta = (e.changedTouches[0]?.clientY ?? 0) - touchStartY.current;
        touchStartY.current = null;
        if (delta > 90) void handleTriggerRefresh();
      }}
    >
      {/* Desktop Opentune Glass Left Sidebar */}
      <aside
        aria-label="Desktop Primary Navigation"
        className="air-glass-rail hidden md:flex md:fixed md:inset-y-0 md:left-0 md:z-40 md:w-60 md:flex-col"
      >
        <div className="flex flex-col items-center gap-2 border-b border-[var(--border-subtle)] px-4 py-5 text-center">
          <Link to="/" className="flex flex-col items-center gap-2" aria-label="AIR Home">
            <AirBrandMark size={44} animated={refreshing} />
            <div>
              <span className="text-sm font-extrabold tracking-tight text-[var(--text-primary)]">
                AIR NEET-UG
              </span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 space-y-1.5 px-3 py-4">
          {desktopItems.map((item) => {
            const active = item.match(pathname);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`interactive-control relative flex h-10 items-center gap-3 rounded-full px-3.5 text-xs ${
                  active
                    ? 'bg-[var(--cta-bg)] font-bold text-[var(--cta-fg)] shadow-sm'
                    : 'font-semibold text-[var(--text-secondary)] hover:bg-[var(--accent-soft)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-[var(--border-subtle)] p-3.5 space-y-2.5">
          {profile?.target_year && (
            <Link
              to="/profile?tab=settings"
              className="interactive-control flex items-center justify-between gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs hover:border-[var(--border-strong)]"
            >
              <span className="truncate font-semibold text-[var(--text-primary)]">{displayName}</span>
              <span className="shrink-0 font-mono text-[11px] font-bold text-[var(--accent-primary)] tabular-nums">
                NEET {profile.target_year}
              </span>
            </Link>
          )}

          <button
            type="button"
            onClick={(e) => openSpotlight(e.currentTarget)}
            aria-label="Open Spotlight Search"
            className="interactive-control flex h-10 w-full items-center justify-center gap-2 rounded-full text-xs font-bold shadow-sm"
            style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-fg)' }}
          >
            <Search size={15} />
            <span>Ctrl+K Search</span>
          </button>

          {isDemoMode && (
            <p className="flex items-center justify-center gap-1.5 pt-0.5 font-mono text-[10px] text-[var(--text-muted)]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--semantic-pos)]" />
              Local study store
            </p>
          )}
        </div>
      </aside>

      {/* Top Sticky Context or Editorial Greeting Header */}
      {editorialGreeting ? (
        <header className="pt-4 pb-1">
          <div className={`mx-auto ${maxWidthClass} px-4`}>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-wide text-[var(--accent-primary)]">
                  {timeOfDayGreeting(new Date().getHours())}
                </p>
                <h1 className="mt-0.5 truncate text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
                  {displayName}
                </h1>
                {profile?.bio?.trim() && (
                  <p className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
                    {profile.bio.trim()}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {headerRight}
                <AirLogoRefreshPill refreshing={refreshing} onClick={() => void handleTriggerRefresh()} />
                {accountCapsule}
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Link
                to="/profile"
                className="air-glass-pill interactive-control inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              >
                <Flame size={14} className="text-[var(--accent-primary)]" />
                <span>{stats.streak}-day streak</span>
              </Link>
              <Link
                to="/profile"
                className="air-glass-pill interactive-control inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              >
                <Star size={14} className="text-[var(--semantic-warn)]" />
                <span>{stats.weeklyExams} exams this week</span>
              </Link>
              <Link
                to="/profile?tab=settings"
                className="air-glass-pill interactive-control inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] tabular-nums"
              >
                <Target size={14} className="text-[var(--semantic-pos)]" />
                <span>
                  {stats.todaySolved}/{dailyGoal} Q goal
                </span>
              </Link>
            </div>
          </div>
        </header>
      ) : (
        <header className="air-glass-header sticky top-0 z-30">
          <div className={`mx-auto flex h-14 ${maxWidthClass} items-center justify-between gap-3 px-4`}>
            <div className="flex min-w-0 items-center gap-3">
              {showBack ? (
                <button
                  type="button"
                  onClick={() => (window.history.state?.idx > 0 ? navigate(-1) : navigate(upTo))}
                  aria-label="Go back"
                  className="interactive-control air-glass-pill flex h-10 w-10 shrink-0 items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                </button>
              ) : (
                <Link
                  to="/"
                  aria-label="AIR Portal Home"
                  className="flex h-9 w-9 shrink-0 items-center justify-center md:hidden"
                >
                  <AirBrandMark size={32} animated={refreshing} />
                </Link>
              )}
              <div className="truncate text-sm sm:text-base font-bold tracking-tight text-[var(--text-primary)]">
                {title}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {headerRight}
              <AirLogoRefreshPill refreshing={refreshing} onClick={() => void handleTriggerRefresh()} />
              <button
                type="button"
                onClick={(event) => openSpotlight(event.currentTarget)}
                aria-label="Search chapters"
                className="interactive-control air-glass-pill hidden md:inline-flex h-10 items-center gap-2 px-3 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <Search className="h-4 w-4" strokeWidth={1.75} />
                <span className="font-mono text-[11px] text-[var(--text-muted)]">⌘K</span>
              </button>
              {accountCapsule}
            </div>
          </div>
        </header>
      )}

      <main
        className={`mx-auto w-full ${maxWidthClass} flex-1 px-4 py-5 ${
          hideBottomNav ? 'pb-8' : 'pb-[calc(6.25rem+env(safe-area-inset-bottom))] md:pb-10'
        }`}
      >
        {children}

        {isDemoMode && !hideBottomNav && (
          <p className="mt-8 flex items-center justify-center gap-2 text-xs text-[var(--text-muted)] md:hidden">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--semantic-pos)]" />
            Local study store active (saved in browser)
          </p>
        )}
      </main>

      {!hideBottomNav && <BottomNav onOpenSearch={() => openSpotlight()} />}
      {spotlightOpen && (
        <Suspense fallback={null}>
          <CommandSpotlight open onOpenChange={setSpotlightOpen} />
        </Suspense>
      )}
    </div>
  );
}
