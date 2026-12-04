import { describe, expect, it } from 'vitest';
import {
  buildAndroidChromeIntentUrl,
  extractOAuthUrlError,
  getGoogleOAuthRedirectUrl,
  hasOAuthCallbackParams,
  isAndroidUserAgent,
  isEmbeddedWebView,
} from '../oauthPlatform';

describe('oauthPlatform helpers for Web & Android redirects', () => {
  it('extracts friendly OAuth errors from both query strings and hash fragments', () => {
    expect(
      extractOAuthUrlError(
        'https://air-omega.vercel.app/profile?error=access_denied&error_description=User+denied+access',
      ),
    ).toBe('Google sign-in was cancelled. Try again or continue with Email.');

    expect(
      extractOAuthUrlError(
        'https://air-omega.vercel.app/profile#error=server_error&error_description=Redirect+URI+mismatch',
      ),
    ).toBe('Redirect URI mismatch');

    expect(extractOAuthUrlError('https://air-omega.vercel.app/profile')).toBeNull();
  });

  it('detects OAuth callback parameters accurately', () => {
    expect(
      hasOAuthCallbackParams('https://air-omega.vercel.app/profile#access_token=abc&token_type=bearer'),
    ).toBe(true);
    expect(hasOAuthCallbackParams('https://air-omega.vercel.app/profile?code=pkce_123')).toBe(true);
    expect(hasOAuthCallbackParams('https://air-omega.vercel.app/profile')).toBe(false);
  });

  it('detects embedded Android WebViews and builds valid Chrome Intent URLs', () => {
    const androidWebViewUa =
      'Mozilla/5.0 (Linux; Android 14; Pixel 8 Build/AP1A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/126.0.0.0 Mobile Safari/537.36';
    const androidChromeUa =
      'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36';

    expect(isAndroidUserAgent(androidWebViewUa)).toBe(true);
    expect(isEmbeddedWebView(androidWebViewUa)).toBe(true);
    expect(isEmbeddedWebView(androidChromeUa)).toBe(false);

    expect(buildAndroidChromeIntentUrl('https://air-omega.vercel.app/')).toBe(
      'intent://air-omega.vercel.app/#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=https%3A%2F%2Fair-omega.vercel.app%2F;end',
    );
    expect(getGoogleOAuthRedirectUrl('https://air-omega.vercel.app')).toBe(
      'https://air-omega.vercel.app/profile',
    );
    expect(
      getGoogleOAuthRedirectUrl('http://localhost:5173', 'https://air-omega.vercel.app/'),
    ).toBe('https://air-omega.vercel.app/');
  });
});
