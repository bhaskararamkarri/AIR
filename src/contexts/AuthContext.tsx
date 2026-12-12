import { cancelAccountRequests } from '../lib/sessionRequests';
import {
  createContext,
  Fragment,
  useCallback,
  useRef,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { AirBrandMark } from '../components/shared/AirBrandMark';
import {
  extractOAuthUrlError,
  getGoogleOAuthRedirectUrl,
  hasOAuthCallbackParams,
  OAUTH_PENDING_KEY,
  stripOAuthParamsFromUrl,
} from '../lib/oauthPlatform';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { PrepTrack, Profile, UserRole } from '../types/database';

export interface ProfileUpdates {
  full_name?: string;
  target_year?: number;
  avatar_url?: string;
  bio?: string;
  prep_track?: PrepTrack;
  daily_goal?: number;
}

export function extractGoogleAvatarUrl(authUser: User | null | undefined): string {
  const meta = authUser?.user_metadata as Record<string, unknown> | undefined;
  const candidate =
    typeof meta?.avatar_url === 'string'
      ? meta.avatar_url.trim()
      : typeof meta?.picture === 'string'
        ? meta.picture.trim()
        : '';
  return candidate.startsWith('https://') ? candidate : '';
}

export function resolveAvatarUrl(
  profile: Profile | null | undefined,
  authUser: User | null | undefined,
): string {
  const custom = profile?.avatar_url?.trim() ?? '';
  if (custom) return custom;
  return extractGoogleAvatarUrl(authUser);
}

interface AuthContextValue {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  isDemoMode: boolean;
  isAdmin: boolean;
  needsTargetYearOnboarding: boolean;
  oauthError: string | null;
  googleAvatarUrl: string;
  resolvedAvatarUrl: string;
  clearOAuthError: () => void;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string, fullName: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  sendPhoneOtp: (phone: string) => Promise<void>;
  verifyPhoneOtp: (phone: string, token: string) => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  updatePassword: (password: string) => Promise<void>;
  signOut: () => Promise<void>;
  signOutEverywhere: () => Promise<void>;
  updateProfile: (updates: ProfileUpdates) => Promise<void>;
  uploadAvatar: (blob: Blob) => Promise<string>;
  removeAvatar: () => Promise<void>;
  completeTargetYearOnboarding: (targetYear: number, fullName?: string) => Promise<void>;
  setDemoRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const DEMO_ROLE_KEY = 'neet_portal_demo_role';
const DEMO_PROFILE_KEY = 'neet_portal_demo_profile';

function getInitialDemoProfile(): Profile {
  let role: UserRole = 'student';
  let fullName = 'NEET Aspirant (Demo)';
  let targetYear = 2026;
  let avatarUrl = '';
  let bio = '';
  let prepTrack: PrepTrack = '';
  let dailyGoal = 45;
  try {
    const savedRole = localStorage.getItem(DEMO_ROLE_KEY);
    if (savedRole === 'admin' || savedRole === 'student') role = savedRole;
    const raw = localStorage.getItem(DEMO_PROFILE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Profile>;
      if (parsed.full_name) fullName = parsed.full_name;
      if (parsed.target_year) targetYear = parsed.target_year;
      if (typeof parsed.avatar_url === 'string') avatarUrl = parsed.avatar_url;
      if (typeof parsed.bio === 'string') bio = parsed.bio;
      if (parsed.prep_track === 'class_11' || parsed.prep_track === 'class_12' || parsed.prep_track === 'dropper') {
        prepTrack = parsed.prep_track;
      }
      if (typeof parsed.daily_goal === 'number' && parsed.daily_goal >= 5) dailyGoal = parsed.daily_goal;
    }
  } catch {
    // ignore
  }
  return {
    id: 'demo-user-0001',
    full_name: fullName,
    role,
    target_year: targetYear,
    avatar_url: avatarUrl,
    bio,
    prep_track: prepTrack,
    daily_goal: dailyGoal,
    created_at: new Date().toISOString(),
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const isDemoMode =
    !isSupabaseConfigured &&
    import.meta.env.DEV &&
    import.meta.env.VITE_ENABLE_DEMO_ROLES === 'true';
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(() =>
    isDemoMode ? getInitialDemoProfile() : null,
  );
  const [loading, setLoading] = useState(Boolean(supabase));
  const [oauthError, setOauthError] = useState<string | null>(() => {
    const err = extractOAuthUrlError();
    if (err) stripOAuthParamsFromUrl();
    return err;
  });
  const [failure, setFailure] = useState('');
  const [recovery, setRecovery] = useState(false);
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const identity = useRef<string | null>(null);
  const currentUserRef = useRef<User | null>(null);
  const generation = useRef(0);
  const pending = useRef<AbortController | null>(null);

  const loadProfile = useCallback(async (id: string, authUser?: User | null) => {
    const db = supabase;
    if (!db || identity.current !== id) return;
    pending.current?.abort();
    const request = new AbortController();
    pending.current = request;
    const version = ++generation.current;
    try {
      const { data, error } = await db
        .from('profiles')
        .select('*')
        .eq('id', id)
        .abortSignal(request.signal)
        .single();
      if (version !== generation.current) return;
      if (error || data?.id !== id || !['student', 'admin'].includes(data.role)) {
        throw new Error('Your account permissions could not be verified.');
      }
      const meta = (authUser ?? currentUserRef.current)?.user_metadata;
      const merged: Profile = {
        ...(data as Profile),
        ...(meta?.target_year_selected === true && typeof meta.target_year === 'number'
          ? { target_year: meta.target_year }
          : {}),
        ...(typeof meta?.full_name === 'string' && meta.full_name.trim()
          ? { full_name: meta.full_name.trim() }
          : {}),
      };
      setProfile(merged);
      setFailure('');
    } catch {
      if (version !== generation.current) return;
      setProfile(null);
      setFailure('Your account permissions could not be verified.');
    } finally {
      if (version === generation.current) setLoading(false);
    }
  }, []);

  const clearOAuthError = useCallback(() => setOauthError(null), []);

  useEffect(() => {
    if (!supabase) return;
    let expiry: ReturnType<typeof setTimeout>;
    let deferred: ReturnType<typeof setTimeout>;
    function receive(event: string, session: Session | null) {
      clearTimeout(expiry);
      clearTimeout(deferred);
      pending.current?.abort();
      generation.current++;
      const next = session?.user ?? null;
      const changed = identity.current !== (next?.id ?? null);
      identity.current = next?.id ?? null;
      currentUserRef.current = next;
      if (changed || !next) {
        cancelAccountRequests();
        setProfile(null);
        setFailure('');
        setRecovery(false);
        setPassword('');
        setMessage('');
      }
      setUser(next);
      if (!next) {
        setLoading(false);
        return;
      }
      setOauthError(null);
      if (hasOAuthCallbackParams()) {
        stripOAuthParamsFromUrl();
      }
      if (event === 'PASSWORD_RECOVERY') setRecovery(true);
      if (changed) setLoading(true);
      const expires = (session?.expires_at ?? 0) * 1000 - Date.now();
      const expire = () => {
        cancelAccountRequests();
        generation.current++;
        pending.current?.abort();
        setLoading(false);
        setProfile(null);
        setFailure('Your session expired. Sign in again.');
      };
      if (expires <= 0) {
        expire();
        return;
      }
      expiry = setTimeout(expire, expires);
      // Supabase must release the auth event lock before the profile query begins.
      deferred = setTimeout(() => {
        void loadProfile(next.id, next);
      }, 0);
    }
    const { data } = supabase.auth.onAuthStateChange(receive);
    return () => {
      generation.current++;
      identity.current = null;
      pending.current?.abort();
      clearTimeout(expiry);
      clearTimeout(deferred);
      data.subscription.unsubscribe();
    };
  }, [loadProfile]);

  const signInWithEmail = async (email: string, password: string) => {
    if (!supabase) throw new Error('Account sign-in is unavailable on this installation.');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  };

  const signUpWithEmail = async (email: string, password: string, fullName: string) => {
    if (!supabase) throw new Error('Account sign-in is unavailable on this installation.');
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: getGoogleOAuthRedirectUrl(),
      },
    });
    if (error) throw error;
  };

  const signInWithGoogle = async () => {
    if (!supabase) throw new Error('Account sign-in is unavailable on this installation.');
    try {
      sessionStorage.setItem(OAUTH_PENDING_KEY, '1');
    } catch {
      // ignore
    }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: getGoogleOAuthRedirectUrl() },
    });
    if (error) {
      try {
        sessionStorage.removeItem(OAUTH_PENDING_KEY);
      } catch {
        // ignore
      }
      throw error;
    }
  };

  const sendPhoneOtp = async (phone: string) => {
    if (!supabase) throw new Error('Account sign-in is unavailable on this installation.');
    const { error } = await supabase.auth.signInWithOtp({
      phone,
      options: { shouldCreateUser: true },
    });
    if (error) throw error;
  };

  const verifyPhoneOtp = async (phone: string, token: string) => {
    if (!supabase) throw new Error('Account sign-in is unavailable on this installation.');
    const { error } = await supabase.auth.verifyOtp({
      phone,
      token,
      type: 'sms',
    });
    if (error) throw error;
  };

  const sendPasswordReset = async (email: string) => {
    if (!supabase) throw new Error('Account sign-in is unavailable on this installation.');
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: getGoogleOAuthRedirectUrl(),
    });
    if (error) throw error;
  };

  const updatePassword = async (newPassword: string) => {
    if (!supabase) throw new Error('Account sign-in is unavailable on this installation.');
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) throw error;
  };

  const signOut = async () => {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  const signOutEverywhere = async () => {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut({ scope: 'global' });
    if (error) throw error;
  };

  const updateProfile = async (updates: ProfileUpdates) => {
    if (isDemoMode) {
      setProfile((prev) => {
        const next: Profile = {
          ...(prev ?? getInitialDemoProfile()),
          ...updates,
        };
        try {
          localStorage.setItem(
            DEMO_PROFILE_KEY,
            JSON.stringify({
              full_name: next.full_name,
              target_year: next.target_year,
              avatar_url: next.avatar_url ?? '',
              bio: next.bio ?? '',
              prep_track: next.prep_track ?? '',
              daily_goal: next.daily_goal ?? 45,
            }),
          );
        } catch {
          // ignore
        }
        return next;
      });
      return;
    }

    if (!supabase || !user || user.id !== profile?.id)
      throw new Error('Sign in to edit your profile.');
    const epoch = generation.current;

    let updatedAuthUser: User | null = null;
    if (updates.target_year !== undefined || updates.full_name !== undefined) {
      const { data: authData, error: authError } = await supabase.auth.updateUser({
        data: {
          ...(updates.target_year !== undefined
            ? { target_year: updates.target_year, target_year_selected: true }
            : {}),
          ...(updates.full_name !== undefined ? { full_name: updates.full_name } : {}),
        },
      });
      if (authError) {
        throw new Error(authError.message || 'Unable to update your account preferences.');
      }
      updatedAuthUser = authData?.user ?? null;
      if (updatedAuthUser && identity.current === updatedAuthUser.id) {
        currentUserRef.current = updatedAuthUser;
        setUser(updatedAuthUser);
      }
    }

    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', user.id)
      .select('*')
      .single();

    if (error) {
      // If Postgres profiles UPDATE RLS/grants haven't been migrated yet on this Supabase project,
      // user_metadata in auth.users already persisted target_year/full_name cleanly above.
      const code = typeof (error as { code?: unknown }).code === 'string'
        ? (error as { code: string }).code
        : '';
      const msg = typeof (error as { message?: unknown }).message === 'string'
        ? (error as { message: string }).message
        : 'Unable to update profile.';
      const isRlsOrNoRows =
        code === 'PGRST116' ||
        code === '42501' ||
        msg.toLowerCase().includes('permission denied') ||
        msg.toLowerCase().includes('row-level security');
      if (updatedAuthUser && isRlsOrNoRows) {
        if (epoch === generation.current && identity.current === user.id) {
          setProfile((prev) => (prev ? { ...prev, ...updates } : prev));
        }
        return;
      }
      throw new Error(msg);
    }

    if (epoch === generation.current && identity.current === user.id) {
      setProfile(data as Profile);
    }
  };

  const uploadAvatar = async (blob: Blob): Promise<string> => {
    if (isDemoMode) {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Could not read cropped image.'));
        reader.readAsDataURL(blob);
      });
      await updateProfile({ avatar_url: dataUrl });
      return dataUrl;
    }

    if (!supabase || !user || user.id !== profile?.id) {
      throw new Error('Sign in to upload a profile picture.');
    }

    const path = `${user.id}/avatar.jpg`;
    const { error: uploadErr } = await supabase.storage
      .from('avatars')
      .upload(path, blob, { upsert: true, contentType: blob.type || 'image/jpeg', cacheControl: '3600' });
    if (uploadErr) throw new Error(uploadErr.message || 'Could not upload profile photo.');

    const { data } = supabase.storage.from('avatars').getPublicUrl(path);
    const cacheBusted = `${data.publicUrl}?v=${Date.now()}`;
    await updateProfile({ avatar_url: cacheBusted });
    return cacheBusted;
  };

  const removeAvatar = async (): Promise<void> => {
    if (!isDemoMode && supabase && user && user.id === profile?.id) {
      await supabase.storage.from('avatars').remove([`${user.id}/avatar.jpg`]).catch(() => {});
    }
    await updateProfile({ avatar_url: '' });
  };

  const completeTargetYearOnboarding = async (targetYear: number, fullName?: string) => {
    const trimmedName = fullName?.trim();
    await updateProfile({
      target_year: targetYear,
      ...(trimmedName ? { full_name: trimmedName } : {}),
    });
  };

  const setDemoRole = (role: UserRole) => {
    if (!isDemoMode) return;
    try {
      localStorage.setItem(DEMO_ROLE_KEY, role);
    } catch {
      // ignore
    }
    setProfile((prev) => ({
      ...(prev ?? getInitialDemoProfile()),
      role,
    }));
  };

  const isAdmin = profile?.role === 'admin' && (isDemoMode || profile.id === user?.id);
  const googleAvatarUrl = extractGoogleAvatarUrl(user);
  const resolvedAvatarUrl = resolveAvatarUrl(profile, user);
  const needsTargetYearOnboarding = Boolean(
    isSupabaseConfigured &&
      !isDemoMode &&
      user &&
      profile &&
      (profile.target_year == null || user.user_metadata?.target_year_selected !== true),
  );
  if (recovery && user && supabase) {
    return (
      <main className="account-gate">
        <div className="mb-4 flex items-center gap-2.5">
          <AirBrandMark size={30} />
          <span className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">AIR</span>
        </div>
        <form
          onSubmit={async (event) => {
            event.preventDefault();
            const { error } = await supabase!.auth.updateUser({ password });
            if (error) setMessage(error.message);
            else {
              setRecovery(false);
              setPassword('');
              setMessage('');
            }
          }}
        >
          <h1>Choose a new password</h1>
          <label>
            New password
            <input
              required
              minLength={6}
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          <button>Save password</button>
          {message && <p role="alert">{message}</p>}
        </form>
      </main>
    );
  }
  if (loading)
    return (
      <main className="account-gate" role="status">
        <div className="mb-3 flex items-center gap-2.5">
          <AirBrandMark size={30} />
          <span className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">AIR</span>
        </div>
        Checking your account…
      </main>
    );
  if (failure && user)
    return (
      <main className="account-gate">
        <div className="mb-4 flex items-center gap-2.5">
          <AirBrandMark size={30} />
          <span className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">AIR</span>
        </div>
        <h1>Account access</h1>
        <p role="alert">{failure}</p>
        <button
          onClick={async () => {
            setLoading(true);
            const result = await supabase!.auth.refreshSession();
            if (result.error || !result.data.session) {
              setLoading(false);
              setFailure('Sign in again to continue.');
            }
          }}
        >
          Retry
        </button>
        <button
          onClick={() => {
            void signOut().catch(() => setFailure('Sign-out failed. Try again.'));
          }}
        >
          Sign out
        </button>
      </main>
    );

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        isDemoMode,
        isAdmin,
        needsTargetYearOnboarding,
        oauthError,
        googleAvatarUrl,
        resolvedAvatarUrl,
        clearOAuthError,
        signInWithEmail,
        signUpWithEmail,
        signInWithGoogle,
        sendPhoneOtp,
        verifyPhoneOtp,
        sendPasswordReset,
        updatePassword,
        signOut,
        signOutEverywhere,
        updateProfile,
        uploadAvatar,
        removeAvatar,
        completeTargetYearOnboarding,
        setDemoRole,
      }}
    >
      <Fragment key={(user?.id ?? 'guest') + (isAdmin && !isDemoMode ? '-admin' : '')}>
        {children}
      </Fragment>
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
