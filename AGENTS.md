<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## NaTAA project rules
- Portability: the app must run without Lovable; use the user's own Supabase project (env vars in .env.example), never Lovable Cloud. Why: user requires independent deployment.
- Navigation data (7 tabs + sub tabs) lives in src/lib/navigation.ts; header reads it. Why: content is supplied step by step.
- All seven dropdowns share MenuPanel, with a single active section managed by SiteHeader; only section 01 links to the real directory, while unsupplied categories stay placeholders. Why: content is supplied section by section.
- Desktop header: logo centred on the viewport via symmetric grid; Visit button sits absolutely in the right gutter so it never shifts the logo. Why: user's alignment requirement.
- Every photo gets a visible credit line beneath it. Why: compulsory per user.
- Tourism records use source-controlled JSON with manuscript IDs preserved; registry IDs come only from user-supplied corrections. Why: permanent identities must never be silently reassigned.
- Directory filters live in validated URL search parameters and detail pages use shared dossier components. Why: searches and individual places stay shareable without duplicating 195 page implementations.
- Site photos come from openly licensed online sources (Wikimedia Commons) with credit; unknown hours/fees read "Not confirmed yet". Why: user wants full pages now, refined later.
- Trip planner selections live in browser storage (src/lib/trip-planner.ts) until the user's own Supabase is connected. Why: no backend yet.
- Long lists use "Show more / Show all" (page param = batches shown), never page-by-page Previous/Next. Why: user finds paging through pages tedious.
- Themes (27) live in src/data/themes.json linking sites by key; the Food & Gastronomy theme renders src/data/food-guide.json. Why: user's themes guide and separate food research belong together.
- Classification pages (src/lib/classification.ts) order sites by the user's master list and show a tier-coloured ribbon across the top of each card. Why: user's classification guide rule.
- Regions (6) live in src/data/regions.json listing site keys in the user's region-guide order; River Gambia is nationwide, and guide IDs never override manuscript IDs. Why: the region guide numbers differ from permanent IDs.
- Top Picks & Hotspots data lives in src/data/top-picks.json (listings, areas, partners) from the user's research file; partner photos are real files in public/partners, and listings without their own photo show a labelled "Area photo" of their town. Why: portability and honest photo use.
- Tourism map pins live in src/data/map-points.json (keyed by permanent site key, from the user's map file) and render with Leaflet + OpenStreetMap tiles, imported client-side only. Why: keyless, portable, SSR-safe.
- Things to Do (tab 03) data lives in src/data/things-to-do.json (26 collections, 2 sections) with photos as real files in public/things-to-do; guide pages derive from collection guide names. Why: portability; user's Tab 03 design file.
- Tourism map theme filter uses the 27 themes (src/data/themes.json, by slug), not manuscript theme tags. Why: user correction.
- Trip planner page lives at /trip-planner; experiences are stored as 'ttd:<slug>' keys beside site keys in the same browser list. Why: one list for sites and experiences until Supabase is connected.
- Experience The Gambia (tab 04) data lives in src/data/experience.json (132 traditional experiences A–I, 8 regenerative categories with 37 activities, 12-month Smiling Coast calendar), photos hotlinked from Wikimedia Commons with author/licence credit; NaTAA EXP IDs from the user's master file. Why: user's Tab 04 master; real photos required, none left blank.
- Gambia Beyond (tab 05) data lives in src/data/beyond.json (5 collections as ordered blocks + items, text verbatim from the user file), photos hotlinked from Wikimedia Commons with credit; working-register IDs in the file are hidden and items link to sites by name only. Why: permanent manuscript IDs must not be contradicted.
- Gambia Beyond menu links isolate collections; manuscript introductions and stories render openly, with Nearby Escapes grouped by src/lib/nearby-escapes.ts and a client-only Leaflet map. Why: preserve readable copy and accurate destination grouping.
- List expansion uses shared SeeMore controls without replacing URL batch state. Why: consistent presentation preserves shareable searches.
- Beyond CDN photos retain original licensed image URLs as fallbacks. Why: exported sites still display their photos on independent hosting.
- Homepage "Discover The Gambia" map: towns in src/lib/discover.ts; each site joins its nearest town and town photos reuse its sites' credited photos. Why: only towns/sites already in the system, no new photo sources.
- Stories of The Gambia (tab 06) data lives in src/data/stories.json (7 sections, sub-collections, filter tabs verbatim from the user file); section photos reuse credited site photos; stories themselves are pending. Why: user's Stories file gives structure, not articles.
- Beyond item site links open an in-page SitePreviewDialog, not a navigation. Why: user wants visitors to stay on the page.
- Visit The Gambia (tab 07) content lives in src/data/visit.json (7 sections, cards with tabs, text from the user's file); section photos reuse credited registry site photos via src/lib/visit.ts. Why: user's file holds only illustrative images.
- Site counts in UI read tourismSites.length, never a hard-coded number. Why: the registry keeps growing (201+).
- Homepage Discover map: cities are the primary photo pins (spread bubbles with leader lines, green on hover) with a city list beside the map; regions are a secondary selector below; clicks open full pages at /discover/$slug. Why: user wants cities first and full profile pages, not pop-ups.
- Gambia Beyond pages: Nearby Escapes map sits above the listings; destination link list and the five collection tabs sit at the bottom. Why: user's layout instruction.
- NaTAA Challenge lives at /challenge (src/lib/challenge.ts, browser storage, keys = site keys or 'exp:<id>'); wording is past tense. Why: visitors record what they did; no backend yet.
- What's Happening (home section + /whats-happening) derives from the 12-month calendar in src/data/experience.json via src/lib/happenings.ts; themes assigned by keyword, dates shown at month level. Why: one source for the calendar; exact dates not yet confirmed.
