import { Suspense, lazy, useEffect, type ReactNode } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AuthScreen } from './components/auth/AuthScreen';
import { TargetYearOnboardingModal } from './components/auth/TargetYearOnboardingModal';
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
  const { user, isDemoMode } = useAuth();
  if (isSupabaseConfigured && !isDemoMode && !user) {
    return <AuthScreen variant="gate" />;
  }
  return (
    <>
      {children}
      <TargetYearOnboardingModal />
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
