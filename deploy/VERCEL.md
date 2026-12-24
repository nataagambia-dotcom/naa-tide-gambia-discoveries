# Vercel (one project, two services)

`/vercel.json` deploys this repository as one Vercel project:

| Service | Folder | Public? | Role |
| --- | --- | --- | --- |
| `app` | `.` | Yes, every path | Website, `/admin` dashboard screens, `/api/*` |
| `cms` | `cms/` | No | Dashboard backend (`cms/vercel-entry.mjs`) |

`app` calls `cms` through the binding `CMS_SERVICE_URL`, which Vercel sets itself. Do not add that variable by hand.
The browser only ever calls `/api/cms/*` on the website, which checks origin, size and session before forwarding.

## Environment variables to add in Vercel (Project → Settings → Environment Variables)

Add the CMS settings for Production and make them available to both `app` and `cms`, then
redeploy. The sign-in screen reports missing setting names only; it never displays their values.
Do not commit secret values to the repository.

| Name | Required? | Where/how to get the value |
| --- | --- | --- |
| `CMS_DATABASE_URL` | Yes | Get a PostgreSQL connection URI from the administrator or control panel for your owner-managed database. It has the form `postgresql://USER:PASSWORD@HOST:PORT/DATABASE`. Vercel must be able to reach the database, and remote connections must use verified TLS. |
| `CMS_OBJECT_STORE_URL` | Yes for object storage | Get the private storage service's endpoint from its administrator. The current CMS adapter requires the Supabase Storage REST API format; an arbitrary S3-compatible endpoint is not interchangeable. |
| `CMS_OBJECT_STORE_KEY` | Yes for object storage | Get a private server-side credential from the storage administrator, with access to the private bucket. Treat it as a secret. |
| `CMS_STORAGE` | Yes on Vercel | Enter `object`. Vercel has no persistent disk, so CMS media and snapshots must use object storage. |
| `CMS_MEDIA_BUCKET` | Optional (defaults to `nataa-cms-media`) | If using a different name, create a private bucket in the storage service and enter its exact name. |
| `CMS_PUBLIC_ORIGIN` | Yes | Use the canonical public website origin from Vercel → Project → Settings → Domains, such as `https://www.nataagambia.com` (origin only, no path). |
| `CMS_ALLOWED_ORIGINS` | Recommended | Enter the exact origin(s) where admins open the dashboard, from the Vercel Domains page. For multiple origins, separate them with commas and no paths. |
| `CMS_LIVE_CONTENT` | Optional | Enter `on` only when the website should read CMS collections switched to “Live on website”. |
| `OPENAI_API_KEY` | Optional | Create or copy a server-side API key from the OpenAI developer platform. Only needed if the OpenAI assistant is enabled. |
| `ANTHROPIC_API_KEY` | Optional | Create or copy a server-side API key from the Anthropic Console. Only needed if the Anthropic assistant is enabled. |
| `GEMINI_API_KEY` | Optional | Create or copy a server-side API key from Google AI Studio. Only needed if the Gemini assistant is enabled. |
| `CMS_DATABASE_CA` | Optional | If your PostgreSQL provider requires a private certificate authority, get its CA certificate from the database administrator and provide the PEM contents. |
| `SITE_MEDIA_ORIGIN` | Optional, `app` only | Leave unset to use the published Lovable site. If photos are served from another site, use that site's origin (no trailing slash); it must serve the same `/__l5e/assets-v1/…` paths. |

Set secrets as server-side environment variables (never with a `VITE_` prefix). Vercel supplies
the `CMS_SERVICE_URL` service binding itself; do not add it by hand. The dashboard is at
`<your address>/admin`.

## Known limits on Vercel

- Request bodies are limited to about 4.5 MB, so dashboard uploads of larger media files fail there (the own-server install allows 36 MB).
- Functions have a time limit; a full database snapshot or a long AI request may be cut off on small plans.
- No clock-based backup runs here; the daily snapshot still happens when an owner or admin opens the dashboard.
- Site photos are still served from the addresses recorded in the content; nothing is copied to Vercel.

## What was checked

- The website builds for Vercel with no extra setting: the build detects Vercel and writes `.vercel/output` (server function about 29 MB, static files about 43 MB). Do not set `NITRO_PRESET` in Vercel.
- The built server function answered the homepage and `/admin`, and `/api/cms/*` answers "not connected" until the settings above are added.
- `cms/vercel-entry.mjs` answers and refuses requests without a session.

Not checked: an actual Vercel deployment, the `framework` value in `vercel.json`, the service binding, and the database connection from Vercel. The own-server route in `INSTALL.md` is the rehearsed one.

## Photographs

Lovable hosting serves the site's photographs at `/__l5e/assets-v1/…`; Vercel does not. During a
Vercel build, `vite-vercel-media.ts` copies every photograph the site refers to into the deployment
at that same address, so Vercel serves them itself. They are copied from the published Lovable site;
set `SITE_MEDIA_ORIGIN` on the `app` service to copy them from another address that serves the same
paths. The build log prints a `[site photos]` line with the count, and the build stops if more than
a few could not be copied. Photographs added later appear on Vercel after the Lovable site is
published and Vercel is redeployed.
