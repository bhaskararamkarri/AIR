import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { User } from '@supabase/supabase-js';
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
  const isDemoMode = !isSupabaseConfigured || !supabase;
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(() =>
    isDemoMode ? getInitialDemoProfile() : null,
  );
  const [loading, setLoading] = useState(!isDemoMode);

  const fetchProfile = useCallback(async (uid: string) => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', uid)
      .maybeSingle();

    if (!error && data) {
      setProfile(data as Profile);
    } else {
      setProfile({
        id: uid,
        full_name: null,
        role: 'student',
        target_year: 2026,
        created_at: new Date().toISOString(),
      });
    }
  }, []);

  useEffect(() => {
    if (isDemoMode || !supabase) return;

    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      const currentUser = data.session?.user ?? null;
      setUser(currentUser);
      if (currentUser) {
        fetchProfile(currentUser.id).finally(() => {
          if (mounted) setLoading(false);
        });
      } else {
        setProfile(null);
        setLoading(false);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      if (nextUser) {
        fetchProfile(nextUser.id);
      } else {
        setProfile(null);
      }
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [isDemoMode, fetchProfile]);

  const signInWithEmail = async (email: string, password: string) => {
    if (!supabase) throw new Error('Supabase is not configured (running in Demo Mode).');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  };

  const signUpWithEmail = async (email: string, password: string, fullName: string) => {
    if (!supabase) throw new Error('Supabase is not configured (running in Demo Mode).');
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });
    if (error) throw error;
  };

  const signInWithGoogle = async () => {
    if (!supabase) throw new Error('Supabase is not configured (running in Demo Mode).');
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
    setUser(null);
    setProfile(null);
  };

  const updateProfile = async (updates: { full_name?: string; target_year?: number }) => {
    if (isDemoMode || !supabase || !user) {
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

    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', user.id)
      .select('*')
      .single();
    if (error) throw error;
    setProfile(data as Profile);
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

  const isAdmin = profile?.role === 'admin';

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
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
