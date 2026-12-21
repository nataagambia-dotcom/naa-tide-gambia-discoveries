# Own-server deployment
- Own-server deployment lives here (guide, nginx, services, backup); the Node build is `NITRO_PRESET=node-server`, and the public origin behind a proxy comes only from `CMS_PUBLIC_ORIGIN`, never forwarded headers. Why: owner hosts independently; headers can be forged.
- Vercel: `/vercel.json` runs `app` (public) and `cms` (private, `cms/vercel-entry.mjs`); the website reaches it only through the `CMS_SERVICE_URL` binding, never a public rewrite. Why: the handler trusts the origin header the website sets.
- Vercel photos: `/vite-vercel-media.ts` copies every `/__l5e/assets-v1/` photo into the build when `VERCEL` is set (source `SITE_MEDIA_ORIGIN`, default the published Lovable site). Why: only Lovable hosting serves that address.
