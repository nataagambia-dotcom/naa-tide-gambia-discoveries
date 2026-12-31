# Order nearby places and recommendation journeys

## Goal
Show places in an order visitors can follow, rather than sending them back and forth across The Gambia. Change only Get recommendations and What’s near me; preserve records, IDs, interest matching and other pages.

## Confirmed current behaviour
- What’s near me already sorts mapped places by estimated distance from the selected town or current location. Its initial reference is Banjul, explicitly labelled as a default.
- Get recommendations has a starting-town field. Without a recognised town it uses Kololi, or the Port of Banjul for cruise visitors, but its general results do not always disclose that fallback.
- The planner measures distance from the previous stop, but interest bonuses and random variation can outweigh distance when choosing the next place.
- Selected cultural immersive experiences are separate from the timed site journey because their exact meeting points are not confirmed.

## Changes
### 1. Make distance the priority
Keep the existing eligibility rules for interests, available time, visit duration and transport. Choose the closest eligible first stop to the starting location. From there, choose the closest eligible unvisited stop to the preceding stop, and continue in that order across the journey.

Remove random variation as a reason to jump to a more distant place. Replace the shuffle control with a way to revise choices, rather than promising random ordering. Use a consistent tie-break for places at the same distance.

This produces a nearest-next journey, not merely a list sorted by distance from the original town. For a coastal start and the visitor’s Bakau → Kunta → Basse example, the intended direction is nearby coastal stops first and inland stops later, subject to available time and matching interests. A visitor starting in Basse should instead begin near Basse.

### 2. Explain the order visibly
Always show the starting location, including Kololi when no recognised town was supplied and the port for cruise visitors. Explain unrecognised town entries rather than silently treating them as a known location.

Number recommendation stops in their visiting sequence. Label the first transfer as from the starting location and subsequent transfers as from the previous planned stop. Keep sequence numbers stable when a visitor marks a place visited.

Clarify that nearby results are nearest first from the displayed reference location. Preserve current-location permission handling, town selection and estimated distance/time labels.

### 3. Preserve honest limits
Use existing mapped coordinates, with no new pins or arrival targets. Keep existing road-distance estimates and transport assumptions; explicitly note that actual roads, ferries and access can affect travel order and times. Do not claim a shortest-road-route optimiser or live navigation.

Keep selected cultural immersive experiences separate and clearly labelled until actual meeting points are known. Do not change trip storage, directions destinations, the Tourism Map or other discovery lists.

## Technical details
- Update the candidate ordering in `src/lib/smart-planner.ts` so geographic distance is primary after eligibility checks, without interest or seed bonuses overriding it.
- Update results and starting-location messaging in `src/components/planner/SmartPlanner.tsx`.
- Make only the relevant ordering explanation changes in `src/components/home/NearMe.tsx`; retain its already-correct distance sorting.
- Update the old random-faith-order test to reflect the new owner-approved distance priority.

## Verification
- Add tests for the nearest suitable first stop and nearest suitable subsequent stops, including a three-stop coastal-to-inland fixture and the reversed starting location.
- Verify random seeds no longer disrupt geographic ordering; preserve interest/faith filtering, cruise origin, visit timings and multi-day continuity.
- Test nearby ordering from multiple towns and ensure displayed estimates remain ascending.
- Check both flows in the running browser at phone and desktop widths: starting-location disclosure, numbered sequence, transfer labels, location selection and visited-stop behaviour.
- Run the relevant tests and review the build checks before reporting completion. Live deployment remains separate from the preview change.
