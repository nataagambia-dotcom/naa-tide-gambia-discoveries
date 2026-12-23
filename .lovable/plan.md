# Wonders title, phone-sized Visit icons and the CMS on your own address

## What I found

- The Explore menu card reads "4 Wonders of The Gambia".
- On a phone, the four "Planning a trip to The Gambia?" cards (Customs & Visas and the rest) use large 64-pixel icon squares in a sideways row, so only one card fits on screen at a time.
- The CMS sign-in on www.nataagambia.com and nataa-gambia.vercel.app answers "The CMS database is not configured on this host." I tested both addresses: the website reaches the CMS part correctly, but that part has no database address saved in Vercel. Nothing is wrong with your database or records; Vercel simply has not been told where they are.
- No Vercel connection exists in this project, so I cannot save settings in Vercel for you, and saved secret values cannot be shown or copied out of Lovable. The values must be copied from your Supabase account into Vercel once.

## 1. Wonders title

Change the Explore menu card title from "4 Wonders of The Gambia" to "Experience the Wonders of The Gambia". The page it opens, its content and its address stay the same.

## 2. Visit The Gambia icons on phones

On phone-sized screens only:

- Shrink the icon squares from 64 to about 40 pixels, with a smaller symbol inside.
- Show the four cards two per row so all four are visible without swiping, with tighter spacing and compact text.

Tablet, laptop and desktop stay as they are.

## 3. CMS on your own address (no rebuild)

Your database, records, photo library and CMS stay exactly as they are. The work is settings plus two small safety aids.

### What you do once in Vercel

In Vercel, open the project, then Settings, then Environment Variables. Add each of these for Production, available to the whole project (both the website and the CMS part), then redeploy:

| Name | Value |
| --- | --- |
| `CMS_DATABASE_URL` | From Supabase: Connect button, "Session pooler" connection string, with your database password filled in |
| `SUPABASE_URL` | `https://nnkwzkenfwalwrvhfydd.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | From Supabase: Project Settings, API keys, the secret (service role) key |
| `CMS_STORAGE` | `object` |
| `CMS_MEDIA_BUCKET` | `nataa-cms-media` |
| `CMS_PUBLIC_ORIGIN` | `https://www.nataagambia.com` |
| `CMS_ALLOWED_ORIGINS` | `https://www.nataagambia.com,https://nataa-gambia.vercel.app` |
| `CMS_LIVE_CONTENT` | `on` |
| `OPENAI_API_KEY` | Your OpenAI key, only needed for the AI assistants |

I will give you this as a short step-by-step checklist with the exact Supabase screens to open.

### What I change in the project

- When a setting is missing, the sign-in screen will name which one (names only, never values), instead of the general "not configured" message, so any mistake in Vercel is obvious at once.
- Confirm the exact spellings the CMS reads for each setting and correct the Vercel guide so the table above is the single reference.

### After you redeploy

I will check from here that www.nataagambia.com/admin answers "please sign in" instead of the database error. You then sign in at **www.nataagambia.com/admin** with your existing owner email and password, from any browser, without Lovable, and add, edit, manage and publish content as before.

## Technical details

- `src/lib/navigation.ts`: title string; update `src/test/explore-navigation.test.ts` to match.
- `src/styles.css`: a `max-width: 767px` rule for `.hw-essentials .hw-cards` (two-column grid), `.hw-icon` (40px) and its `svg` (20px).
- `cms/vercel-entry.mjs` and `src/routes/api/cms/$.ts`: 503 message lists missing setting names (`CMS_DATABASE_URL`, and for object storage `SUPABASE_URL`/`SUPABASE_SERVICE_ROLE_KEY` or the `CMS_OBJECT_STORE_*` pair).
- `deploy/VERCEL.md`: checklist updated.
- Database TLS: the CMS already carries Supabase's root certificate, so the pooler address verifies without extra settings.

## Checks

- Menu shows the new title on desktop and phone; navigation tests pass.
- Planning cards at 360, 390 and 430 pixels: four cards in two rows, no sideways overflow; 768 and wider unchanged.
- CMS entry run locally without the settings names the missing ones; with the settings it reaches the database.
- Not possible from here: setting the Vercel variables and a signed-in test on your domain. I will verify the public answer after your redeploy.

## Known limits on Vercel (unchanged)

Uploads above about 4.5 MB fail there, and very long jobs (a full backup, long AI requests) can be cut off on small plans.
