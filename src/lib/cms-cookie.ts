// The Lovable preview shows the site inside a frame on another site, where browsers drop SameSite=Lax cookies,
// so the CMS session never came back after sign-in. On preview hosts only, the session cookie becomes
// SameSite=None; Partitioned (still HttpOnly and Secure, tied to that frame). Writes stay protected by the
// CSRF token and same-origin check. Every other host keeps the stricter SameSite=Lax cookie unchanged.
export function isFramedPreviewHost(hostname: string): boolean {
  return hostname.endsWith('.lovableproject.com') || /^id-preview--[^.]+\.lovable\.app$/.test(hostname);
}
export function framedSessionCookie(cookie: string, origin: string): string {
  const url = new URL(origin);
  if (url.protocol !== 'https:' || !isFramedPreviewHost(url.hostname)) return cookie;
  return cookie.replace('SameSite=Lax', 'SameSite=None; Partitioned');
}
// Behind an HTTPS reverse proxy the server itself sees plain http, so the owner states the public address once in
// CMS_PUBLIC_ORIGIN. It is configuration only: never read from request headers, which a visitor could forge.
export function publicOrigin(requestOrigin: string, configured: string | undefined): string {
  return (configured ?? '').trim().replace(/\/+$/, '') || requestOrigin;
}
// Some browsers refuse every cookie inside a frame on another site, even a partitioned one. On preview hosts only,
// sign-in also hands the session to the page, which keeps it for the tab and sends it back in a header that
// another site cannot set. Every other host stays cookie-only (HttpOnly), so the page never sees the session there.
export const SESSION_HEADER = 'x-cms-session';
function framed(origin: string): boolean {
  const url = new URL(origin);
  return url.protocol === 'https:' && isFramedPreviewHost(url.hostname);
}
export function framedSessionToken(setCookie: string | null, origin: string): string | null {
  if (!setCookie || !framed(origin)) return null;
  return setCookie.match(/(?:^|[;,]\s*)nataa_cms_session=([a-f0-9]{64})(?:;|$)/)?.[1] ?? null;
}
export function framedCookieHeader(cookie: string | null, headerToken: string | null, origin: string): string | null {
  if (!headerToken || !/^[a-f0-9]{64}$/.test(headerToken) || !framed(origin)) return cookie;
  if (cookie && /(?:^|;\s*)nataa_cms_session=[a-f0-9]{64}(?:;|$)/.test(cookie)) return cookie;
  return `${cookie ? cookie + '; ' : ''}nataa_cms_session=${headerToken}`;
}
