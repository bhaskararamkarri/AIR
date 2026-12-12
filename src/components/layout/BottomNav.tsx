import { useEffect, useState } from 'react';
import { BookOpen, ClipboardCheck, Home, Search, Shield, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export const PRIMARY_NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, match: (p: string) => p === '/' },
  {
    to: '/subjects/all',
    label: 'Study',
    icon: BookOpen,
    match: (p: string) => p.startsWith('/subjects') || p.startsWith('/chapter'),
  },
  {
    to: '/tests',
    label: 'Exams',
    icon: ClipboardCheck,
    match: (p: string) => p.startsWith('/tests') || p.startsWith('/test/'),
  },
  {
    to: '/profile',
    label: 'Profile',
    icon: User,
    match: (p: string) => p.startsWith('/profile'),
  },
];

export const ADMIN_NAV_ITEM = {
  to: '/admin',
  label: 'Admin',
  icon: Shield,
  match: (p: string) => p.startsWith('/admin'),
};

export function BottomNav({ onOpenSearch }: { onOpenSearch?: () => void }) {
  const { pathname } = useLocation();
  const { isAdmin } = useAuth();
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  useEffect(() => {
    const isField = (target: EventTarget | null) =>
      target instanceof HTMLInputElement ||
      target instanceof HTMLTextAreaElement ||
      target instanceof HTMLSelectElement;

    const onFocusIn = (e: FocusEvent) => {
      if (isField(e.target)) setKeyboardOpen(true);
    };
    const onFocusOut = () => {
      setTimeout(() => {
        if (!isField(document.activeElement)) setKeyboardOpen(false);
      }, 80);
    };
    window.addEventListener('focusin', onFocusIn);
    window.addEventListener('focusout', onFocusOut);
    return () => {
      window.removeEventListener('focusin', onFocusIn);
      window.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  const items = isAdmin ? [...PRIMARY_NAV_ITEMS, ADMIN_NAV_ITEM] : PRIMARY_NAV_ITEMS;

  return (
    <div
      className="air-mobile-dock-bar"
      data-keyboard-open={keyboardOpen ? 'true' : 'false'}
    >
      <nav aria-label="Primary Mobile Navigation" className="air-glass-dock">
        {items.map((item) => {
          const active = item.match(pathname);
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-current={active ? 'page' : undefined}
              className="interactive-control"
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {onOpenSearch && (
        <button
          type="button"
          onClick={onOpenSearch}
          aria-label="Open Spotlight Search"
          className="air-search-orb"
        >
          <Search className="h-[19px] w-[19px]" strokeWidth={1.9} />
        </button>
      )}
    </div>
  );
}
