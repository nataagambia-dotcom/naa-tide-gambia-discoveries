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
- Homepage and smart-planner image acknowledgements use shared ImageCredits disclosures instead of repeated captions. Why: keep licensed source links accessible without crowding discovery controls.
- Smart personalised journeys live at /let-us-choose with a pure catalogue-based engine in src/lib/smart-planner.ts; estimates stay separate from verified site facts. Why: adjustable timing stays testable and permanent tourism identities remain unchanged.
- Portability: the app must run without Lovable; use the user's own Supabase project (env vars in .env.example), never Lovable Cloud. Why: user requires independent deployment.
- Navigation data (7 tabs + sub tabs) lives in src/lib/navigation.ts; header reads it. Why: content is supplied step by step.
- All seven dropdowns share MenuPanel, with a single active section managed by SiteHeader; sections with supplied content link to their real pages, while unsupplied categories stay placeholders. Why: content is supplied section by section.
- Desktop header: logo centred on the viewport via symmetric grid; Visit button sits in the top utility bar (right); one navy tone, no flag band. Why: user request.
- Every photo gets a visible credit line beneath it. Why: compulsory per user.
- Tourism records use source-controlled JSON with manuscript IDs preserved; registry IDs come only from user-supplied corrections. Why: permanent identities must never be silently reassigned.
- Directory filters live in validated URL search parameters and detail pages use shared dossier components. Why: searches and individual places stay shareable without duplicating 195 page implementations.
- Site photos come from openly licensed online sources (Wikimedia Commons) with credit; unknown hours/fees read "Not confirmed yet". Why: user wants full pages now, refined later.
- Trip planner selections live in browser storage (src/lib/trip-planner.ts) until the user's own Supabase is connected. Why: no backend yet.
- Long lists use "See more options / See all" (page param = batches shown), never page-by-page Previous/Next. Why: user finds paging through pages tedious.
- Themes (27) live in src/data/themes.json linking sites by key; the Food & Gastronomy theme renders src/data/food-guide.json. Why: user's themes guide and separate food research belong together.
- Theme accents use semantic travel-theme CSS tokens; CardLabels shares visual category aliases and tier pairing without changing source tags or classifications. Why: discovery cards stay consistent without altering registry identities or filters.
- Classification pages (src/lib/classification.ts) order sites by the user's master list and use shared CardLabels corner positioning. Why: classification and theme stay separated consistently across cards.
- Regions (6) live in src/data/regions.json listing site keys in the user's region-guide order; River Gambia is nationwide, and guide IDs never override manuscript IDs. Why: the region guide numbers differ from permanent IDs.
- Top Picks & Hotspots data lives in src/data/top-picks.json (listings, areas, partners) from the user's research file; partner photos are real files in public/partners, and listings without their own photo show a labelled "Area photo" of their town. Why: portability and honest photo use.
- Tourism map pins live in src/data/map-points.json (keyed by permanent site key, from the user's map file) and render with Leaflet + OpenStreetMap tiles, imported client-side only. Why: keyless, portable, SSR-safe.
- Things to Do (tab 03) data lives in src/data/things-to-do.json (26 collections, 2 sections) with photos as real files in public/things-to-do; guide pages derive from collection guide names. Why: portability; user's Tab 03 design file.
- Tourism map theme filter uses the 27 themes (src/data/themes.json, by slug), not manuscript theme tags. Why: user correction.
- Trip planner page lives at /trip-planner; experiences are stored as 'ttd:<slug>' keys beside site keys in the same browser list. Why: one list for sites and experiences until Supabase is connected.
- Gambia Beyond menu links isolate collections; manuscript introductions and stories render openly, with Nearby Escapes grouped by src/lib/nearby-escapes.ts and a client-only Leaflet map. Why: preserve readable copy and accurate destination grouping.
- Homepage "Discover The Gambia" towns in src/lib/discover.ts use explicit overrides for ambiguous identities, then named/local matching and nearby assignment; nationwide places stay out of town profiles. Town photos reuse their own sites' credited photos. Why: accurate local results without new photo sources.
- Beyond item site links open an in-page SitePreviewDialog, not a navigation. Why: user wants visitors to stay on the page.
- Site counts in UI read tourismSites.length, never a hard-coded number. Why: the registry keeps growing (201+).
- Homepage Discover map is an SSR-safe SVG atlas (GambiaAtlas): one navy Gambia silhouette with a country view and a Greater Banjul close-up, every town a dot, names placed only where they fit, the active town shown with a green outline and floating photo badge; a side A–Z list drives selection. Town hero photos live in public/discover via src/data/town-heroes.json and intros in src/data/town-intros.json; town-page filters come from townFilters() and are never empty. Why: Visit France-style clarity, portable files, honest filters.
- Gambia Beyond pages: Nearby Escapes map sits above the listings; destination link list and the five collection tabs sit at the bottom. Why: user's layout instruction.
- NaTAA Challenge lives at /challenge (src/lib/challenge.ts, browser storage, keys = site keys or 'exp:<id>'); wording is past tense. Why: visitors record what they did; no backend yet.
- What's Happening reads experience.json months via src/lib/happenings.ts (keyword themes, month-level dates). Why: one calendar source.
- Near-me: road km ≈ line×1.3, 40 km/h drive, 5 km/h walk. Why: keyless.
- News ticker items: src/data/tourism-news.json. Why: editable until a backend exists.

- Halal Travel gateway lives at /halal-travel (own page, linked as the 8th Visit The Gambia menu group, index 7 in MenuPanel). Why: user asked for it under Visit The Gambia; /visit is a leaf page.
- Retire in The Gambia ("Gambia for Life") lives at /retire-in-the-gambia, 9th Visit menu group (index 8); photos reuse credited town heroes. Why: user content for long stays.
- Food theme and Dine link to /halal-gastronomy and /plant-based-gastronomy. Why: dietary discovery.

- Christian Heritage page: /christian-heritage, Visit menu index 9. Why: user request.
- Gambia Travel News articles live in src/data/travel-news.json (pages /travel-news); the home ticker sits above the home news cards. Why: one editable source until a backend exists.
- Tourism-business enquiries live at /contact, linked from the footer; keep fields and sending disabled until an owner-chosen delivery destination is connected and verified. Why: no enquiry should appear sent without reaching the owner.
- Ecotourism, Sustainable Tourism and Regenerative Travel pages (/ecotourism, /sustainable-tourism, /regenerative-travel) share content in src/lib/responsible-travel.ts; the eco top-ten references sites by permanent key. Why: one source for homepage cards and pages without altering registry identities.
- Site search goes through matchesSiteQuery in src/lib/tourism.ts: a bare number matches the continuous list number; IDs match with or without spaces/hyphens. The full numbered list lives at /classification/list. Why: visitors search by number or NaTAA ID everywhere the same way.
- The Roofs of The Gambia lives at /wonders/roofs-of-the-gambia and references permanent site keys; shared academic citations live in src/lib/further-reading.ts and render through FurtherReading. Why: one research-aware collection without duplicating registry profiles.
- Hidden Islands uses src/data/islands.json and /wonders/hidden-islands; resolve registry metadata from existing site keys, leave unmatched IDs unassigned, and keep discovery hearts session-only. Why: manuscript discoveries must not silently register or duplicate places.
- Historical Chair audiovisual archive lives in src/data/historical-chair.json (200 topics, recordings with recorded/published/added dates, language, subtitles) and renders via HistoricalChairArchive on /stories/historians-chair; unknown facts read "Not yet documented". Why: one archive source growing toward 500–1,000 recordings.
