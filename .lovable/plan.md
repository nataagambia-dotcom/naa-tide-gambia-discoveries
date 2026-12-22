# Compact NaTAA header using the supplied HTML

## Scope
Use the header portion of `NaTAA-Gambia-Twilight-River_18.html` as the exact visual reference, adapted to the working website controls. Change only the header presentation and the visual size of the NaTAA Assistant and Quick Tools stickers. Do not replace the homepage photograph, writing, statistics, animation or other page sections.

The supplied HTML uses a 40px utility bar and an 82px navigation panel, increasing on large screens. Your explicit request takes precedence: approximately **32px blue utility bar + 80px white navigation panel**, consistently across desktop sizes.

## Changes
1. Match the supplied header composition: recommendations at the upper left; Visit The Gambia, social links, language and Sign in at the upper right; balanced horizontal navigation on either side of the official centred NaTAA logo.
2. Place the existing official logo in the supplied subtle rectangular enclosure, approximately 112 × 71px, with the image contained inside rather than enlarging the header. Adjust its width at compact laptop sizes only if necessary to prevent collisions.
3. Set the desktop utility bar to approximately 32px and the main navigation panel to 80px. Remove excess vertical space, inherited logo offsets and padding. Keep all current colours and active-menu styling; do not adopt the prototype's different Visit button colours.
4. Keep the coordinated 960px desktop cutoff, with compact spacing for smaller laptop viewports. Do not copy the prototype's 1180px mobile cutoff, which would undo the recent laptop navigation correction. Preserve the existing mobile drawer, menu cards, menu order and all seven menu sections.
5. Keep NaTAA Assistant and the Quick Tools sticker containing Gambia time, map, sharing, trip planning and nearby places. Make their visible footprint slightly smaller through icons, spacing and desktop launcher dimensions; retain readable labels, working panels and comfortable touch targets. Preserve their existing positions and non-overlap behaviour.
6. Ensure the homepage starts directly beneath the shorter header. Keep dropdown placement and available-height calculations aligned with the actual header height.

## Technical details
- Update the existing header in `src/components/SiteHeader.tsx`, using the supplied header markup structure where compatible with existing links, buttons and menu handlers; do not insert a second header, iframe or the prototype's placeholder links and scripts.
- Consolidate the relevant height, logo-enclosure and spacing rules in `src/styles.css`; retain symmetric navigation columns for exact viewport centring.
- Scope smaller Quick Tools presentation to `src/components/home/HomeDock.css`, and assistant launcher presentation to the existing assistant styles. No changes to assistant requests, models, credentials or responses.
- Do not touch the CMS, database, content records, existing menu destinations or deployment settings.

## Verification
- Measure the blue bar at approximately 32px, white panel at 80px, and the logo centre at half the viewport width.
- Check widths 960, 1024, 1093, 1280, 1366, 1536 and 1920px, including shorter laptop heights. Confirm no overlapping labels, oversized images or horizontal overflow.
- Check phone/tablet widths including 390, 768 and the current 694px preview. Exercise menu drill-down, back, close and resizing across the desktop cutoff.
- Open all seven desktop menus; check their existing grids, links and close controls.
- Open NaTAA Assistant and the time/map Quick Tools panels; confirm visibility, close controls and no overlap. No paid AI request is needed for this presentation-only change.
- Read the final build checks. Use Chromium available here; report that actual Windows Chrome/Edge and the live Vercel deployment require separate verification after redeployment.
