import { useId } from 'react';

interface AirBrandMarkProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * Rising glass bar-chart + sweeping arrow brand mark for AIR NEET-UG.
 * Supports smooth animated pulse/sweep for sync and pull-to-refresh states.
 */
export function AirBrandMark({ size = 26, className = '', animated = false }: AirBrandMarkProps) {
  const uid = useId().replace(/:/g, '');
  const bgId = `air-bg-${uid}`;
  const barFillId = `air-bar-fill-${uid}`;
  const barStrokeId = `air-bar-stroke-${uid}`;
  const arrowId = `air-arrow-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`${animated ? 'animate-pulse ' : ''}${className}`.trim()}
    >
      <defs>
        <radialGradient id={bgId} cx="50%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#262328" />
          <stop offset="100%" stopColor="#0B0B0D" />
        </radialGradient>
        <linearGradient id={barFillId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.54" />
          <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id={barStrokeId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.14" />
        </linearGradient>
        <linearGradient id={arrowId} x1="12" y1="40" x2="52" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FCA5A5" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#F8FAFC" stopOpacity="0.98" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
        </linearGradient>
      </defs>

      <rect width="64" height="64" rx="16" fill={`url(#${bgId})`} />
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="15"
        stroke="#FFFFFF"
        strokeOpacity="0.16"
        strokeWidth="1.5"
      />

      <circle cx="32" cy="34" r="15" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1" />
      <circle cx="32" cy="34" r="24" stroke="#FFFFFF" strokeOpacity="0.05" strokeWidth="1" />

      <g stroke={`url(#${barStrokeId})`} strokeWidth="1.25" fill={`url(#${barFillId})`}>
        <rect x="11.5" y="42.5" width="8" height="10.5" rx="1.75" />
        <rect x="22.5" y="36.5" width="8" height="16.5" rx="1.75" />
        <rect x="33.5" y="28.5" width="8" height="24.5" rx="1.75" />
        <rect x="44.5" y="19.5" width="8" height="33.5" rx="1.75" />
      </g>

      <g stroke="#FFFFFF" strokeOpacity="0.94" strokeWidth="1.6" strokeLinecap="round">
        <line x1="13" y1="42.8" x2="18" y2="42.8" />
        <line x1="24" y1="36.8" x2="29" y2="36.8" />
        <line x1="35" y1="28.8" x2="40" y2="28.8" />
        <line x1="46" y1="19.8" x2="51" y2="19.8" />
      </g>

      <path
        d="M13.5 37.5C24.5 34.5 35.5 26 48.5 11.5"
        stroke={`url(#${arrowId})`}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M42.2 12.2L49.4 10.4L47.9 17.6"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AirLogoRefreshPill({
  refreshing = false,
  onClick,
  label = 'Refresh library data',
}: {
  refreshing?: boolean;
  onClick?: () => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={refreshing ? 'Syncing…' : 'Sync library & profile'}
      className="interactive-control air-glass-pill inline-flex h-10 items-center gap-2 px-3 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
    >
      <AirBrandMark size={20} animated={refreshing} />
      <span className={refreshing ? 'text-[var(--accent-primary)]' : ''}>
        {refreshing ? 'Syncing…' : 'AIR'}
      </span>
    </button>
  );
}
