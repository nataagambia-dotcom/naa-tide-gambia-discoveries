# Vercel (one project, two services)

`/vercel.json` deploys this repository as one Vercel project:

| Service | Folder | Public? | Role |
| --- | --- | --- | --- |
| `app` | `.` | Yes, every path | Website, `/admin` dashboard screens, `/api/*` |
| `cms` | `cms/` | No | Dashboard backend (`cms/vercel-entry.mjs`) |

`app` calls `cms` through the binding `CMS_SERVICE_URL`, which Vercel sets itself. Do not add that variable by hand.
The browser only ever calls `/api/cms/*` on the website, which checks origin, size and session before forwarding.

## Environment variables to add in Vercel (Project → Settings → Environment Variables)

- `CMS_DATABASE_URL` – PostgreSQL connection string (verified TLS is enforced).
- `CMS_STORAGE=object`, plus `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (or `CMS_OBJECT_STORE_URL`, `CMS_OBJECT_STORE_KEY`), and `CMS_MEDIA_BUCKET` – Vercel has no persistent disk, so media and snapshots must use the private bucket.
- `CMS_PUBLIC_ORIGIN` and `CMS_ALLOWED_ORIGINS` – your public address, e.g. `https://www.nataagambia.com`.
- `CMS_LIVE_CONTENT=on` – website reads collections switched "Live on website".
- Optional, only when you switch AI on: `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GEMINI_API_KEY`.

Never use a `VITE_` prefix for any of these.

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
