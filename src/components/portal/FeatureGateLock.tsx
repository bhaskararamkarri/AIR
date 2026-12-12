import { Crown, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FEATURE_LABELS } from '../../lib/featureGates';
import type { FeatureGateKey, SubscriptionTier } from '../../types/database';

export function FeatureGateLock({
  feature,
  requiredTier,
  userTier,
}: {
  feature: FeatureGateKey;
  requiredTier: SubscriptionTier;
  userTier: SubscriptionTier;
}) {
  return (
    <div className="air-bento-card p-6 text-center space-y-3">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)]">
        <Lock size={20} />
      </div>
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[var(--accent-primary)]">
          <Crown size={12} /> {requiredTier.toUpperCase()} Plan Required
        </div>
        <h3 className="text-base font-bold text-[var(--text-primary)]">
          {FEATURE_LABELS[feature]} is gated to {requiredTier.toUpperCase()}
        </h3>
        <p className="text-xs text-[var(--text-secondary)]">
          Your current account plan is <strong className="uppercase">{userTier}</strong>. Ask your
          AIR Admin to upgrade your subscription or unlock this feature.
        </p>
      </div>
      <div className="pt-1">
        <Link
          to="/profile?tab=settings"
          className="interactive-control inline-flex h-10 items-center justify-center rounded-full px-4 text-xs font-bold"
          style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-fg)' }}
        >
          View Plan &amp; Account
        </Link>
      </div>
    </div>
  );
}
