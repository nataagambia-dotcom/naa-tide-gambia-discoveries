# New standard design for every place page

## What you will get
Every place page (all 238 in the registry, from one shared page) takes the look of the Never Again Memorial file you sent. Only the design is taken from the file. All names, NaTAA IDs, classifications, texts, photos, distances, contacts and links keep coming from your own records, so Arch 22 keeps its registered name, ID P001, your email address and your own readings.

## Page layout, top to bottom
1. Path line: "All tourism sites & places / Region / Place name".
2. Identity row: region in small capitals, classification pill, NaTAA ID pill, Discovery Visitor Pass badge where it applies.
3. Large serif place name, with the location line underneath.
4. Photo block: one large photo on the left and two stacked on the right, rounded corners, a soft label on each photo. Tapping a photo enlarges it.
5. Action bar in one white box: I Visited Here, Add to trip planner, Stops along the way, Share, and a green "Get directions" button on the right.
6. Numbered round tabs that swipe sideways on phones: Every Place Has a Story, Description, What makes it special, Find the place, Research & reading, Explore nearby. The selected tab is NaTAA blue.
7. Story panel on a soft cream-to-blue background: "Every Place Has a Story", "Discover the Story of This Place", then the place's own closer-look story.
8. Description card, with the visitor note in a highlighted strip. Extra story chapters and island documentaries stay, in the same card style.
9. "What makes it special": the place's highlights as photo cards using its own photos.
10. "Find <place>": map on the left, "How to get there" card with your directions and an "Open in Google Maps" button on the right.
11. "Distance from": the five hubs as small tiles.
12. Further reading in the blue academic panel, with your existing sources, plus an expandable "Photo credits & reuse licences" list.
13. "Explore nearby": three closest registered places with photo, category, distance and a link.
14. Responsible Visitor Guidelines panel.
15. Side column (below the content on phones): dark blue "Plan your visit" card with hours, entry and cost, visit length, best time, availability, location and the pass line; then Contact; then Asset information.
16. Previous place / Next place, and "Come. Experience. Belong."

## Where blue stays
NaTAA blue is kept for the selected tab, the "Plan your visit" card, the further-reading panel and links to research. Green is used for the directions buttons and small headings, gold for the story kicker, as in your file. The site's real header and menus stay as they are; the simple header drawn in the file is not used.

## Kept from today's pages
- Every photo still shows its photographer credit: on the photo label, and again in the credits list.
- Unknown hours or fees still read "Not confirmed yet".
- Stops along the way, tips, sharing cards, trip planner and the visit passport keep working exactly as now.
- Places without a real photo keep their honest "representative" or "awaiting photo" treatment.

## Not included
- No text, ID or name from the sample file is copied into your records (for example the "Never Again Memorial" title, the phone number and the Gmail address in the file).
- Further-reading filter tabs (Official reports, Books, Articles, Video) appear only on places whose records already carry those types; no reading items are invented.
- Culture & Heritage story pages, lists, cards and every other part of the site are not touched.

## Technical details
- Rewrite the markup in `src/routes/sites.$siteId.tsx`; data access stays through `findSite`, `hubs`, `mapsUrl`, `kuntaVisit`.
- New `sd-*` styles scoped under `.dossier-page` in `src/styles.css`, with the file's palette as semantic tokens; old `dossier-*` rules used only by this page are replaced, those shared with `heritage.$entryId.tsx` are left.
- Small lightbox and active-tab state as React state; `SitePhoto` gains an overlay-label variant.
- Nearby places: pure helper in `src/lib/tourism.ts` using existing research-first map points and the near-me distance rule (line × 1.3, 40 km/h), with a unit test.
- Phone layout: photo block one-over-two, highlight and nearby cards two per row, tabs swipe; checked at 360, 390, 768, 960, 1280 and 1536 on a full record, a sparse record, an island and Kunta Kinteh Island (special override).
