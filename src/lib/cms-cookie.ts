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
