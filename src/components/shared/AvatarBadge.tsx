import { useState } from 'react';

export function AvatarBadge({
  src,
  name,
  size = 36,
  className = '',
}: {
  src?: string | null;
  name?: string | null;
  size?: number;
  className?: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string>('');
  const cleanSrc = src?.trim() ?? '';
  const showImage = Boolean(cleanSrc) && failedSrc !== cleanSrc;
  const initial = (name?.trim() || 'A').slice(0, 1).toUpperCase();

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-extrabold text-white shadow-sm select-none ${className}`}
      style={{
        width: size,
        height: size,
        flex: '0 0 auto',
        fontSize: Math.max(11, Math.round(size * 0.38)),
        background: 'linear-gradient(135deg, #8E24AA, var(--accent-primary))',
      }}
    >
      {showImage ? (
        <img
          src={cleanSrc}
          alt={name ? `${name} avatar` : 'User avatar'}
          className="h-full w-full object-cover"
          referrerPolicy="no-referrer"
          onError={() => setFailedSrc(cleanSrc)}
        />
      ) : (
        <span aria-hidden="true">{initial}</span>
      )}
    </span>
  );
}
