import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const positions = new Map<string, number>();
export function RouteScroll() {
  const location = useLocation();
  const navigation = useNavigationType();
  const previous = useRef('');
  useLayoutEffect(() => {
    const old = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => {
      window.history.scrollRestoration = old;
    };
  }, []);
  useLayoutEffect(() => {
    if (typeof ResizeObserver === 'undefined') return;
    const key = location.key;
    const saved = navigation === 'POP' ? positions.get(key) : undefined;
    let restoring = saved !== undefined && !location.hash;
    const remember = () => {
      if (!restoring) positions.set(key, window.scrollY);
    };
    const restore = () => {
      if (!restoring || saved === undefined) return;
      if (document.documentElement.scrollHeight - innerHeight >= saved) {
        window.scrollTo(0, saved);
        restoring = false;
      }
    };
    const observer = new ResizeObserver(restore);
    if (restoring) {
      observer.observe(document.body);
      restore();
    } else if (previous.current && navigation !== 'REPLACE' && !location.hash)
      window.scrollTo(0, 0);
    previous.current = key;
    window.addEventListener('scroll', remember, { passive: true });
    return () => {
      window.removeEventListener('scroll', remember);
      observer.disconnect();
      remember();
    };
  }, [location.key, location.hash, navigation]);
  return null;
}
