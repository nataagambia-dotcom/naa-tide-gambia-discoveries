# Two photographic cards per row on phones, site-wide

## What you will see on a phone
- Every card collection shows two cards side by side instead of one tall card per row: tourism sites, the 27 themes, regions, experiences, things to do, top picks, stories, galleries, birds and wildlife, Gambia Beyond, menu subpages and search results.
- The photograph fills most of each card. Titles are shortened to two lines, descriptions to two lines (or hidden where the card is too narrow to read them), and icons, tags and arrows are smaller.
- Padding inside cards, gaps between cards and spacing between sections are reduced, so far less scrolling is needed.
- The short swipeable rows added earlier stay, but their cards are narrowed so two are visible at once.
- Filters, categories and tabs stay in single swipeable rows; the stacked drop-down filters on Tourism Sites sit two per row.
- NaTAA IDs, classification marks, theme colours, photo credits, links, saved-place hearts and "See more" buttons all remain.
- Tablets, laptops and desktops are unchanged.

## Steps
1. Add one shared phone rule set (screens under 768px) for all card grids: two equal columns, 10–12px gaps.
2. Add one shared compact-card rule set for the card types used across the site (place cards, theme gateway cards, top-pick cards, experience and activity cards, story cards, region cards, bird and wildlife cards): photo-led proportions, smaller type, two-line clamps, tighter padding, smaller badges.
3. Keep credits visible but compact: one small line under the photo, shortened with an ellipsis when long; the full credit stays on the place page and in the image acknowledgements.
4. Remove the older per-page phone rules that force a single column, so the shared rules apply everywhere rather than page by page.
5. Narrow the cards in the existing swipe rows so two show at once.
6. Reduce section headings and vertical spacing on phones across inner pages.
7. Check about 45 pages at 360, 390 and 430px wide for two-per-row cards, no cropped text, no sideways page scrolling and working taps; re-check tablet and desktop to confirm nothing changed.

## Exceptions kept full-width
- Long text cards with no photograph (for example itineraries, visitor information and FAQ blocks), where two columns would make the text unreadable.
- Maps, the trip planner list and the numbered classification list.

## Technical details
- All changes in `src/styles.css` inside `@media (max-width: 767px)`; no data, route or CMS changes.
- Grids covered: `.sa-grid`, `.ribbon-grid`, `.theme-grid`, `.tp-grid`, `.bird-grid`, `.wld-animal-grid`, `.roof-grid`, `.rt-cat-grid`, `.rt-places`, `.ch-pillars`, `.visit-grid`, `.journeytiles`, `.hsc-home-grid`, `.signature-card-grid`, `.hotspot-grid`, plus any others the page scan finds.
- Existing `max-width: 550px` single-column overrides (`.sa-grid`, `.ribbon-grid:has(> .sa-card)`, `.roof-grid`, wildlife and dark-tourism grids) are replaced.
- Swipe-row child width changes from `min(78vw, 320px)` to about `46vw`.
- `SiteCard` / `CardLabels` markup stays as is; only compact phone styling is added. Small markup edits only if a card cannot be compacted with styles alone.
- Verified with Chromium in the sandbox, not real devices; the Vercel site updates after it redeploys.
