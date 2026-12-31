# Easier location choices and GPS

## Goal
Let visitors continue after one useful choice, without making them answer every location box. Keep interest matching, selected-area boundaries and coherent place-to-place visiting order.

## Confirmed current behaviour
- The planner disables Continue until a town resolves, Randomize is selected or the cruise default applies. Choosing a region alone does not satisfy this requirement.
- The planner has no GPS button. The separate What's near me panel already has Use my current location, but its manual selector lists only the existing discovery towns.
- Planner suggestions come from discovery towns and mapped registry localities, not a comprehensive settlement directory. Tallinding and Baddibu did not appear in the checked location sources.
- Random mode currently bypasses selected-area filtering, so it cannot safely stand in for an area-only journey.
- The supplied screenshot shows Places across The Gambia already selected while the second box still says to enter a recognised location or choose Randomize to continue. This is the exact duplicate requirement to remove.

## Changes

### 1. Make choices alternatives
Keep Continue visible, and enable it after any meaningful travel-status, exploration-area, nationwide, resolved-location or random-journey choice. Do not count an untouched default as a deliberate selection.

Add another Continue button at the top right of the planner's question area, retaining the bottom button. Both buttons use the same readiness rule and advance exactly one step, without resetting selections. Keep the top button visible and neatly positioned on phone, tablet and desktop screens without covering the question heading.

- **Specific area:** choosing the area is enough. A city/town/village is optional. Without one, select a suitable starting place inside that area and label it Suggested starting place, not Your current location.
- **Across The Gambia:** continue without a town, with an interest-matched nationwide journey and a labelled suggested start. An optional supplied location determines the first stop.
- In the screenshot's selected nationwide state, mark the city/town/village box Optional and remove the blocking instruction. Do not require an additional click on Randomize my journey to make the nationwide choice valid.
- **Travel status only:** continue without forcing another answer; use a labelled suggested nationwide journey if there is no starting location. Preserve the Port of Banjul cruise default.
- **Entered town or GPS only:** continue without requiring another exploration selection; use nearby-first discovery unless the visitor deliberately chose another scope.
- **Randomize:** remains an explicit nationwide alternative, with a coherent visiting sequence.
- **Places near me only:** allow Continue to advance into a focused location-permission prompt rather than requiring both boxes. Offer GPS or manual entry there. Actual nearby results require a real origin; if permission fails, keep choices and explain how to enter a location or choose a suggested journey. Never silently assume Kololi or Banjul is their current position.

Once a location or area is supplied, do not ask for it again. Going back retains selections. Keep optional starting location clearly marked and avoid contradictory scope/location controls.

### 2. Add GPS to the planner
Add Use my current location beside Places near me and the manual location input. Request browser permission only after an explicit action. Show locating, success, permission-denied, timeout and unavailable states. Use returned coordinates directly for nearest-first ordering, without requiring a matching town name.

Preserve the separate What's near me panel's GPS option and give both places consistent messages. Explain that device/browser permission is required; the website cannot turn on device GPS itself. Do not store precise coordinates permanently.

### 3. Expand and share locality search
First obtain and inspect a reusable, licensed Gambian settlement directory with real coordinates. Check source coverage and accuracy before adding it; do not claim every village is present without evidence.

- Share the same searchable locality catalogue between Get recommendations and What's near me.
- Support Tallinding and verified remote settlements, spelling variants and region-qualified duplicate names.
- Treat Badibu/Baddibu carefully: distinguish district/area names from individual villages. Offer verified area or settlement matches instead of inventing an exact village point.
- Combine verified directory records with existing town aliases, deduplicate results and retain source attribution.
- Allow typing rather than scrolling a huge list. Show useful matching suggestions and an honest no-match message with GPS as an alternative.
- If a complete suitable directory is unavailable, report actual coverage and missing names rather than fabricate locations.

### 4. Preserve recommendation correctness
Resolve scope and origin separately. A suggested start must not activate random nationwide mode for an area-only journey. Keep selected interests and faith rules, geographically coherent ordering across days, nearest-first nearby results, and existing travel-estimate caveats. Preserve all registry IDs, records and CMS functionality.

## Technical details
Update SmartPlanner location readiness and navigation using a small testable choice resolver. Extend planner preferences to represent known GPS/manual origins separately from suggested starts. Update smart-planner selection so area filtering survives a missing origin. Put the verified locality catalogue and matching helpers in a shared module, consumed by SmartPlanner and NearMe; do not change the tourism registry to add settlements.

## Verification
- Tests for status-only, area-only, nationwide-only, manual-only, GPS-only and random choices; untouched defaults; no repeated questions; retained selections on Back.
- Reproduce the screenshot: select Places across The Gambia, leave the town empty and Randomize unselected, then verify Continue advances. Repeat with a specific area selected and no town.
- Tests proving area-only results stay inside the selected area, GPS/manual journeys begin nearest the actual origin, and nationwide journeys remain interest-matched and coherently ordered.
- Tests for Tallinding, verified remote localities, Badibu/Baddibu aliases, ambiguous names and unmatched input.
- Browser checks on phone, tablet and desktop for Continue, searchable locations and all GPS outcomes using simulated permissions and coordinates.
- Check that top-right and bottom Continue both advance the same step with identical enabled states, including the screenshot's nationwide-only selection, and that neither overlaps headings on small screens.
- Read the latest build check and run relevant tests. Real device GPS accuracy and permission prompts require a device check; deploy to Vercel for the live site to receive changes.

## Scope
Planner and nearby-location discovery only. No redesign, database replacement, CMS changes or unrelated work.
