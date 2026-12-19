import { describe, expect, it } from 'vitest';
import { framedSessionCookie, publicOrigin } from '@/lib/cms-cookie';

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
