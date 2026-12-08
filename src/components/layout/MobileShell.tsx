import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '../liquid-glass/glass-menu';
import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, BookOpen, Moon, Search, Shield, Sun } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { themeNames, useTheme } from '../../contexts/ThemeContext';
import { AirBrandMark } from '../shared/AirBrandMark';
import { BottomNav, PRIMARY_NAV_ITEMS } from './BottomNav';
const CommandSpotlight = lazy(() => import('./CommandSpotlight').then(module => ({ default: module.CommandSpotlight })));

interface MobileShellProps {
  title?: string;
  upTo?: string;
  showBack?: boolean;
  hideBottomNav?: boolean;
  maxWidthClass?: string;
  headerRight?: ReactNode;
  children: ReactNode;
}

export function MobileShell({
  title = 'AIR',
  upTo = '/',
  showBack = false,
  hideBottomNav = false,
  maxWidthClass = 'max-w-5xl',
  headerRight,
  children,
}: MobileShellProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { theme, next, toggleTheme, setTheme } = useTheme();
  const ThemeIcon = { light: Sun, dark: Moon, parchment: BookOpen }[next];
  const themeAction = 'Switch to ' + next + ' mode (' + themeNames[next] + ')';
  const { isDemoMode, isAdmin, profile, user } = useAuth();
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const searchOpener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (!spotlightOpen && document.activeElement instanceof HTMLElement) {
          searchOpener.current = document.activeElement;
        }
        setSpotlightOpen(!spotlightOpen);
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

  return (
    <div className="air-glass-shell min-h-dvh bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col md:pl-60">
      {/* Desktop Left Navigation Rail */}
      <aside
        aria-label="Desktop Primary Navigation"
        className="air-glass-rail hidden md:flex md:fixed md:inset-y-0 md:left-0 md:z-40 md:w-60 md:flex-col md:border-r md:border-[var(--border-subtle)] md:bg-[var(--bg-card)]"
      >
        <div className="flex h-14 items-center justify-between border-b border-[var(--border-subtle)] px-4">
          <Link to="/" className="flex items-center gap-2.5" aria-label="AIR Home">
            <AirBrandMark size={28} />
            <div className="leading-none">
              <span className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                AIR
              </span>
              <span className="ml-1.5 font-mono text-[10px] text-[var(--text-muted)]">NEET-UG</span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-3">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = item.match(pathname) && !(isAdmin && pathname.startsWith('/admin'));
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`interactive-control relative flex h-9 items-center gap-2.5 rounded-lg px-3 text-xs ${
                  active
                    ? 'bg-[var(--accent-soft)] font-medium text-[var(--accent-primary)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>{item.label}</span>
              </Link>
            );
          })}

          {isAdmin && (
            <Link
              to="/admin"
              aria-current={pathname.startsWith('/admin') ? 'page' : undefined}
              className={`interactive-control flex h-9 items-center gap-2.5 rounded-lg px-3 text-xs ${
                pathname.startsWith('/admin')
                  ? 'bg-[var(--accent-soft)] font-medium text-[var(--accent-primary)]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Shield className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              <span>Admin CMS</span>
            </Link>
          )}
        </nav>

        <div className="border-t border-[var(--border-subtle)] p-3 space-y-2">
          {user && profile?.target_year && (
            <Link
              to="/profile"
              className="interactive-control flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs hover:border-[var(--border-strong)]"
            >
              <span className="truncate font-medium text-[var(--text-primary)]">
                {profile.full_name || user.email || user.phone || 'Aspirant'}
              </span>
              <span className="shrink-0 font-mono text-[11px] font-medium text-[var(--accent-primary)] tabular-nums">
                NEET {profile.target_year}
              </span>
            </Link>
          )}
          <GlassMenu>
            <GlassMenuTrigger className="w-full" aria-label={'Choose theme: ' + themeNames[theme]}>
              {themeNames[theme]}
            </GlassMenuTrigger>
            <GlassMenuContent side="top">
              {(['light','dark','parchment'] as const).map(mode =>
                <GlassMenuItem key={mode} onSelect={() => setTheme(mode)}>{themeNames[mode]}</GlassMenuItem>)}
            </GlassMenuContent>
          </GlassMenu>
          {isDemoMode && (
            <p className="flex items-center gap-1.5 px-1 font-mono text-[10px] text-[var(--text-muted)]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--semantic-pos)]"
              />
              Local study store
            </p>
          )}
        </div>
      </aside>

      {/* Top Sticky Context Header */}
      <header className="air-glass-header sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-card)]/95">
        <div
          className={`mx-auto flex h-14 ${maxWidthClass} items-center justify-between gap-3 px-4`}
        >
          <div className="flex min-w-0 items-center gap-3">
            {showBack ? (
              <button
                type="button"
                onClick={() => (window.history.state?.idx > 0 ? navigate(-1) : navigate(upTo))}
                aria-label="Go back"
                className="interactive-control flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              </button>
            ) : (
              <Link
                to="/"
                aria-label="AIR Portal Home"
                className="flex h-9 w-9 shrink-0 items-center justify-center md:hidden"
              >
                <AirBrandMark size={32} />
              </Link>
            )}
            <div className="truncate text-sm sm:text-base font-semibold tracking-tight text-[var(--text-primary)]">
              {title}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {headerRight}
            {isAdmin && (
              <Link
                to="/admin"
                aria-label="Open Admin Dashboard"
                className="interactive-control flex min-h-11 min-w-11 justify-center items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--text-primary)] md:hidden"
              >
                <Shield className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
              </Link>
            )}
            <button
              type="button"
              onClick={event => {
                searchOpener.current = event.currentTarget;
                setSpotlightOpen(true);
              }}
              aria-label="Search chapters"
              className="interactive-control flex min-h-11 min-w-11 justify-center items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <Search className="h-4 w-4" strokeWidth={1.5} />
              <span className="hidden sm:inline font-mono text-[11px] text-[var(--text-muted)]">
                ⌘K
              </span>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeAction}
              title={themeAction}
              className="interactive-control flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] md:hidden"
            >
              <ThemeIcon size={17} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <main
        className={`mx-auto w-full ${maxWidthClass} flex-1 px-4 py-6 ${
          hideBottomNav ? 'pb-8' : 'pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-10'
        }`}
      >
        {children}

        {isDemoMode && !hideBottomNav && (
          <p className="mt-8 flex items-center justify-center gap-2 text-xs text-[var(--text-muted)] md:hidden">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--semantic-pos)]"
            />
            Local study store active (saved in browser)
          </p>
        )}
      </main>

      {!hideBottomNav && <BottomNav />}
      {spotlightOpen && <Suspense fallback={null}><CommandSpotlight open onOpenChange={setSpotlightOpen} /></Suspense>}
    </div>
  );
}
