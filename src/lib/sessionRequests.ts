// Cancel in-flight data reads and writes when the identity changes. Auth
// requests must finish so Supabase can deliver the next session event.
let requests = new AbortController();

export function cancelAccountRequests() {
  requests.abort();
  requests = new AbortController();
}

export const accountFetch: typeof fetch = (input, init) => {
  const url = new URL(input instanceof Request ? input.url : String(input));
  if (url.pathname.includes('/auth/v1/')) return fetch(input, init);
  const original = init?.signal ?? (input instanceof Request ? input.signal : null);
  const signal = original ? AbortSignal.any([original, requests.signal]) : requests.signal;
  return fetch(input, { ...init, signal });
};
