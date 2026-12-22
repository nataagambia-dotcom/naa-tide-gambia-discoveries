# Culture, Experience and Stories refinements

## Scope
Change only the pages, navigation and closing area requested. Preserve existing registry records, NaTAA IDs, classifications, written collection content, photo credits, CMS connections and functionality. Keep other desktop layouts unchanged.

## 1. Culture & Heritage: one clear starting page
- Make the main Culture & Heritage navigation choice open `/culture-heritage` first, rather than sending visitors straight from an unrelated page into a collection.
- Lead with **11 Ways into Gambian Culture & Heritage**, followed by the eleven photographic choices. Remove the aggregate “134…” treasure display and its associated wording; do not delete records or change their IDs.
- Provide all eleven collections as named filter buttons, plus a clear Show all choice. Keep search and shareable filter links working. Selected filters show only the matching collection.
- Replace the dark presentation with bright, readable cultural colours across the main page, all eleven collections and their individual heritage stories. Preserve each collection's distinct colour identity, with accessible text contrast.
- Use a different authentic, reusable Gambian photograph for the main cover, not one of the eleven collection covers. Verify its subject and licence and preserve discreet credits; if no suitable image is verified, hold that replacement rather than inventing one.
- Keep the “Live it”/general Experience presentation out of Culture; it remains under Experience.

## 2. Homepage-only closing area
- Show the entire shared closing area only on the homepage: everything from **Ready to discover The Smiling Coast?** through the logo, links, contacts and social icons.
- Apply this once at the shared closing-area boundary so it also covers the supplied Stories pages and every other page using it.
- Leave the homepage closing area unchanged. Keep the linked pages available at their existing addresses.

## 3. Regenerative Experience stands alone
- Give the Regenerative Experience choice under Experience/tab 4 its own focused destination.
- Show only its introduction, regenerative categories and relevant experiences. Do not repeat the general Experience heading, traditional-experience section or Smiling Coast journey above it.
- Keep regenerative category pages and their existing information working, with return links to the focused regenerative page.

## 4. Two cards side by side on mobile
- Historical Gallery / **Windows into the Past**: show two cards per row throughout archive choices, room lists and inner lists of records.
- **Gambian Folktales**: show two cards per row on the main collection choices and inner lists.
- Use compact titles, dominant photographs and readable credits; remove narrow-screen rules that revert these lists to one oversized card.
- Individual photographs, document viewers, videos and full written stories remain readable detail views, not squeezed into two columns.
- Preserve the supplied pages' desktop design and interactions.

## 5. Stories presentation and Hall wording
- Move the Stories of The Gambia left cover upward on desktop, aligning it with the choices alongside it rather than vertically centring it lower down. Check both the Stories page and its navigation presentation.
- Update the Hall heading and introduction to:

  **Hall of Gambian Legends & Icons**

  Honouring the people who shaped our history, culture and identity.

  Each name inscribed in this Hall is a researched, curated and verified record of contribution, impact and legacy. We preserve our national memory so future generations can discover their heroes, connect with their stories and understand the people who shaped our nation.

- Remove the duplicate “Every name has a legacy” text block and the “Enter the Chambers / Discover the people, stories and legacies that shaped Gambian history” introductory text. Keep the actual chamber cards and links.
- Rename the selection explanation **How a Hall of Famer Is Chosen** and place it at the bottom of the Hall's main content, before any end-of-page boundary. Preserve the selection process and nomination functionality.

## 6. Correct return navigation
- Test actual browser Back as well as each visible in-page return link.
- Entering Culture from the main navigation, then Peoples & Languages, must return to Culture rather than the previous Experience screen.
- Preserve the originating list's selected filters and scroll position when returning from a detail page where possible.
- For direct links with no relevant prior page, return to the correct collection or section, never an unrelated page.
- Check supplied Stories' hash-based navigation so Back returns from a chamber, archive room or folktale collection to its own parent view.

## Technical details
- Use shared Culture styling and existing collection colour definitions, scoped so unrelated pages retain their design.
- Extend the Culture landing page's validated URL filters to cover eleven stable collection slugs; preserve existing valid links where practical.
- Coordinate Culture navigation in SiteHeader/MenuPanel with the landing-first behaviour.
- Isolate the regenerative destination using existing regenerative data; update menu and category return links together.
- Guard the shared HomeFooter by the current homepage path, preserving its homepage output.
- Edit the existing supplied Stories markup and scoped styles only where requested; retain listener cleanup and archive/folktale/chamber behaviour.
- Add small tests for collection filtering and section-isolation rules; no schema changes or CMS record refresh is required for these presentation changes.

## Verification
- Check phones at 360, 390 and 430 CSS pixels, tablet at 768, compact laptop at 960/1093, and desktop at 1280 and 1536.
- Exercise all eleven Culture filter buttons and a representative detail page from each collection; verify distinct colours, readable text and preserved identities/credits.
- Check mobile archive and folktale lists at both levels for two-column layout, no sideways page overflow and usable touch controls.
- Exercise Culture → Peoples & Languages → Back, filtered list → story → Back, regenerative → category → Back, and supplied Stories inner views → Back.
- Verify the closing area remains on the homepage and is absent from other routes using it.
- Check the exact Hall wording and Stories cover alignment, then run relevant tests and review the latest build results.
- Use Chromium here; check Chrome and Microsoft Edge if available. Report any browser or real-device checks that cannot be performed.
