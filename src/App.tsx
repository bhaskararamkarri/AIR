import { Suspense, lazy, useEffect, type ReactNode } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AuthScreen } from './components/auth/AuthScreen';
import { TargetYearOnboardingModal } from './components/auth/TargetYearOnboardingModal';
import { WebUpdateChecker } from './components/shared/WebUpdateChecker';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { RouteScroll } from './components/layout/RouteScroll';
import { hasOAuthCallbackParams, OAUTH_PENDING_KEY, stripOAuthParamsFromUrl } from './lib/oauthPlatform';
import { isSupabaseConfigured } from './lib/supabase';
import { HomePage } from './pages/HomePage';

const SubjectBrowserPage = lazy(() =>
  import('./pages/SubjectBrowserPage').then((m) => ({ default: m.SubjectBrowserPage })),
);
const ChapterWorkspacePage = lazy(() =>
  import('./pages/ChapterWorkspacePage').then((m) => ({ default: m.ChapterWorkspacePage })),
);
const TestsHubPage = lazy(() =>
  import('./pages/TestsHubPage').then((m) => ({ default: m.TestsHubPage })),
);
const TestEnginePage = lazy(() =>
  import('./pages/TestEnginePage').then((m) => ({ default: m.TestEnginePage })),
);
const ProfilePage = lazy(() =>
  import('./pages/ProfilePage').then((m) => ({ default: m.ProfilePage })),
);
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));

function PageFallback() {
  return (
    <div className="min-h-dvh flex items-center justify-center bg-[var(--bg-canvas)] font-mono text-xs text-[var(--text-secondary)]">
      Loading AIR...
    </div>
  );
}

export function OAuthReturnRouter() {
  const { user, loading } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (loading || !user) return;
    let pending = false;
    try {
      pending = sessionStorage.getItem(OAUTH_PENDING_KEY) === '1';
    } catch {
      // ignore
    }
    if (
      pathname === '/auth/callback' ||
      (pathname === '/profile' && (pending || hasOAuthCallbackParams()))
    ) {
      try {
        sessionStorage.removeItem(OAUTH_PENDING_KEY);
      } catch {
        // ignore
      }
      stripOAuthParamsFromUrl();
      navigate('/', { replace: true });
    }
  }, [loading, user, pathname, navigate]);

  return null;
}

export function AuthGate({ children }: { children: ReactNode }) {
  const { user, profile, isDemoMode, signOut } = useAuth();
  if (isSupabaseConfigured && !isDemoMode && !user) {
    return <AuthScreen variant="gate" />;
  }
  if (profile?.is_suspended && profile.role !== 'admin') {
    return (
      <main className="air-glass-shell air-auth-shell min-h-dvh flex items-center justify-center p-4">
        <div className="air-bento-card max-w-md w-full p-6 text-center space-y-4">
          <h1 className="text-lg font-extrabold text-[var(--text-primary)]">
            Account paused by AIR admin
          </h1>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            Your study account access is currently suspended. Contact your AIR administrator to
            restore access.
          </p>
          <button
            type="button"
            onClick={() => void signOut()}
            className="interactive-control h-10 rounded-full px-5 text-xs font-bold"
            style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--cta-fg)' }}
          >
            Sign out
          </button>
        </div>
      </main>
    );
  }
  return (
    <>
      {children}
      <TargetYearOnboardingModal />
      <WebUpdateChecker />
    </>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <ThemeProvider>
          <AuthProvider>
            <AuthGate>
              <BrowserRouter>
                <RouteScroll />
                <OAuthReturnRouter />
                <Suspense fallback={<PageFallback />}>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/auth/callback" element={<HomePage />} />
                    <Route path="/subjects" element={<Navigate to="/subjects/all" replace />} />
                    <Route path="/subjects/:subject" element={<SubjectBrowserPage />} />
                    <Route path="/chapter/:slug" element={<ChapterWorkspacePage />} />
                    <Route path="/tests" element={<TestsHubPage />} />
                    <Route path="/test/:mode/:id" element={<TestEnginePage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/admin" element={<AdminPage />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </Suspense>
              </BrowserRouter>
            </AuthGate>
          </AuthProvider>
        </ThemeProvider>
      </LazyMotion>
    </MotionConfig>
  );
}

export default App;
