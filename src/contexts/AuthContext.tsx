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
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { Profile, UserRole } from '../types/database';

interface AuthContextValue {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  isDemoMode: boolean;
  isAdmin: boolean;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string, fullName: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (updates: { full_name?: string; target_year?: number }) => Promise<void>;
  setDemoRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const DEMO_ROLE_KEY = 'neet_portal_demo_role';
const DEMO_PROFILE_KEY = 'neet_portal_demo_profile';

function getInitialDemoProfile(): Profile {
  let role: UserRole = 'student';
  let fullName = 'NEET Aspirant (Demo)';
  let targetYear = 2026;
  try {
    const savedRole = localStorage.getItem(DEMO_ROLE_KEY);
    if (savedRole === 'admin' || savedRole === 'student') role = savedRole;
    const raw = localStorage.getItem(DEMO_PROFILE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { full_name?: string; target_year?: number };
      if (parsed.full_name) fullName = parsed.full_name;
      if (parsed.target_year) targetYear = parsed.target_year;
    }
  } catch {
    // ignore
  }
  return {
    id: 'demo-user-0001',
    full_name: fullName,
    role,
    target_year: targetYear,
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
  const [failure, setFailure] = useState('');
  const [recovery, setRecovery] = useState(false);
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const identity = useRef<string | null>(null);
  const generation = useRef(0);
  const pending = useRef<AbortController | null>(null);

  const loadProfile = useCallback(async (id: string) => {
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
      setProfile(data as Profile);
      setFailure('');
    } catch {
      if (version !== generation.current) return;
      setProfile(null);
      setFailure('Your account permissions could not be verified.');
    } finally {
      if (version === generation.current) setLoading(false);
    }
  }, []);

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
        void loadProfile(next.id);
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
        emailRedirectTo: window.location.origin + '/profile',
      },
    });
    if (error) throw error;
  };

  const signInWithGoogle = async () => {
    if (!supabase) throw new Error('Account sign-in is unavailable on this installation.');
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin + '/profile' },
    });
    if (error) throw error;
  };

  const signOut = async () => {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  const updateProfile = async (updates: { full_name?: string; target_year?: number }) => {
    if (isDemoMode) {
      setProfile((prev) => {
        const next: Profile = {
          ...(prev ?? getInitialDemoProfile()),
          ...updates,
        };
        try {
          localStorage.setItem(
            DEMO_PROFILE_KEY,
            JSON.stringify({ full_name: next.full_name, target_year: next.target_year }),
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
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', user.id)
      .select('*')
      .single();
    if (error) throw error;
    if (epoch === generation.current && identity.current === user.id) setProfile(data as Profile);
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
  if (recovery && user && supabase) {
    return (
      <main className="account-gate">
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
        Checking your account…
      </main>
    );
  if (failure && user)
    return (
      <main className="account-gate">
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
        signInWithEmail,
        signUpWithEmail,
        signInWithGoogle,
        signOut,
        updateProfile,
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
