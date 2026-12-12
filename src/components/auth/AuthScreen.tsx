import { GlassCard } from '../liquid-glass/glass-card';
import { GlassButton } from '../liquid-glass/glass-button';
import { useEffect, useState, type FormEvent } from 'react';
import { ExternalLink, KeyRound, LogIn, Mail, Moon, Phone, Sparkles, Sun } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { themeNames, useTheme } from '../../contexts/ThemeContext';
import {
  buildAndroidChromeIntentUrl,
  isAndroidUserAgent,
  isEmbeddedWebView,
} from '../../lib/oauthPlatform';
import { AirBrandMark } from '../shared/AirBrandMark';

const COUNTRY_CODES = [
  { code: '+91', label: 'India (+91)' },
  { code: '+1', label: 'US / Canada (+1)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+971', label: 'UAE (+971)' },
  { code: '+65', label: 'Singapore (+65)' },
];

export function normalizePhoneNumber(countryCode: string, rawInput: string): string {
  const cleaned = rawInput.trim().replace(/[\s()-]/g, '');
  if (!cleaned) return '';
  if (cleaned.startsWith('+')) {
    const digits = cleaned.slice(1).replace(/\D/g, '');
    return digits ? `+${digits}` : '';
  }
  const digits = cleaned.replace(/\D/g, '').replace(/^0+/, '');
  if (!digits) return '';
  return `${countryCode}${digits}`;
}

function isValidE164(phone: string): boolean {
  return /^\+[1-9]\d{7,14}$/.test(phone);
}

function formatAuthError(err: unknown): string {
  const msg =
    err instanceof Error
      ? err.message
      : typeof err === 'object' &&
          err !== null &&
          'message' in err &&
          typeof (err as { message: unknown }).message === 'string'
        ? (err as { message: string }).message
        : 'Authentication failed. Please try again.';
  const lower = msg.toLowerCase();
  if (lower.includes('phone provider') || lower.includes('sms') && lower.includes('disabled')) {
    return 'Phone SMS login needs an SMS provider (such as Twilio) enabled in Supabase Auth. You can sign in right away with Google or Email.';
  }
  if (lower.includes('unsupported phone provider')) {
    return 'Phone SMS provider is not configured in Supabase yet. Configure an SMS provider in Supabase Auth or sign in with Google or Email.';
  }
  return msg;
}

interface AuthScreenProps {
  variant?: 'gate' | 'card';
}

export function AuthScreen({ variant = 'gate' }: AuthScreenProps) {
  const {
    oauthError,
    clearOAuthError,
    signInWithGoogle,
    sendPhoneOtp,
    verifyPhoneOtp,
    signInWithEmail,
    signUpWithEmail,
    sendPasswordReset,
  } = useAuth();
  const { next, toggleTheme } = useTheme();
  const ThemeIcon = next === 'light' ? Sun : next === 'oled' ? Sparkles : Moon;
  const embeddedWebView = isEmbeddedWebView();
  const androidChromeIntent = isAndroidUserAgent() ? buildAndroidChromeIntentUrl() : null;

  const [method, setMethod] = useState<'phone' | 'email'>('phone');
  const [emailMode, setEmailMode] = useState<'signin' | 'signup'>('signin');

  // Phone OTP state
  const [countryCode, setCountryCode] = useState('+91');
  const [phoneInput, setPhoneInput] = useState('');
  const [otpSentTo, setOtpSentTo] = useState<string | null>(null);
  const [otpCode, setOtpCode] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);

  // Email / Password state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setResendCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [resendCooldown]);

  const clearFeedback = () => {
    setError(null);
    setNotice(null);
    clearOAuthError();
  };

  const visibleError = error ?? oauthError;

  const handleGoogleSignIn = async () => {
    clearFeedback();
    setBusy(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(formatAuthError(err));
      setBusy(false);
    }
  };

  const handleSendOtp = async (e: FormEvent) => {
    e.preventDefault();
    clearFeedback();
    const formatted = normalizePhoneNumber(countryCode, phoneInput);
    if (!isValidE164(formatted)) {
      setError('Enter a valid 10-digit mobile number (or full E.164 number with +).');
      return;
    }
    setBusy(true);
    try {
      await sendPhoneOtp(formatted);
      setOtpSentTo(formatted);
      setOtpCode('');
      setResendCooldown(30);
      setNotice(`6-digit verification code sent to ${formatted}`);
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleVerifyOtp = async (e: FormEvent) => {
    e.preventDefault();
    if (!otpSentTo) return;
    clearFeedback();
    const cleanedOtp = otpCode.replace(/\D/g, '');
    if (cleanedOtp.length < 4) {
      setError('Enter the 6-digit OTP code sent to your phone.');
      return;
    }
    setBusy(true);
    try {
      await verifyPhoneOtp(otpSentTo, cleanedOtp);
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleResendOtp = async () => {
    if (!otpSentTo || resendCooldown > 0 || busy) return;
    clearFeedback();
    setBusy(true);
    try {
      await sendPhoneOtp(otpSentTo);
      setResendCooldown(30);
      setNotice(`New verification code sent to ${otpSentTo}`);
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleEmailSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearFeedback();
    setBusy(true);
    try {
      if (emailMode === 'signin') {
        await signInWithEmail(email.trim(), password);
      } else {
        await signUpWithEmail(email.trim(), password, fullName.trim());
        setNotice(
          'Account created. If email confirmation is enabled, check your inbox or sign in directly.',
        );
      }
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleForgotPassword = async () => {
    clearFeedback();
    const trimmed = email.trim();
    if (!trimmed) {
      setError('Enter your email address above first to reset your password.');
      return;
    }
    setBusy(true);
    try {
      await sendPasswordReset(trimmed);
      setNotice('Password reset link sent. Check your inbox.');
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const card = (
    <GlassCard role="region" material="clear" tint={0.91}
      aria-label="Account authentication"
      className="surface-card w-full max-w-md rounded-2xl p-6 space-y-5"
    >
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <AirBrandMark size={28} />
            <span className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">
              AIR
            </span>
            <span className="font-mono text-[10px] text-[var(--text-muted)]">NEET-UG</span>
          </div>
          {variant === 'gate' && (
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${next} mode (${themeNames[next]})`}
              className="interactive-control flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <ThemeIcon className="h-4 w-4" strokeWidth={1.5} />
            </button>
          )}
        </div>
        <h1 className="text-xl font-semibold tracking-tight text-[var(--text-primary)] pt-1">
          Sign in to your study desk
        </h1>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          Sync your 79 NCERT chapters, daily streak, 2019–2025 PYQs, and performance guide across devices
        </p>
      </div>

      {/* Google OAuth */}
      <GlassButton material="tinted" size="lg"
        type="button"
        disabled={busy}
        onClick={handleGoogleSignIn}
        className="interactive-control flex h-11 w-full items-center justify-center gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-card)] disabled:opacity-60"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
          />
          <path
            fill="#FBBC05"
            d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
          />
          <path
            fill="#EA4335"
            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
          />
        </svg>
        <span>Continue with Google</span>
      </GlassButton>

      {embeddedWebView && (
        <div
          role="note"
          className="rounded-xl border border-[var(--semantic-warn)]/40 bg-[var(--semantic-warn-soft)] p-3 space-y-2 text-xs text-[var(--text-primary)]"
        >
          <p className="leading-relaxed">
            Google blocks sign-in inside in-app browsers. Open AIR in Chrome or your system browser to sign in with Google.
          </p>
          {androidChromeIntent && (
            <a
              href={androidChromeIntent}
              className="interactive-control inline-flex items-center gap-1.5 font-medium text-[var(--accent-primary)] hover:underline"
            >
              <span>Open in Chrome for Google Sign-In</span>
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
          )}
        </div>
      )}

      <div className="relative flex items-center py-0.5">
        <div className="flex-1 border-t border-[var(--border-subtle)]" />
        <span className="px-3 text-[11px] font-medium text-[var(--text-muted)]">or continue with</span>
        <div className="flex-1 border-t border-[var(--border-subtle)]" />
      </div>

      {/* Auth Method Switcher */}
      <div
        role="tablist"
        aria-label="Authentication methods"
        className="grid grid-cols-2 gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={method === 'phone'}
          onClick={() => {
            setMethod('phone');
            clearFeedback();
          }}
          className={`interactive-control flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg text-xs font-medium ${
            method === 'phone'
              ? 'bg-[var(--cta-bg)] text-[var(--cta-fg)]'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Phone className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>Phone OTP</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={method === 'email'}
          onClick={() => {
            setMethod('email');
            clearFeedback();
          }}
          className={`interactive-control flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg text-xs font-medium ${
            method === 'email'
              ? 'bg-[var(--cta-bg)] text-[var(--cta-fg)]'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>Email</span>
        </button>
      </div>

      {visibleError && (
        <p
          role="alert"
          className="rounded-lg border border-[var(--semantic-neg)]/40 bg-[var(--semantic-neg-soft)] p-3 text-xs leading-relaxed text-[var(--semantic-neg)]"
        >
          {visibleError}
        </p>
      )}
      {notice && (
        <p
          role="status"
          className="rounded-lg border border-[var(--semantic-pos)]/40 bg-[var(--semantic-pos-soft)] p-3 text-xs leading-relaxed text-[var(--semantic-pos)]"
        >
          {notice}
        </p>
      )}

      {/* Phone OTP Form */}
      {method === 'phone' && !otpSentTo && (
        <form onSubmit={handleSendOtp} className="space-y-3">
          <div className="space-y-1.5">
            <label htmlFor="auth-phone" className="block text-xs font-medium text-[var(--text-secondary)]">
              Mobile number
            </label>
            <div className="flex gap-2">
              <select
                aria-label="Country dial code"
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className="h-11 shrink-0 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 text-xs font-medium text-[var(--text-primary)]"
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code}
                  </option>
                ))}
              </select>
              <input
                id="auth-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                placeholder="98765 43210"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                className="h-11 min-w-0 flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={busy}
            className="interactive-control flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--cta-bg)] text-sm font-medium text-[var(--cta-fg)] disabled:opacity-60"
          >
            <Phone className="h-4 w-4" strokeWidth={1.5} />
            <span>{busy ? 'Sending OTP...' : 'Send 6-digit OTP'}</span>
          </button>
        </form>
      )}

      {method === 'phone' && otpSentTo && (
        <form onSubmit={handleVerifyOtp} className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono text-[var(--text-secondary)] tabular-nums">{otpSentTo}</span>
            <button
              type="button"
              onClick={() => {
                setOtpSentTo(null);
                setOtpCode('');
                clearFeedback();
              }}
              className="font-medium text-[var(--accent-primary)] hover:underline"
            >
              Change number
            </button>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="auth-otp" className="block text-xs font-medium text-[var(--text-secondary)]">
              Enter 6-digit verification code
            </label>
            <input
              id="auth-otp"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              required
              placeholder="000000"
              value={otpCode}
              onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
              className="h-11 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-center font-mono text-base tracking-[0.35em] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] tabular-nums"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="interactive-control flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--cta-bg)] text-sm font-medium text-[var(--cta-fg)] disabled:opacity-60"
          >
            <KeyRound className="h-4 w-4" strokeWidth={1.5} />
            <span>{busy ? 'Verifying...' : 'Verify & sign in'}</span>
          </button>
          <button
            type="button"
            disabled={busy || resendCooldown > 0}
            onClick={handleResendOtp}
            className="interactive-control w-full py-1.5 text-center text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-60"
          >
            {resendCooldown > 0 ? `Resend OTP in ${resendCooldown}s` : 'Resend OTP'}
          </button>
        </form>
      )}

      {/* Email + Password Form */}
      {method === 'email' && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1">
            <button
              type="button"
              onClick={() => {
                setEmailMode('signin');
                clearFeedback();
              }}
              className={`interactive-control min-h-[34px] rounded-md text-xs font-medium ${
                emailMode === 'signin'
                  ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => {
                setEmailMode('signup');
                clearFeedback();
              }}
              className={`interactive-control min-h-[34px] rounded-md text-xs font-medium ${
                emailMode === 'signup'
                  ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              Create account
            </button>
          </div>

          <form onSubmit={handleEmailSubmit} className="space-y-2.5">
            {emailMode === 'signup' && (
              <input
                type="text"
                required
                placeholder="Full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="h-11 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            )}
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
            <input
              type="password"
              required
              minLength={6}
              autoComplete={emailMode === 'signup' ? 'new-password' : 'current-password'}
              placeholder="Password (min 6 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
            <button
              type="submit"
              disabled={busy}
              className="interactive-control flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--cta-bg)] text-sm font-medium text-[var(--cta-fg)] disabled:opacity-60"
            >
              <LogIn className="h-4 w-4" strokeWidth={1.5} />
              <span>
                {busy
                  ? 'Please wait...'
                  : emailMode === 'signin'
                    ? 'Sign in with email'
                    : 'Create account'}
              </span>
            </button>
          </form>

          {emailMode === 'signin' && (
            <button
              type="button"
              disabled={busy}
              onClick={handleForgotPassword}
              className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline"
            >
              Forgot password?
            </button>
          )}
        </div>
      )}
    </GlassCard>
  );

  if (variant === 'card') {
    return card;
  }

  return (
    <main className="air-glass-shell air-auth-shell min-h-dvh bg-[var(--bg-canvas)] text-[var(--text-primary)] flex items-center justify-center px-4 py-10">
      {card}
    </main>
  );
}
