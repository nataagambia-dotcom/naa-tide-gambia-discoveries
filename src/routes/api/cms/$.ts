import { createFileRoute } from '@tanstack/react-router';

async function forward({ request }: { request: Request }): Promise<Response> {
  const configured = process.env['CMS_SERVICE_URL'];
  const service = configured || (import.meta.env.DEV ? 'http://127.0.0.1:8090' : '');
  if (!service) return Response.json({ message: 'The independent CMS service is not connected on this host. See cms/README.md for local setup.' }, { status: 503 });
  const url = new URL(request.url);
  if (!['GET', 'HEAD'].includes(request.method) && request.headers.get('origin') !== url.origin)
    return Response.json({ message: 'Cross-origin changes are not allowed.' }, { status: 403 });
  if (Number(request.headers.get('content-length') || 0) > 36 * 1024 * 1024)
    return Response.json({ message: 'Request exceeds 36 MB.' }, { status: 413 });
  const headers = new Headers();
  for (const key of ['cookie', 'content-type', 'origin', 'x-csrf-token']) {
    const value = request.headers.get(key); if (value) headers.set(key, value);
  }
  headers.set('x-cms-original-origin', url.origin);
  try {
    let body: ArrayBuffer | undefined;
    if (!['GET', 'HEAD'].includes(request.method)) {
      body = await request.arrayBuffer();
      if (body.byteLength > 36 * 1024 * 1024) return Response.json({ message: 'Request exceeds 36 MB.' }, { status: 413 });
    }
    const response = await fetch(new URL(url.pathname + url.search, service), {
      method: request.method, headers, redirect: 'manual', signal: AbortSignal.timeout(30000),
      ...(body ? { body } : {}),
    });
    const outgoing = new Headers(response.headers);
    outgoing.set('cache-control', 'no-store');
    return new Response(response.body, { status: response.status, headers: outgoing });
  } catch {
    return Response.json({ message: 'The independent CMS service is offline. Start your local CMS and PostgreSQL, or configure CMS_SERVICE_URL on your own host.' }, { status: 503 });
  }
}

export const Route = createFileRoute('/api/cms/$')({ server: { handlers: {
  GET: forward, POST: forward, PUT: forward, DELETE: forward,
} } });
