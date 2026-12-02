import { AlertCircle, RotateCcw } from 'lucide-react';

interface ErrorBannerProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  return (
    <div
      role="alert"
      className="surface-card rounded-xl border border-[var(--semantic-neg)]/40 bg-[var(--semantic-neg-soft)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
    >
      <div className="flex items-start gap-2.5 text-xs text-[var(--semantic-neg)]">
        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" strokeWidth={1.5} />
        <p className="leading-relaxed">{message}</p>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="interactive-control inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[var(--semantic-neg)]/40 bg-[var(--bg-card)] px-3 text-xs font-medium text-[var(--text-primary)]"
        >
          <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>Retry</span>
        </button>
      )}
    </div>
  );
}
