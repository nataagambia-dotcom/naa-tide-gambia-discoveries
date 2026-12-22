# Tourism Map, Tourism News filters and old Things to Do page

Only these three parts change. Every other page, filter row, colour and piece of content stays as it is.

## 1. Tourism Map rebuilt to your document

The Tourism Map page follows the "Explore on the Map" document:

```text
[ Search a place...            ] [ All regions v ] [ All categories v ] [ Reset ]
+----------------------+--------------------------------------------+
| Places  (count)      |  (status pill)                   [+] [-]   |
| photo  category      |                                            |
|        Place name    |            map with coloured pins          |
|        Town, Region  |                                            |
|        View profile  |                    [Fit Map] [The Gambia]  |
| ...scrolls inside... |                                            |
+----------------------+--------------------------------------------+
  legend: one coloured dot per category
```

- Search, region and category work together and update the list, the pins, the count and the status at once.
- Categories are the existing 27 themes; a place in several themes appears under each, and its first theme gives the pin colour and icon.
- Pins are category-coloured teardrop markers. Tapping one opens a small card with photo, category, name, town and region, NaTAA classification and an "Explore Place" link to the existing place page.
- Tapping a place in the list moves the map there and opens the same card.
- "Fit Map" shows all matching places; "The Gambia" returns to the whole country; "Reset" clears search and both menus.
- Phone: map first (about 400px tall), list below; controls stack and stay full width.
- Messages for loading, no matches, and map unavailable (the list stays usable).
- Photo credits stay available on each place page; pins remain approximate research locations with the OpenStreetMap credit visible.

Removed from the page because the document does not include them: the "What would you love to explore?" mood cards, "Surprise me", the three-step strip, and the separate classification and place-type filters. Kept: "Near me", shareable links to a search or a selected place, and nearby pins grouping into numbered circles when zoomed out (needed for 200+ places).

## 2. Tourism News filters

On the Tourism News page (Stories of The Gambia), the filter rows take the reference look: light grey rounded pills, dark grey bold text, the selected one black with white text, in one row that swipes sideways on phones. Labels, order and what each filter shows are unchanged. No other filter row on the site is touched.

## 3. Old "Things to Do & See" page removed

The old page (two numbered sections with 26 small thumbnails) is deleted. Its address shows the current Things to Do instead: the same ten categories as the Things to Do menu (Beach & Coast, Nature & Wildlife, Adventure, Wellness & Spa, Dine, Sports, Family Activities, Sustainable Travel, MICE, Cruise Visitors and the rest of the menu list) as photo cards in the current design, each opening its current page. Every "Things to Do" link on the site lands there, so the old version cannot reappear.

The individual activity pages reached from the homepage and menu are not changed.

## Technical details

- `src/routes/map.tsx`: new toolbar, sidebar rows with thumbnail and separate profile link, legend from themes present in the data; search state keeps `q`, `region`, `theme`, `site`; old `tier`/`type` params are ignored safely.
- `src/components/tourism/TourismMap.tsx`: `divIcon` teardrop pins coloured by the place's first theme token, popup rendered from escaped data, Fit Map and country-bounds buttons (`[[13.05,-16.85],[13.85,-13.75]]`), reduced-motion uses `setView`; keeps `gentleMapGestures` and clustering.
- `src/lib/tourism-map.ts`: each place gains `themeSlugs`, primary theme name/colour index and thumbnail; region added to search matching through the shared `matchesSiteQuery`.
- `src/styles.css`: replace `tmap-*` layout rules (350px sidebar, 650px map; 300px below 1050px; stacked at 767px; tighter at 420px); add a `.st-page[data-section="tourism-news"]` scope for the pill style; remove unused `ttd-thumbs` landing rules only if nothing else uses them.
- `src/routes/stories/$section.tsx`: add the `data-section` attribute only.
- `src/routes/things-to-do/index.tsx`: replaced by the ten-category landing built from `src/lib/navigation.ts`.
- Tests: map filter test (search + region + multi-theme category, empty result), and a test that the Things to Do landing lists exactly the menu categories.

## Checks

Browser checks at 390, 768, 1050 and 1280 wide: map filters, list/pin count agreement, list-to-pin and pin-to-card, Fit Map, The Gambia, Reset, phone order; Tourism News pills and sideways swipe; `/things-to-do` and every link to it show the new page; other Stories sections and Culture filters unchanged.
