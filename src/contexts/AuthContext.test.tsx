import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { AuthProvider, useAuth } from './AuthContext';

type TestSession = { user: { id: string }; expires_at: number } | null;
type ProfileResult = { data: { id: string; role: string } | null; error: unknown };
const auth = vi.hoisted(() => ({
  onAuthStateChange: vi.fn(),
  single: vi.fn(),
  signInWithOAuth: vi.fn(),
}));
vi.mock('../lib/supabase', () => ({
  isSupabaseConfigured: true,
  supabase: {
    auth,
    from: () => ({
      select: () => ({ eq: () => ({ abortSignal: () => ({ single: auth.single }) }) }),
    }),
  },
}));
function Status() {
  const { user, isAdmin, signInWithGoogle } = useAuth();
  if (!user) return <><span>Guest</span><button onClick={signInWithGoogle}>Continue with Google</button></>;
  return <div>{user.id + (isAdmin ? ' CMS' : ' study')}</div>;
}
function setup() {
  let receive!: (event: string, session: TestSession) => void;
  auth.onAuthStateChange.mockImplementation((fn) => {
    receive = fn;
    return { data: { subscription: { unsubscribe: vi.fn() } } };
  });
  render(
    <AuthProvider>
      <Status />
    </AuthProvider>,
  );
  return (id: string | null, event = 'SIGNED_IN', expires = Date.now() / 1000 + 60) =>
    act(() => receive(event, id ? { user: { id }, expires_at: expires } : null));
}
afterEach(() => vi.resetAllMocks());

it('discards an earlier account lookup after switching accounts or signing out', async () => {
  let resolve!: (result: ProfileResult) => void;
  auth.single.mockReturnValueOnce(
    new Promise<ProfileResult>((r) => {
      resolve = r;
    }),
  );
  const change = setup();
  change('old');
  await waitFor(() => expect(auth.single).toHaveBeenCalledTimes(1));
  auth.single.mockResolvedValueOnce({ data: { id: 'new', role: 'student' } });
  change('new');
  await screen.findByText('new study');
  await act(async () => resolve({ data: { id: 'old', role: 'admin' }, error: null }));
  expect(screen.queryByText(/CMS/)).toBeNull();
  change(null, 'SIGNED_OUT');
  expect(screen.getByText('Guest')).toBeVisible();
});
it('closes protected views on a missing, unreadable, or mismatched profile', async () => {
  const change = setup();
  for (const data of [null, { id: 'another', role: 'admin' }, { id: 'a', role: 'unknown' }]) {
    auth.single.mockResolvedValueOnce({ data });
    change('a');
    await screen.findByRole('button', { name: 'Retry' });
    expect(screen.queryByText(/study|CMS/)).toBeNull();
    change(null, 'SIGNED_OUT');
  }
});
it('closes an existing admin view on expiry and reloads the role on refresh', async () => {
  auth.single.mockResolvedValueOnce({ data: { id: 'a', role: 'admin' } });
  const change = setup();
  change('a');
  await screen.findByText('a CMS');
  change('a', 'TOKEN_REFRESHED', Date.now() / 1000 - 1);
  await screen.findByText('Your session expired. Sign in again.');
  expect(screen.queryByText('a CMS')).toBeNull();
  auth.single.mockResolvedValueOnce({ data: { id: 'a', role: 'student' } });
  change('a', 'TOKEN_REFRESHED');
  await screen.findByText('a study');
});
it('keeps password recovery reachable before profile resolution', () => {
  const change = setup();
  change('a', 'PASSWORD_RECOVERY');
  expect(screen.getByLabelText('New password')).toBeVisible();
  change(null, 'SIGNED_OUT');
  expect(screen.getByText('Guest')).toBeVisible();
});

it('starts Google OAuth and resolves the returned identity through its stored profile', async () => {
  auth.signInWithOAuth.mockResolvedValue({ error: null });
  const change = setup();
  change(null, 'INITIAL_SESSION');
  fireEvent.click(screen.getByRole('button', { name: 'Continue with Google' }));
  expect(auth.signInWithOAuth).toHaveBeenCalledWith({
    provider: 'google', options: { redirectTo: window.location.origin + '/profile' },
  });
  auth.single.mockResolvedValue({ data: { id: 'google-identity', role: 'student' } });
  change('google-identity');
  expect(await screen.findByText('google-identity study')).toBeVisible();
});
