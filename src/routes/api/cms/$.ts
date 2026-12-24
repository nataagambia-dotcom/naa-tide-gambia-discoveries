import { createFileRoute } from '@tanstack/react-router';
import { framedCookieHeader, framedSessionCookie, framedSessionToken, publicOrigin, SESSION_HEADER } from '@/lib/cms-cookie';

// Two ways to run the same CMS handler:
// 1. CMS_SERVICE_URL set: forward to the stand-alone private service (your own server / VPS).
// 2. Otherwise, CMS_DATABASE_URL set: run the handler inside this website's own server code.
async function forward({ request }: { request: Request }): Promise<Response> {
  const service = process.env['CMS_SERVICE_URL'] ?? '';
  const embedded = !service && !!process.env['CMS_DATABASE_URL'];
  if (!service && !embedded) return Response.json({ message: 'The CMS is not connected on this host. Missing setting: CMS_DATABASE_URL (or the private CMS service address). Add it in the hosting settings, then redeploy.' }, { status: 503 });
  // Verified in Stage 1: this kind of serverless host only trusts publicly issued certificates for raw database
  // connections, so it cannot open a verified encrypted connection to a database behind a private certificate authority.
  // Never fall back to an unencrypted connection. Opt in only for a database that presents a publicly trusted certificate.
  const serverless = typeof navigator === 'object' && navigator?.userAgent === 'Cloudflare-Workers';
  if (embedded && serverless && process.env['CMS_EMBED_ON_SERVERLESS'] !== 'yes')
    return Response.json({ message: 'The administration dashboard is not available on this published address yet. It needs a small private server for a secure database connection. Your content is safe; nothing is lost.' }, { status: 503 });
  const url = new URL(request.url);
  const origin = publicOrigin(url.origin, process.env['CMS_PUBLIC_ORIGIN']);
  if (!['GET', 'HEAD'].includes(request.method) && request.headers.get('origin') !== origin)
    return Response.json({ message: 'Cross-origin changes are not allowed.' }, { status: 403 });
  if (Number(request.headers.get('content-length') || 0) > 36 * 1024 * 1024)
    return Response.json({ message: 'Request exceeds 36 MB.' }, { status: 413 });
  const headers = new Headers();
  for (const key of ['cookie', 'content-type', 'origin', 'x-csrf-token']) {
    const value = request.headers.get(key); if (value) headers.set(key, value);
  }
  headers.set('x-cms-original-origin', origin);
  const sessionCookie = framedCookieHeader(headers.get('cookie'), request.headers.get(SESSION_HEADER), origin);
  if (sessionCookie) headers.set('cookie', sessionCookie);
  try {
    let body: ArrayBuffer | undefined;
    if (!['GET', 'HEAD'].includes(request.method)) {
      body = await request.arrayBuffer();
      if (body.byteLength > 36 * 1024 * 1024) return Response.json({ message: 'Request exceeds 36 MB.' }, { status: 413 });
    }
    let response: Response;
    if (embedded) {
      const [{ handle }, { withRequestDatabase }] = await Promise.all([import('../../../../cms/server.mjs'), import('../../../../cms/lib/db.mjs')]);
      const inner = new Request(url.toString(), { method: request.method, headers, ...(body ? { body } : {}) });
      // Each request gets its own short-lived database connection; hosts like this one cannot share sockets between requests.
      response = await withRequestDatabase(() => handle(inner));
    } else {
      response = await fetch(new URL(url.pathname + url.search, service), {
        method: request.method, headers, redirect: 'manual', signal: AbortSignal.timeout(30000),
        ...(body ? { body } : {}),
      });
    }
    const outgoing = new Headers(response.headers);
    outgoing.set('cache-control', 'no-store');
    const session = outgoing.get('set-cookie');
    if (session) outgoing.set('set-cookie', framedSessionCookie(session, origin));
    const token = request.method === 'POST' && response.ok && url.pathname === '/api/cms/session' ? framedSessionToken(session, origin) : null;
    if (token) {
      const data = await response.json() as Record<string, unknown>;
      outgoing.delete('content-length');
      return Response.json({ ...data, session: token }, { status: response.status, headers: outgoing });
    }
    return new Response(response.body, { status: response.status, headers: outgoing });
  } catch (error) {
    console.error('CMS request failed', error instanceof Error ? error.name : 'unknown');
    return Response.json({ message: 'The CMS could not be reached. Check the database connection or the private CMS service.' }, { status: 503 });
  }
}

export const Route = createFileRoute('/api/cms/$')({ staticData: { sitemap: false }, server: { handlers: {
  GET: forward, POST: forward, PUT: forward, DELETE: forward,
} } });
