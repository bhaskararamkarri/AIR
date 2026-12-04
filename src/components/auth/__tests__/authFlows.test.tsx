import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Session, User } from '@supabase/supabase-js';
import { AuthGate } from '../../../App';
import { AuthProvider } from '../../../contexts/AuthContext';
import { ThemeProvider } from '../../../contexts/ThemeContext';
import { normalizePhoneNumber } from '../AuthScreen';

type AuthListener = (event: string, session: Session | null) => void;

const mockState = vi.hoisted(() => {
  let listener: AuthListener | null = null;
  let currentProfile = {
    id: 'user-123',
    full_name: '',
    role: 'student',
    target_year: null as number | null,
    created_at: '2026-12-01T00:00:00Z',
  };

  let failProfileUpdateWithRls = false;

  const fromMock = vi.fn(() => ({
    select: vi.fn(() => ({
      eq: vi.fn(() => ({
        abortSignal: vi.fn(() => ({
          single: vi.fn(async () => ({ data: { ...currentProfile }, error: null })),
        })),
      })),
    })),
    update: vi.fn((updates: { target_year?: number; full_name?: string }) => {
      if (!failProfileUpdateWithRls) {
        currentProfile = { ...currentProfile, ...updates };
      }
      return {
        eq: vi.fn(() => ({
          select: vi.fn(() => ({
            single: vi.fn(async () =>
              failProfileUpdateWithRls
                ? {
                    data: null,
                    error: {
                      code: 'PGRST116',
                      message: 'Cannot coerce the result to a single JSON object',
                    },
                  }
                : { data: { ...currentProfile }, error: null },
            ),
          })),
        })),
      };
    }),
  }));

  const auth = {
    onAuthStateChange: vi.fn((cb: AuthListener) => {
      listener = cb;
      setTimeout(() => cb('INITIAL_SESSION', null), 0);
      return {
        data: {
          subscription: {
            unsubscribe: vi.fn(() => {
              listener = null;
            }),
          },
        },
      };
    }),
    signInWithOAuth: vi.fn(async () => ({ data: {}, error: null })),
    signInWithOtp: vi.fn(async () => ({ data: {}, error: null })),
    verifyOtp: vi.fn(async () => ({ data: {}, error: null })),
    signInWithPassword: vi.fn(async () => ({ data: {}, error: null })),
    signUp: vi.fn(async () => ({ data: {}, error: null })),
    resetPasswordForEmail: vi.fn(async () => ({ data: {}, error: null })),
    updateUser: vi.fn(async ({ data }: { data: Record<string, unknown> }) => ({
      data: {
        user: {
          id: 'user-123',
          phone: '+919876543210',
          user_metadata: data,
        } as unknown as User,
      },
      error: null,
    })),
    signOut: vi.fn(async () => ({ error: null })),
    refreshSession: vi.fn(async () => ({ data: { session: null }, error: null })),
  };

  return {
    auth,
    fromMock,
    emit(event: string, session: Session | null) {
      listener?.(event, session);
    },
    resetProfile(overrides?: Partial<typeof currentProfile>) {
      failProfileUpdateWithRls = false;
      currentProfile = {
        id: 'user-123',
        full_name: '',
        role: 'student',
        target_year: null,
        created_at: '2026-12-01T00:00:00Z',
        ...overrides,
      };
    },
    setFailProfileUpdateWithRls(value: boolean) {
      failProfileUpdateWithRls = value;
    },
  };
});

vi.mock('../../../lib/supabase', () => ({
  isSupabaseConfigured: true,
  supabase: {
    auth: mockState.auth,
    from: mockState.fromMock,
  },
}));

function renderGate() {
  return render(
    <ThemeProvider>
      <AuthProvider>
        <AuthGate>
          <div data-testid="protected-app">Unlocked Study Desk</div>
        </AuthGate>
      </AuthProvider>
    </ThemeProvider>,
  );
}

describe('AIR Authentication Gate, Providers & Target Year Onboarding', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockState.resetProfile();
    localStorage.clear();
  });

  it('normalizes Indian and international phone numbers to E.164', () => {
    expect(normalizePhoneNumber('+91', '98765 43210')).toBe('+919876543210');
    expect(normalizePhoneNumber('+91', '09876543210')).toBe('+919876543210');
    expect(normalizePhoneNumber('+91', '+1 (415) 555-2671')).toBe('+14155552671');
  });

  it('blocks unauthenticated users at Required Login Gate and triggers Google OAuth', async () => {
    renderGate();

    expect(await screen.findByText('Sign in to your study desk')).toBeInTheDocument();
    expect(screen.queryByTestId('protected-app')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Continue with Google/i }));
    await waitFor(() => {
      expect(mockState.auth.signInWithOAuth).toHaveBeenCalledWith({
        provider: 'google',
        options: { redirectTo: window.location.origin + '/profile' },
      });
    });
  });

  it('supports Phone OTP send & 6-digit verification and Email sign-up/sign-in', async () => {
    renderGate();
    await screen.findByText('Sign in to your study desk');

    fireEvent.change(screen.getByLabelText(/Mobile number/i), {
      target: { value: '9876543210' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Send 6-digit OTP/i }));

    await waitFor(() => {
      expect(mockState.auth.signInWithOtp).toHaveBeenCalledWith({
        phone: '+919876543210',
        options: { shouldCreateUser: true },
      });
    });
    expect(await screen.findByLabelText(/Enter 6-digit verification code/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Enter 6-digit verification code/i), {
      target: { value: '123456' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Verify & sign in/i }));

    await waitFor(() => {
      expect(mockState.auth.verifyOtp).toHaveBeenCalledWith({
        phone: '+919876543210',
        token: '123456',
        type: 'sms',
      });
    });

    // Switch to Email Create Account
    fireEvent.click(screen.getByRole('tab', { name: /Email/i }));
    fireEvent.click(screen.getByRole('button', { name: /Create account/i }));
    fireEvent.change(screen.getByPlaceholderText('Full name'), {
      target: { value: 'Aarav Sharma' },
    });
    fireEvent.change(screen.getByPlaceholderText('Email address'), {
      target: { value: 'aarav@example.com' },
    });
    fireEvent.change(screen.getByPlaceholderText(/Password \(min 6 characters\)/i), {
      target: { value: 'secret123' },
    });
    fireEvent.submit(screen.getByPlaceholderText('Email address').closest('form')!);

    await waitFor(() => {
      expect(mockState.auth.signUp).toHaveBeenCalledWith({
        email: 'aarav@example.com',
        password: 'secret123',
        options: {
          data: { full_name: 'Aarav Sharma' },
          emailRedirectTo: window.location.origin + '/profile',
        },
      });
    });
  });

  it('asks "Which year are you preparing for NEET-UG?" right after first sign-in and saves choice', async () => {
    renderGate();
    await screen.findByText('Sign in to your study desk');

    const fakeSession = {
      expires_at: Math.floor(Date.now() / 1000) + 3600,
      user: {
        id: 'user-123',
        phone: '+919876543210',
        user_metadata: {},
      },
    } as unknown as Session;

    await act(async () => {
      mockState.emit('SIGNED_IN', fakeSession);
    });

    expect(
      await screen.findByText('Which year are you preparing for NEET-UG?'),
    ).toBeInTheDocument();
    expect(screen.getByTestId('protected-app')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Your name/i), {
      target: { value: 'Diya Patel' },
    });
    fireEvent.click(screen.getByRole('radio', { name: /NEET 2027/i }));
    fireEvent.click(screen.getByRole('button', { name: /Continue to study desk/i }));

    await waitFor(() => {
      expect(mockState.auth.updateUser).toHaveBeenCalledWith({
        data: {
          target_year: 2027,
          target_year_selected: true,
          full_name: 'Diya Patel',
        },
      });
    });

    await waitFor(() => {
      expect(screen.queryByText('Which year are you preparing for NEET-UG?')).toBeNull();
    });
  });

  it('persists NEET target year via auth user_metadata even if Postgres profiles UPDATE is blocked by RLS', async () => {
    mockState.setFailProfileUpdateWithRls(true);
    mockState.resetProfile({ target_year: 2026, full_name: 'Student' });
    mockState.setFailProfileUpdateWithRls(true);

    renderGate();
    await screen.findByText('Sign in to your study desk');

    const fakeSession = {
      expires_at: Math.floor(Date.now() / 1000) + 3600,
      user: {
        id: 'user-123',
        email: 'student@example.com',
        user_metadata: {},
      },
    } as unknown as Session;

    await act(async () => {
      mockState.emit('SIGNED_IN', fakeSession);
    });

    expect(
      await screen.findByText('Which year are you preparing for NEET-UG?'),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('radio', { name: /NEET 2027/i }));
    fireEvent.click(screen.getByRole('button', { name: /Continue to study desk/i }));

    await waitFor(() => {
      expect(mockState.auth.updateUser).toHaveBeenCalledWith({
        data: {
          target_year: 2027,
          target_year_selected: true,
        },
      });
    });

    await waitFor(() => {
      expect(screen.queryByText('Which year are you preparing for NEET-UG?')).toBeNull();
    });
    expect(screen.queryByText('Unable to save your target year.')).toBeNull();
  });
});
