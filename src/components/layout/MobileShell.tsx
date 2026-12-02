import { useEffect, useState, type ReactNode } from 'react';
import { m } from 'motion/react';
import { ArrowLeft, Moon, Search, Shield, Sun } from 'lucide-react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { BottomNav, PRIMARY_NAV_ITEMS } from './BottomNav';
import { CommandSpotlight } from './CommandSpotlight';

interface MobileShellProps {
  title?: string;
  showBack?: boolean;
  hideBottomNav?: boolean;
  maxWidthClass?: string;
  headerRight?: ReactNode;
  children: ReactNode;
}

function AirBrandMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="2.25"
        y="2.25"
        width="19.5"
        height="19.5"
        rx="5.5"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="12" r="5" stroke="var(--accent-primary)" strokeWidth="1.75" />
      <circle cx="12" cy="12" r="2" fill="var(--text-primary)" />
    </svg>
  );
}

export function MobileShell({
  title = 'AIR',
  showBack = false,
  hideBottomNav = false,
  maxWidthClass = 'max-w-5xl',
  headerRight,
  children,
}: MobileShellProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { isDemoMode, isAdmin } = useAuth();
  const [spotlightOpen, setSpotlightOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSpotlightOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-dvh bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col md:pl-60">
      {/* Desktop Left Navigation Rail */}
      <aside
        aria-label="Desktop Primary Navigation"
        className="hidden md:flex md:fixed md:inset-y-0 md:left-0 md:z-40 md:w-60 md:flex-col md:border-r md:border-[var(--border-subtle)] md:bg-[var(--bg-card)]"
      >
        <div className="flex h-14 items-center justify-between border-b border-[var(--border-subtle)] px-4">
          <Link to="/" className="flex items-center gap-2.5" aria-label="AIR Home">
            <AirBrandMark />
            <div className="leading-none">
              <span className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                AIR
              </span>
              <span className="ml-1.5 font-mono text-[10px] text-[var(--text-muted)]">
                NEET-UG
              </span>
            </div>
          </Link>
        </div>

        <div className="p-3">
          <button
            type="button"
            onClick={() => setSpotlightOpen(true)}
            aria-label="Open Spotlight Search"
            className="interactive-control flex h-9 w-full items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-xs text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <span className="flex items-center gap-2">
              <Search className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Search</span>
            </span>
            <kbd className="rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
              ⌘K
            </kbd>
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-1">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = item.match(pathname);
            const Icon = item.icon;
            return (
              <NavLink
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
              </NavLink>
            );
          })}

          {isAdmin && (
            <NavLink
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
            </NavLink>
          )}
        </nav>

        <div className="border-t border-[var(--border-subtle)] p-3 space-y-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="interactive-control flex h-9 w-full items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <span>{theme === 'dark' ? 'Obsidian Dark' : 'Daylight Paper'}</span>
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" strokeWidth={1.5} />
            ) : (
              <Moon className="h-3.5 w-3.5" strokeWidth={1.5} />
            )}
          </button>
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
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-card)]/95">
        <div className={`mx-auto flex h-14 ${maxWidthClass} items-center justify-between gap-3 px-4`}>
          <div className="flex min-w-0 items-center gap-3">
            {showBack ? (
              <button
                type="button"
                onClick={() => navigate(-1)}
                aria-label="Go back"
                className="interactive-control flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              </button>
            ) : (
              <Link
                to="/"
                aria-label="AIR Portal Home"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] md:hidden"
              >
                <AirBrandMark />
              </Link>
            )}
            <h1 className="truncate text-sm sm:text-base font-semibold tracking-tight text-[var(--text-primary)]">
              {title}
            </h1>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {headerRight}
            {isAdmin && (
              <Link
                to="/admin"
                aria-label="Open Admin Dashboard"
                className="interactive-control flex h-10 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--text-primary)] md:hidden"
              >
                <Shield className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
              </Link>
            )}
            <button
              type="button"
              onClick={() => setSpotlightOpen(true)}
              aria-label="Search chapters"
              className="interactive-control flex h-10 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <Search className="h-4 w-4" strokeWidth={1.5} />
              <span className="hidden sm:inline font-mono text-[11px] text-[var(--text-muted)]">
                ⌘K
              </span>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="interactive-control flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] md:hidden"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      <main
        className={`mx-auto w-full ${maxWidthClass} flex-1 px-4 py-6 ${
          hideBottomNav ? 'pb-8' : 'pb-24 md:pb-10'
        }`}
      >
        <m.div
          key={pathname}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </m.div>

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
      <CommandSpotlight open={spotlightOpen} onOpenChange={setSpotlightOpen} />
    </div>
  );
}
