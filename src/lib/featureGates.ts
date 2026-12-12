import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { isSupabaseConfigured, supabase } from './supabase';
import type { FeatureGateConfig, FeatureGateKey, SubscriptionTier } from '../types/database';

const TIER_RANK: Record<SubscriptionTier, number> = { free: 0, plus: 1, pro: 2 };

export const FEATURE_LABELS: Record<FeatureGateKey, string> = {
  slides: 'Chapter Slides Decks',
  mindmaps: 'Interactive Mindmaps',
  full_pyq_mocks: 'Full-Length 180Q PYQ Mocks',
  unlimited_practice: 'Chapter Practice Drills',
};

export const DEFAULT_GATES: Record<FeatureGateKey, SubscriptionTier> = {
  slides: 'free',
  mindmaps: 'free',
  full_pyq_mocks: 'free',
  unlimited_practice: 'free',
};

const DEMO_GATES_KEY = 'air_portal_demo_gates_v1';
const DEMO_TIER_KEY = 'air_portal_demo_tier_v1';

export function readDemoGates(): Record<FeatureGateKey, SubscriptionTier> {
  try {
    const raw = localStorage.getItem(DEMO_GATES_KEY);
    if (raw) {
      return {
        ...DEFAULT_GATES,
        ...(JSON.parse(raw) as Partial<Record<FeatureGateKey, SubscriptionTier>>),
      };
    }
  } catch {
    // ignore
  }
  return { ...DEFAULT_GATES };
}

export function saveDemoGates(gates: Record<FeatureGateKey, SubscriptionTier>): void {
  try {
    localStorage.setItem(DEMO_GATES_KEY, JSON.stringify(gates));
    window.dispatchEvent(new CustomEvent('air:gates-updated'));
  } catch {
    // ignore
  }
}

export function useFeatureAccess(feature?: FeatureGateKey) {
  const { user, isAdmin, isDemoMode } = useAuth();
  const [gates, setGates] = useState<Record<FeatureGateKey, SubscriptionTier>>(() =>
    isDemoMode ? readDemoGates() : { ...DEFAULT_GATES },
  );
  const [userTier, setUserTier] = useState<SubscriptionTier>(() => {
    if (!isDemoMode) return 'free';
    try {
      const saved = localStorage.getItem(DEMO_TIER_KEY);
      if (saved === 'plus' || saved === 'pro') return saved;
    } catch {
      // ignore
    }
    return 'free';
  });

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!isSupabaseConfigured || !supabase) {
        if (active && isDemoMode) setGates(readDemoGates());
        return;
      }
      try {
        const [{ data: gateRows }, subRes] = await Promise.all([
          supabase.from('app_feature_gates').select('feature_key,required_tier'),
          user?.id
            ? supabase
                .from('subscriptions')
                .select('tier,expires_at')
                .eq('user_id', user.id)
                .maybeSingle()
            : Promise.resolve({ data: null }),
        ]);
        if (!active) return;
        if (Array.isArray(gateRows)) {
          const map = { ...DEFAULT_GATES };
          for (const row of gateRows as FeatureGateConfig[]) {
            if (row.feature_key in map) map[row.feature_key] = row.required_tier;
          }
          setGates(map);
        }
        const sub = subRes?.data as { tier?: SubscriptionTier; expires_at?: string | null } | null;
        if (sub?.tier) {
          const expired = sub.expires_at ? new Date(sub.expires_at).getTime() < Date.now() : false;
          setUserTier(expired ? 'free' : sub.tier);
        } else {
          setUserTier('free');
        }
      } catch {
        // Default safe open state when offline
      }
    };

    void load();
    const onRefresh = () => void load();
    window.addEventListener('air:refresh', onRefresh);
    window.addEventListener('air:gates-updated', onRefresh);
    return () => {
      active = false;
      window.removeEventListener('air:refresh', onRefresh);
      window.removeEventListener('air:gates-updated', onRefresh);
    };
  }, [user?.id, isDemoMode]);

  const requiredTier = feature ? gates[feature] ?? 'free' : 'free';
  const allowed = isAdmin || !feature || TIER_RANK[userTier] >= TIER_RANK[requiredTier];

  return { allowed, requiredTier, userTier, gates };
}
