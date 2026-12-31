# Choose where to explore and where to start

## Goal
Let visitors choose nearby places or a nationwide journey, separately from their starting location. Offer an explicit randomized nationwide journey for people outside The Gambia or anyone who prefers it. Keep every visiting sequence geographically coherent and matched to the selected interests.

## Visitor choices
Keep the existing four-step planner. Expand the Location step with clearly separated questions:

1. **Where would you like to explore?**
   - Places near me
   - Places across The Gambia
   - A specific area: Coastal Area, Greater Banjul, Brikama, or the existing seven region guides.
   - Explain Greater Banjul as Banjul and Kanifing together; do not merge the existing region records.
2. **Which city, town or village are you starting from?**
   - Search or enter the location, with suggestions from existing town names and mapped site localities.
   - Offer **Randomize my journey — I’m outside The Gambia or prefer a suggested start**.
   - Selecting randomization switches exploration to nationwide, visibly, rather than secretly combining it with a local-area restriction.
   - No location is compulsory when randomization is chosen. Skipping Location uses this clearly labelled suggested-journey mode, not an assumed current location in Kololi.

## Recommendation behaviour
- **Places near me:** prioritise eligible places nearest the supplied starting point, then follow suitable nearby stops. Longer journeys may extend outward; do not add unrelated places merely to fill the list.
- **Places across The Gambia:** choose an interest-matched set from different areas where suitable places and available time permit, then arrange the selected stops from the visitor’s supplied origin into a sensible place-to-place sequence.
- **Specific area:** narrow eligible places to that area before arranging visits from the supplied starting point. The starting location may be outside the chosen exploration area.
- **Randomize my journey:** select a varied, interest-matched nationwide set and a suggested starting place, then order the visits geographically. Offer “Try another journey” only in this mode; it changes the selection, not by shuffling the displayed visiting sequence.
- Start location-based journeys in the visitor’s area when suitable places exist, then progress toward more distant stops. Keep nearest suitable next-stop ordering rather than repeatedly jumping across the country.
- Respect duration, transport, pace, visit time, faith requirements and existing interest eligibility. A short journey cannot honestly promise visits across the whole country: explain when time or matching records limits coverage.
- Preserve cruise visitors’ Port of Banjul starting point unless they explicitly choose a different origin or randomized journey.
- Keep selected cultural immersive experiences separate from the timed site route unless their existing records support routing.

## Location accuracy and results
- Resolve entered names against existing town names, aliases and usable mapped localities. Show the resolved starting place before recommendations.
- If a name is ambiguous, ask the visitor to choose the matching locality. If it cannot be resolved, keep the entered text and ask for a recognised nearby town or the randomized option; never silently substitute Kololi or invent coordinates.
- Do not add external location services or send a visitor’s location to a third party for this change.
- Results show exploration choice, actual or suggested starting point, numbered stops and estimated transfers from the preceding stop.
- Keep road and ferry estimate caveats, visit tracking, saved-trip controls, links and existing records intact.
- What’s Near Me remains nearest-first with its reference location shown; do not turn it into randomized recommendations.

## Technical details
- The current Location step accepts a listed town and otherwise uses a Kololi/Port fallback. The current engine filters eligible mapped sites and orders fitting stops by distance from the preceding position; its seed argument is currently unused.
- Extend planner preferences with explicit exploration scope, area and location/randomized mode. Keep selection and geographic ordering as separate pure functions in `src/lib/smart-planner.ts`.
- Reuse existing town coordinates and aliases, mapped places, regional guide membership and curated theme keys. Define Greater Banjul and Brikama collections without changing registry identities. Use explicit coastal membership grounded in existing coastal towns and coastal place records, not a blanket West Coast Region assumption.
- For nationwide selection, balance eligible candidates across represented regions before sequencing them, using a seeded selection only for randomized mode. Keep the seed stable until the visitor requests another journey.
- Update `src/components/planner/SmartPlanner.tsx` controls, validation, skip/reset behaviour and results wording; scope any visual additions to the existing planner styles.
- No database, CMS, sign-in or deployment-setting changes are required.

## Verification
- Add tests for nearby-origin selection, nationwide regional coverage when enough eligible records/time exist, randomized selection with coherent order, deterministic results for a stable seed, different selections when alternatives exist, and selected-area membership.
- Test town aliases, unknown and ambiguous locations, randomization without a location, cruise origins, and preservation of interest/faith matching and multi-day continuity.
- Retain the existing coastal-to-inland and reverse-order tests. Update any assumptions that all modes always select the nearest candidate from the entire national pool.
- Check the full visitor flow in the running browser at phone, tablet and desktop widths: location choice, nationwide choice, area choice, skipped Location, randomized retry, Back and Start again.
- Run the relevant tests and full suite, check the final build report, and preserve all existing content and saved-place identities.
