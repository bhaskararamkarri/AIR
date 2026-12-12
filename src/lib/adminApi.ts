import { DEFAULT_GATES, readDemoGates, saveDemoGates } from './featureGates';
import { isSupabaseConfigured, supabase } from './supabase';
import {
  listQuestionReports,
  updateQuestionReportStatus,
} from './api';
import type {
  AdminUserSummary,
  FeatureGateKey,
  QuestionReport,
  QuestionReportStatus,
  SubscriptionTier,
  UserRole,
} from '../types/database';

const DEMO_USERS_KEY = 'air_portal_demo_admin_users_v1';

function defaultDemoUsers(): AdminUserSummary[] {
  return [
    {
      user_id: 'demo-user-0001',
      full_name: 'NEET Aspirant (Demo)',
      email: 'aspirant@air.study',
      phone: '+91 9876543210',
      role: 'admin',
      target_year: 2026,
      is_suspended: false,
      tier: 'pro',
      expires_at: null,
      notes: 'Primary Demo Workspace Admin',
      attempts_count: 4,
      last_sign_in_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
    },
    {
      user_id: 'demo-student-0002',
      full_name: 'Kavuri Pavan Sai',
      email: 'pavan@air.study',
      phone: '+91 9000011122',
      role: 'student',
      target_year: 2026,
      is_suspended: false,
      tier: 'plus',
      expires_at: new Date(Date.now() + 90 * 86_400_000).toISOString(),
      notes: '90-day crash batch',
      attempts_count: 11,
      last_sign_in_at: new Date(Date.now() - 86_400_000).toISOString(),
      created_at: new Date(Date.now() - 30 * 86_400_000).toISOString(),
    },
  ];
}

function readDemoUsers(): AdminUserSummary[] {
  try {
    const raw = localStorage.getItem(DEMO_USERS_KEY);
    if (raw) return JSON.parse(raw) as AdminUserSummary[];
  } catch {
    // ignore
  }
  const seed = defaultDemoUsers();
  try {
    localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(seed));
  } catch {
    // ignore
  }
  return seed;
}

function writeDemoUsers(users: AdminUserSummary[]): void {
  try {
    localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(users));
  } catch {
    // ignore
  }
}

export async function adminListUsers(): Promise<AdminUserSummary[]> {
  if (!isSupabaseConfigured || !supabase) {
    return readDemoUsers();
  }
  const { data, error } = await supabase.rpc('admin_list_users');
  if (error) throw error;
  return (data ?? []) as AdminUserSummary[];
}

export async function adminSetUserAccess(params: {
  targetUserId: string;
  role?: UserRole;
  isSuspended?: boolean;
  tier?: SubscriptionTier;
  expiresAt?: string | null;
  notes?: string | null;
}): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    const next = readDemoUsers().map((u) => {
      if (u.user_id !== params.targetUserId) return u;
      return {
        ...u,
        role: params.role ?? u.role,
        is_suspended: params.isSuspended ?? u.is_suspended,
        tier: params.tier ?? u.tier,
        expires_at: params.expiresAt !== undefined ? params.expiresAt : u.expires_at,
        notes: params.notes !== undefined ? params.notes : u.notes,
      };
    });
    writeDemoUsers(next);
    return;
  }

  const { error } = await supabase.rpc('admin_set_user_access', {
    p_target_user_id: params.targetUserId,
    p_role: params.role ?? null,
    p_is_suspended: params.isSuspended ?? null,
    p_tier: params.tier ?? null,
    p_expires_at: params.expiresAt ?? null,
    p_notes: params.notes ?? null,
  });
  if (error) throw error;
}

export async function adminListFeatureGates(): Promise<Record<FeatureGateKey, SubscriptionTier>> {
  if (!isSupabaseConfigured || !supabase) {
    return readDemoGates();
  }
  const { data, error } = await supabase
    .from('app_feature_gates')
    .select('feature_key,min_tier');
  if (error) throw error;
  const map = { ...DEFAULT_GATES };
  for (const row of (data ?? []) as { feature_key: FeatureGateKey; min_tier: SubscriptionTier }[]) {
    if (row.feature_key in map) map[row.feature_key] = row.min_tier;
  }
  return map;
}

export async function adminSetFeatureGate(
  featureKey: FeatureGateKey,
  minTier: SubscriptionTier,
): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    const next = { ...readDemoGates(), [featureKey]: minTier };
    saveDemoGates(next);
    return;
  }
  const { error } = await supabase
    .from('app_feature_gates')
    .upsert({ feature_key: featureKey, min_tier: minTier, updated_at: new Date().toISOString() });
  if (error) throw error;
  window.dispatchEvent(new CustomEvent('air:gates-updated'));
}

export async function adminListReports(): Promise<QuestionReport[]> {
  return listQuestionReports();
}

export async function adminResolveReport(
  reportId: string,
  status: QuestionReportStatus,
): Promise<void> {
  await updateQuestionReportStatus(reportId, status);
}
