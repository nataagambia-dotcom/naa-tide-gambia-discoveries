# Fix desktop navigation and menu sizing

## Scope
Correct only the navigation layout and menu sizing. Keep the existing branding, centred logo, content, links, interactions, mobile menu, CMS and database connections. No redesign or unrelated work.

## Confirmed findings
- The desktop header is hidden below the `xl` breakpoint; the mobile/tablet header appears instead.
- Desktop dropdown visibility and several desktop card layouts independently start at 1280 CSS pixels.
- Several card-width formulas impose minimum widths of 200–220 pixels beside a large side image. Those minimums must be adjusted when extending desktop menus to narrower windows.
- Culture & Heritage and Stories have deliberately different desktop grids. Keep those designs rather than applying three columns indiscriminately.

Windows scaling and browser zoom reduce the available CSS viewport. Layout should respond to that usable space, not identify visitors by their operating system or pretend a narrow window is wider.

## Implementation
1. Replace the header’s independent `xl` visibility classes with coordinated navigation-specific rules. Start with horizontal desktop navigation at 960 CSS pixels and above; verify that every label fits before finalising that cutoff. Use smaller existing spacing and logo dimensions in the compact desktop range, keeping the logo on the true viewport centre. Retain the drawer below the usable desktop cutoff.
2. Apply the same cutoff to desktop dropdown visibility and desktop menu layouts. Restrict drawer-specific styles to the drawer so they cannot affect desktop menus.
3. Restore three-column card layouts for menus designed for three columns, including Explore, Experience and Gambia Beyond. Preserve Culture & Heritage’s four-column arrangement, Things to Do’s existing arrangement, Stories’ two columns and Visit’s planning tabs.
4. Size cards and side images from their actual container width and available height. Remove width floors that cause overflow, cap image size, preserve image proportions and keep titles readable. Allow vertical scrolling on short or highly zoomed windows rather than cropping cards.
5. Verify all seven menu sections, opening and closing, link navigation, resize transitions and mobile drawer behaviour. Leave Ask NaTAA and all other features untouched.

## Verification
- Check compact desktop widths around the final cutoff, plus 1024, 1180, 1280, 1366, 1536 and 1920 CSS pixels, including short laptop windows.
- Check representative effective viewport sizes for 125%, 150% and 200% display scaling/browser zoom. These are layout simulations, not claims of testing real Windows settings.
- Confirm horizontal navigation, centred logo, intended grid columns, bounded images, readable titles, no sideways scrolling and accessible close controls.
- Recheck phone and tablet widths to preserve the existing drawer and touch interactions.
- Run Chromium browser checks and Microsoft Edge checks if an Edge executable is available. If actual Chrome or Edge is unavailable, explicitly report that limitation; do not label Chromium simulation as a real Windows Chrome/Edge test.
- Check the latest build result and save the navigation-only changes. A live Vercel check follows redeployment; distinguish that from local verification.

## Technical details
Primary changes belong in `src/components/SiteHeader.tsx` and navigation-related rules in `src/styles.css`. Keep the symmetric header grid and shared `MenuPanel`; coordinate visibility, dropdown and grid breakpoints instead of changing global Tailwind breakpoints or adding operating-system detection. No data, service, dependency or deployment changes are planned.
