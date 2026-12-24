# Homepage links, real-world Tourism Map and public discovery

## Scope
Update the five homepage highlight links, refine the existing Tourism Map using your Markdown specification, and add the three discovery addresses on **https://www.nataagambia.com**. Preserve existing designs, records, NaTAA IDs, photographs and CMS functionality. No database changes or rebuild of the CMS.

## 1. Make all five highlights open the right pages
- Sites & Attractions → the existing Tourism Sites directory, with all filters cleared.
- Immersive Experiences → the existing Cultural Immersive Experiences page, rather than the broader Experience landing.
- Living Cultures → the existing Culture & Heritage landing.
- Bird Species → the existing Bird Directory, with no species search or occurrence filter applied. Keep its honest distinction between regional references and confirmed Gambian occurrences; do not relabel all 699 entries as confirmed Gambian species.
- UNESCO Designations → a focused page presenting **Wassu / Stone Circles of Senegambia**, **Kunta Kinteh Island & Related Sites**, and **Niumi Biosphere Reserve**. Link to their existing place records and official sources. Distinguish the two World Heritage properties from the biosphere reserve; do not describe all three as World Heritage properties. Mention Kerbatch within the stone-circle property where supported by existing content.
- Keep the highlight numbers, appearance and phone swipe row unchanged. Apply the same destinations to desktop and mobile copies.

## 2. Refine the existing Tourism Map, not replace it with a drawing
The current `/map` page already loads Leaflet with real OpenStreetMap tiles, category pins, filtering, place popups and a synchronized list. Its minimum zoom is currently 6, preventing a world-scale overview.

- Keep the real geographic basemap and its visible OpenStreetMap attribution.
- Allow zooming out to world scale and panning beyond The Gambia; start with The Gambia in view. Add a clear World overview control while retaining The Gambia and Fit Map controls.
- Follow your Markdown for toolbar, list/popup content, category-coloured pins, desktop side-by-side layout and phone map-first layout.
- Preserve the 27-theme category filter, existing registered locations, shareable filter links, clustering and Near me. Do not copy the example PHP tables, sample places or artificial coordinates into your records, and do not arbitrarily omit existing mapped places to match the example’s 200-item default.
- Review and address only gaps against the document: list/map/count agreement, reset, fit for zero/one/many results, reduced motion, keyboard actions, loading, missing photos and failed map tiles. Keep the place list usable if tiles or the map library fail.
- Preserve gentle wheel/pinch gestures and normal page scrolling on phones. Leave the separate homepage Discover illustration and other maps unchanged.

## 3. Add a public sitemap
The repository has no sitemap implementation, and your live `/sitemap.xml` currently returns 404.

- Serve valid XML at **https://www.nataagambia.com/sitemap.xml**.
- Derive public static pages from the router, with explicit inclusion decisions based on page metadata and parent layouts.
- Include valid active place profiles and worthwhile public theme, region, culture, experience, story and news detail pages from their existing public content sources. Check each dynamic destination’s validity; exclude retired aliases, nonexistent items and duplicate filter/pagination URLs.
- Exclude administration, the private registry, APIs, account pages, redirects and pages marked noindex. Never use privileged CMS access merely to populate the sitemap.
- Use the owner’s domain for every URL. Include last-modified dates only where an authoritative page-specific content-update timestamp exists; do not invent dates from the build or today’s date.
- Add the sitemap address to the existing robots.txt without replacing its existing crawler rules.

## 4. Add RSS for published travel news
Your live `/rss` currently returns 404; the existing travel-news collection supplies article slugs and publication dates.

- Serve an RSS 2.0 feed at **https://www.nataagambia.com/rss** using existing public Gambia Travel News articles, newest first.
- Include titles, summaries, canonical article links, stable identifiers and supplied publication dates. Escape XML properly and omit fabricated dates.
- Keep the feed aligned with the public website’s content source, including published CMS overlays when enabled; never expose drafts or private data.
- Add a feed-discovery link in the page head, with no visible redesign.

## 5. Add llms.txt
Your live `/llms.txt` currently returns 404.

- Serve a concise plain-text guide at **https://www.nataagambia.com/llms.txt** describing NaTAA and linking to its main public directories, Tourism Map, UNESCO page, news, sitemap and RSS.
- Use the owner’s domain and existing public content. Exclude CMS, private registry, account and API addresses.
- State the distinction between NaTAA classifications, official UNESCO designations and bird occurrence/reference information where useful.
- These files improve discovery; they do not guarantee Google indexing, rankings or inclusion in AI answers.

## Technical details
- Keep TanStack routing and existing Leaflet/OpenStreetMap setup. Add a small UNESCO landing using permanent keys D002, D001 and D015; do not add duplicate tourism records.
- Use the supplied TanStack sitemap helper and server-handler templates. Add explicit sitemap metadata to route definitions; derive static URLs automatically and build validated dynamic destinations from public content.
- Add lightweight RSS and llms.txt handlers with appropriate content types. Reuse existing public news and content-loading conventions rather than creating a second CMS integration.
- Keep source edits confined to these requests; route metadata changes required for the sitemap are not a styling change.

## Verification and deployment
- Test all five highlight clicks on desktop and phone, including an unfiltered bird directory and all three UNESCO place links.
- Check real tiles load, world zoom/pan works, returning to The Gambia works, and map/list/popup/filter behaviour stays synchronized at 390, 768 and 1280 pixels.
- Test map tile/library failure fallbacks without removing the place list.
- Validate sitemap and RSS XML, HTTP content types, canonical domain, valid dynamic destinations, exclusions, deduplication and truthful dates. Check llms.txt is plain text and contains only public links.
- Run relevant tests and check build errors after implementation.
- After the Vercel deployment updates, check the three exact live discovery addresses and the homepage/map there. Until then, local checks cannot prove the live domain has changed.
