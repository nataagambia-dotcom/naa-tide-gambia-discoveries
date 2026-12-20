import { describe, expect, it } from 'vitest';
import { framedCookieHeader, framedSessionCookie, framedSessionToken, publicOrigin } from '@/lib/cms-cookie';

const cookie = 'nataa_cms_session=abc; HttpOnly; SameSite=Lax; Path=/api/cms; Max-Age=28800; Secure';
describe('CMS session cookie in the framed preview', () => {
  it('is usable inside the preview frame', () => {
    const out = framedSessionCookie(cookie, 'https://b45342e9.lovableproject.com');
    expect(out).toContain('SameSite=None; Partitioned');
    expect(out).toContain('HttpOnly');
    expect(out).toContain('Secure');
  });
  it('stays strict on every other host', () => {
    expect(framedSessionCookie(cookie, 'https://cms.example.org')).toBe(cookie);
    expect(framedSessionCookie(cookie, 'https://naa-tide-gambia-discoveries.lovable.app')).toBe(cookie);
    expect(framedSessionCookie(cookie, 'http://localhost:8080')).toBe(cookie);
  });
});

describe('CMS public address behind an HTTPS proxy', () => {
  it('uses the owner-configured address, without a trailing slash', () => {
    expect(publicOrigin('http://www.nataagambia.com', 'https://www.nataagambia.com/')).toBe('https://www.nataagambia.com');
  });
  it('falls back to the request address when none is configured', () => {
    expect(publicOrigin('http://localhost:8080', undefined)).toBe('http://localhost:8080');
    expect(publicOrigin('https://cms.example.org', '  ')).toBe('https://cms.example.org');
  });
});

describe('CMS session when the preview frame refuses cookies', () => {
  const token = 'a'.repeat(64);
  const set = `nataa_cms_session=${token}; HttpOnly; SameSite=Lax; Path=/api/cms; Max-Age=28800; Secure`;
  it('hands the session to the page on preview hosts only', () => {
    expect(framedSessionToken(set, 'https://b45342e9.lovableproject.com')).toBe(token);
    expect(framedSessionToken(set, 'https://www.nataagambia.com')).toBeNull();
    expect(framedSessionToken(set, 'http://localhost:8080')).toBeNull();
  });
  it('accepts the header session on preview hosts only, and only a well-formed one', () => {
    expect(framedCookieHeader(null, token, 'https://b45342e9.lovableproject.com')).toBe(`nataa_cms_session=${token}`);
    expect(framedCookieHeader(null, token, 'https://www.nataagambia.com')).toBeNull();
    expect(framedCookieHeader(null, 'not-a-session', 'https://b45342e9.lovableproject.com')).toBeNull();
    expect(framedCookieHeader('other=1', token, 'https://b45342e9.lovableproject.com')).toBe(`other=1; nataa_cms_session=${token}`);
  });
});
