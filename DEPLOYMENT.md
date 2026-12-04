# NaTAA Gambia — Independent deployment

Stack: React 19 + TanStack Start (Vite), Tailwind CSS v4. The tourism catalogue is portable; the optional AI assistant currently uses Lovable's AI Gateway.

## Run locally
1. `bun install` (or `npm install`)
2. Copy `.env.example` to `.env` and fill in your own Supabase values
3. `bun run dev` → http://localhost:8080
4. Production build: `bun run build`

## Environment variables
See `.env.example`. `VITE_*` values are public; `SUPABASE_SERVICE_ROLE_KEY` is server-only.

## Backend (your own Supabase)
Database, auth and storage use your own Supabase project. SQL migrations will live in `supabase/migrations/`
and can be applied with the Supabase CLI: `supabase link --project-ref <ref>` then `supabase db push`.

## Hosting
The default target is Cloudflare Workers (`wrangler deploy` after `bun run build`). Any host supporting
TanStack Start (Netlify, Vercel, Node) works by switching the Vite deployment preset.

## Images
Current images are served from Lovable's asset CDN (`src/assets/*.asset.json`). For full independence, move
them to your Supabase Storage bucket and replace the URLs.

## Optional virtual assistant
The site can be hosted independently, but the assistant requires a registered server-only `LOVABLE_API_KEY` for the AI Gateway. It is not a provider-independent AI integration. Disable its shared-root widget when deploying without Gateway access; the tourism pages remain usable.
Website conversations live only in memory and disappear on reload. Requests send the complete active conversation to the AI service; no app database or browser storage is used for chat history.
Automated WhatsApp continuation and human handover are not implemented yet. They require a verified WhatsApp Business connection, the owner's own data service for durable message processing, explicit transfer approval, and a team inbox. No Lovable Cloud service has been enabled.
