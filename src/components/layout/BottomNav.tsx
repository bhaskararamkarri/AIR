import { BookOpen, ClipboardCheck, Home, User } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';

export const PRIMARY_NAV_ITEMS = [
  { to: '/', label: 'Desk', icon: Home, match: (p: string) => p === '/' },
  {
    to: '/subjects/all',
    label: 'Subjects',
    icon: BookOpen,
    match: (p: string) => p.startsWith('/subjects') || p.startsWith('/chapter'),
  },
  {
    to: '/tests',
    label: 'Tests',
    icon: ClipboardCheck,
    match: (p: string) => p.startsWith('/tests') || p.startsWith('/test/'),
  },
  {
    to: '/profile',
    label: 'Profile',
    icon: User,
    match: (p: string) => p.startsWith('/profile') || p.startsWith('/admin'),
  },
];

export function BottomNav() {
  const { pathname } = useLocation();

  return (
    <nav
      aria-label="Primary Mobile Navigation"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-[var(--border-subtle)] bg-[var(--bg-card)] pb-safe md:hidden"
    >
      <div className="mx-auto flex max-w-4xl items-center justify-around px-2">
        {PRIMARY_NAV_ITEMS.map((item) => {
          const active = item.match(pathname);
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              aria-current={active ? 'page' : undefined}
              className={`interactive-control relative flex min-h-[56px] flex-1 flex-col items-center justify-center gap-1 py-2 text-xs ${
                active
                  ? 'font-medium text-[var(--accent-primary)]'
                  : 'font-normal text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 h-0.5 w-6 rounded-full bg-[var(--accent-primary)]"
                />
              )}
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
