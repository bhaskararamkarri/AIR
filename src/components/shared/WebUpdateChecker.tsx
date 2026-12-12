import { useCallback, useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { RefreshCw, Sparkles, X } from 'lucide-react';
import { AirBrandMark } from './AirBrandMark';

export const WEB_APP_VERSION = '0.3.0';
const SEEN_VERSION_KEY = 'air_web_seen_version_v1';

interface WebVersionManifest {
  version: string;
  title?: string;
  changelog?: string[];
}

export function WebUpdateChecker() {
  const [manifest, setManifest] = useState<WebVersionManifest | null>(null);
  const [mode, setMode] = useState<'update' | 'whatsnew' | null>(null);

  const checkManifest = useCallback(async (forceOpenWhatsNew = false) => {
    if (import.meta.env.MODE === 'test' || navigator.webdriver) return;
    try {
      const res = await fetch(`/web-version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const data = (await res.json()) as WebVersionManifest;
      if (!data?.version) return;
      setManifest(data);

      if (data.version !== WEB_APP_VERSION) {
        setMode('update');
        return;
      }

      let seen = '';
      try {
        seen = localStorage.getItem(SEEN_VERSION_KEY) ?? '';
      } catch {
        // ignore
      }
      if (forceOpenWhatsNew || seen !== WEB_APP_VERSION) {
        setMode('whatsnew');
      }
    } catch {
      // Ignore offline/network failures silently
    }
  }, []);

  useEffect(() => {
    void checkManifest(false);
    const onFocus = () => void checkManifest(false);
    const onManual = () => void checkManifest(true);
    const timer = window.setInterval(() => void checkManifest(false), 15 * 60 * 1000);
    window.addEventListener('focus', onFocus);
    window.addEventListener('air:check-updates', onManual);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('air:check-updates', onManual);
    };
  }, [checkManifest]);

  const dismiss = () => {
    try {
      localStorage.setItem(SEEN_VERSION_KEY, manifest?.version ?? WEB_APP_VERSION);
    } catch {
      // ignore
    }
    setMode(null);
  };

  if (!mode || !manifest) return null;

  return (
    <Dialog.Root open onOpenChange={(open) => { if (!open) dismiss(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" />
        <Dialog.Content className="air-bento-card fixed left-1/2 top-1/2 z-50 w-[min(92vw,26rem)] -translate-x-1/2 -translate-y-1/2 p-5 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <AirBrandMark size={38} animated={mode === 'update'} />
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                  <Sparkles size={10} /> {mode === 'update' ? 'New Update Available' : "What's New"}
                </span>
                <Dialog.Title className="mt-1 text-base font-extrabold text-[var(--text-primary)]">
                  {manifest.title || `AIR v${manifest.version}`}
                </Dialog.Title>
              </div>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Dismiss update notification"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
              >
                <X size={15} />
              </button>
            </Dialog.Close>
          </div>

          <Dialog.Description className="text-xs text-[var(--text-secondary)]">
            {mode === 'update'
              ? `A newer AIR Web release (v${manifest.version}) is live. Reload now to get the latest updates.`
              : `Your AIR study portal is up to date on v${manifest.version}. Here is what shipped:`}
          </Dialog.Description>

          {Array.isArray(manifest.changelog) && manifest.changelog.length > 0 && (
            <ul className="space-y-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 p-3.5 text-xs text-[var(--text-primary)]">
              {manifest.changelog.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={dismiss}
              className="h-10 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 text-xs font-semibold text-[var(--text-primary)]"
            >
              {mode === 'update' ? 'Later' : 'Got it'}
            </button>
            {mode === 'update' && (
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-xs font-bold"
                style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-fg)' }}
              >
                <RefreshCw size={13} />
                <span>Refresh now</span>
              </button>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
