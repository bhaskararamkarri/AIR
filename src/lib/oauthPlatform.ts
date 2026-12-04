const OAUTH_PARAM_KEYS = [
  'access_token',
  'refresh_token',
  'expires_in',
  'expires_at',
  'token_type',
  'provider_token',
  'provider_refresh_token',
  'code',
  'state',
  'sb_flow_id',
  'error',
  'error_code',
  'error_description',
] as const;

export const OAUTH_PENDING_KEY = 'air_oauth_pending';

function parseHashParams(hash: string): URLSearchParams {
  const cleaned = hash.startsWith('#') ? hash.slice(1) : hash;
  return new URLSearchParams(cleaned);
}

/**
 * Extracts a human-readable error message when Google / Supabase OAuth returns
 * `?error=...` or `#error_description=...` in the redirect URL.
 */
export function extractOAuthUrlError(href?: string): string | null {
  const rawHref = href ?? (typeof window !== 'undefined' ? window.location.href : '');
  if (!rawHref) return null;
  let url: URL;
  try {
    url = new URL(rawHref);
  } catch {
    return null;
  }

  const hashParams = parseHashParams(url.hash);
  const errorCode = url.searchParams.get('error') ?? hashParams.get('error');
  const description =
    url.searchParams.get('error_description') ?? hashParams.get('error_description');

  if (!errorCode && !description) return null;

  const decoded = (description ?? errorCode ?? '').replace(/\+/g, ' ').trim();
  const lower = decoded.toLowerCase();
  if (errorCode === 'access_denied' || lower.includes('access_denied')) {
    return 'Google sign-in was cancelled. Try again or continue with Email.';
  }
  return decoded || 'Google sign-in could not be completed. Please try again.';
}

export function hasOAuthCallbackParams(href?: string): boolean {
  const rawHref = href ?? (typeof window !== 'undefined' ? window.location.href : '');
  if (!rawHref) return false;
  let url: URL;
  try {
    url = new URL(rawHref);
  } catch {
    return false;
  }
  const hashParams = parseHashParams(url.hash);
  return OAUTH_PARAM_KEYS.some((key) => url.searchParams.has(key) || hashParams.has(key));
}

/**
 * Strips consumed OAuth query/hash parameters from the address bar so mobile
 * refreshes and back navigation do not replay expired codes or errors.
 */
export function stripOAuthParamsFromUrl(): void {
  if (typeof window === 'undefined' || !hasOAuthCallbackParams(window.location.href)) return;
  try {
    const url = new URL(window.location.href);
    const hashParams = parseHashParams(url.hash);
    for (const key of OAUTH_PARAM_KEYS) {
      url.searchParams.delete(key);
      hashParams.delete(key);
    }
    const nextSearch = url.searchParams.toString();
    const nextHash = hashParams.toString();
    const cleanUrl =
      url.pathname + (nextSearch ? `?${nextSearch}` : '') + (nextHash ? `#${nextHash}` : '');
    window.history.replaceState({}, document.title, cleanUrl);
  } catch {
    // ignore history errors in restricted frames
  }
}

/**
 * Detects embedded mobile WebViews (Android `; wv`, Facebook, Instagram, WhatsApp,
 * Line, WeChat) where Google blocks OAuth with `403 disallowed_useragent`.
 */
export function isEmbeddedWebView(userAgent?: string): boolean {
  const ua = userAgent ?? (typeof navigator !== 'undefined' ? navigator.userAgent : '');
  if (!ua) return false;
  return /;\s*wv\)|FBAN|FBAV|Instagram|Line\/|MicroMessenger|wv\)/i.test(ua);
}

export function isAndroidUserAgent(userAgent?: string): boolean {
  const ua = userAgent ?? (typeof navigator !== 'undefined' ? navigator.userAgent : '');
  return /Android/i.test(ua);
}

/**
 * Generates an Android Intent URI that opens the current HTTPS site directly in
 * Android Chrome (where Google OAuth succeeds cleanly outside embedded WebViews).
 */
export function buildAndroidChromeIntentUrl(targetHref?: string): string | null {
  const rawHref = targetHref ?? (typeof window !== 'undefined' ? window.location.href : '');
  if (!rawHref) return null;
  try {
    const url = new URL(rawHref);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    const hostAndPath = `${url.host}${url.pathname}${url.search}`;
    const scheme = url.protocol.replace(':', '');
    return `intent://${hostAndPath}#Intent;scheme=${scheme};package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(url.toString())};end`;
  } catch {
    return null;
  }
}

export function getCanonicalSiteOrigin(
  configuredSiteUrl?: string,
  runtimeOrigin?: string,
): string {
  const configured = (configuredSiteUrl ?? import.meta.env.VITE_SITE_URL ?? '')
    .trim()
    .replace(/\/+$/, '');
  if (configured) return configured;
  return (runtimeOrigin ?? (typeof window !== 'undefined' ? window.location.origin : '')).replace(
    /\/+$/,
    '',
  );
}

export function getGoogleOAuthRedirectUrl(
  runtimeOrigin?: string,
  configuredSiteUrl?: string,
): string {
  const configured = (configuredSiteUrl ?? import.meta.env.VITE_SITE_URL ?? '')
    .trim()
    .replace(/\/+$/, '');
  if (configured) {
    return `${configured}/`;
  }
  const baseOrigin = getCanonicalSiteOrigin('', runtimeOrigin);
  return `${baseOrigin}/profile`;
}
