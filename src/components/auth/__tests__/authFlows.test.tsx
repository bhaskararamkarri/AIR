import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Session, User } from '@supabase/supabase-js';
import { AuthGate, OAuthReturnRouter } from '../../../App';
import { AuthProvider, resolveAvatarUrl } from '../../../contexts/AuthContext';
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
  const originalUserAgent = navigator.userAgent;

  beforeEach(() => {
    vi.clearAllMocks();
    mockState.resetProfile();
    localStorage.clear();
    sessionStorage.clear();
    window.history.replaceState({}, '', '/');
  });

  afterEach(() => {
    Object.defineProperty(window.navigator, 'userAgent', {
      value: originalUserAgent,
      configurable: true,
    });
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

  it('surfaces Google OAuth redirect error parameters cleanly and clears URL params', async () => {
    window.history.replaceState(
      {},
      '',
      '/profile?error=access_denied&error_description=User+denied+access',
    );

    renderGate();

    expect(
      await screen.findByText('Google sign-in was cancelled. Try again or continue with Email.'),
    ).toBeInTheDocument();
    expect(window.location.search).toBe('');
  });

  it('shows Open in Chrome escape hatch inside Android embedded WebViews', async () => {
    Object.defineProperty(window.navigator, 'userAgent', {
      value:
        'Mozilla/5.0 (Linux; Android 14; Pixel 8 Build/AP1A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/126.0.0.0 Mobile Safari/537.36',
      configurable: true,
    });

    renderGate();
    await screen.findByText('Sign in to your study desk');

    const chromeLink = screen.getByRole('link', { name: /Open in Chrome for Google Sign-In/i });
    expect(chromeLink.getAttribute('href')).toContain('intent://');
    expect(chromeLink.getAttribute('href')).toContain('package=com.android.chrome');
  });

  it('redirects back to Home study desk after Google OAuth completes on /profile', async () => {
    mockState.resetProfile({ target_year: 2027, full_name: 'Student' });
    sessionStorage.setItem('air_oauth_pending', '1');

    render(
      <ThemeProvider>
        <AuthProvider>
          <AuthGate>
            <MemoryRouter initialEntries={['/profile']}>
              <OAuthReturnRouter />
              <Routes>
                <Route path="/" element={<div data-testid="home-landed">Home Desk</div>} />
                <Route path="/profile" element={<div data-testid="profile-route">Profile</div>} />
              </Routes>
            </MemoryRouter>
          </AuthGate>
        </AuthProvider>
      </ThemeProvider>,
    );

    await screen.findByText('Sign in to your study desk');

    const fakeSession = {
      expires_at: Math.floor(Date.now() / 1000) + 3600,
      user: {
        id: 'user-123',
        email: 'student@example.com',
        user_metadata: { target_year: 2027, target_year_selected: true },
      },
    } as unknown as Session;

    await act(async () => {
      mockState.emit('SIGNED_IN', fakeSession);
    });

    expect(await screen.findByTestId('home-landed')).toBeInTheDocument();
    expect(sessionStorage.getItem('air_oauth_pending')).toBeNull();
  });

  it('strips #access_token hash cleanly when Google OAuth lands directly on root /', async () => {
    mockState.resetProfile({ target_year: 2027, full_name: 'Student' });
    window.history.replaceState({}, '', '/#access_token=jwt_tok&expires_in=3600&token_type=bearer');

    renderGate();
    await screen.findByText('Sign in to your study desk');

    const fakeSession = {
      expires_at: Math.floor(Date.now() / 1000) + 3600,
      user: {
        id: 'user-123',
        email: 'student@example.com',
        user_metadata: { target_year: 2027, target_year_selected: true },
      },
    } as unknown as Session;

    await act(async () => {
      mockState.emit('SIGNED_IN', fakeSession);
    });

    expect(await screen.findByTestId('protected-app')).toBeInTheDocument();
    expect(window.location.hash).toBe('');
  });

  it('defaults to Google/Gmail profile picture unless user uploaded a custom avatar', () => {
    const googleUser = {
      id: 'u-1',
      user_metadata: { avatar_url: 'https://lh3.googleusercontent.com/gmail-photo' },
    } as unknown as User;
    expect(resolveAvatarUrl({ id: 'u-1', full_name: 'Student', role: 'student', target_year: 2026, created_at: '' }, googleUser))
      .toBe('https://lh3.googleusercontent.com/gmail-photo');
    expect(resolveAvatarUrl({ id: 'u-1', full_name: 'Student', role: 'student', target_year: 2026, avatar_url: 'https://cdn.example.com/custom.jpg', created_at: '' }, googleUser))
      .toBe('https://cdn.example.com/custom.jpg');
    expect(resolveAvatarUrl({ id: 'u-1', full_name: 'Student', role: 'student', target_year: 2026, created_at: '' }, { id: 'u-1', user_metadata: {} } as unknown as User))
      .toBe('');
  });
});
