# Homepage cover refinements and a designed phone experience

## What you asked for
1. The Makasutu photograph runs across the whole cover, with only a soft, local light patch behind the writing, as in the new file (Twilight River 21).
2. The navy box on "Explore The Gambia" disappears; it shows only on the menu that is open.
3. A slightly larger logo.
4. A properly designed phone layout across the website: full-width photographs, a compact header, and side-swipeable rows inside collections. The page itself never scrolls sideways. Desktop stays as it is.

## Part 1 – Homepage cover (computer and tablet)
- Stretch the photograph edge to edge across the cover, replacing the current left-to-right fade that leaves a pale panel.
- Use the new file's exact soft oval of light in the upper-left, behind the heading, search and highlights only. The lower-left returns to the natural scenery, so the cover reads as one continuous picture.
- Add the file's faint light halo on the small text so it stays readable over the photo.
- Keep the slow photo movement, the pause button and the photo credit.

## Part 2 – Header
- "Explore The Gambia" looks like the other six menu names when closed. The navy box with gold underline appears only on whichever menu is open, then goes away when it closes.
- Enlarge the logo inside its enclosure on computer and phone, keeping the 32px blue bar and 80px menu row. The logo stays centred.

## Part 3 – Phone homepage
```text
[ blue bar: Get recommendations | Visit | ENG ]
[ Menu            LOGO                        ]
[ full-width Makasutu photo                   ]
[   YOUR GATEWAY TO / Explore The Gambia      ]
[   search bar                                ]
[ One Nation. Endless Discoveries.            ]
[ (230+) (130+) (30+) (600+) (3)  -> swipe    ]
```
- The photograph fills the top of the screen, with the heading and search sitting on it, like the Morocco example, instead of a tall pale block above a photo.
- The five highlights move below the photograph into one compact row that swipes sideways.
- Homepage sections that stack many cards on phones (themes, regions, experiences, events, news, wildlife, journeys) become swipeable rows, with the next card peeking in to show there is more.
- Tighter spacing between sections.

## Part 4 – Phone layout on the rest of the website
Applied through shared styles so every page of a kind changes together:
- **Page tops:** full-width photographs with shorter headings and less empty space.
- **Filters, categories and tabs:** one swipeable row of pills instead of several wrapped lines.
- **Card collections** (related places, galleries, highlights, "more like this"): swipeable rows.
- **Long directories** (all sites, search results, classification lists): stay as vertical lists with "See more", because swiping through 200+ places would be harder, not easier.
- **Place pages:** full-width lead photo, swipeable photo gallery and nearby places.

The three pages built from your exact HTML (Tales & Proverbs, Hall of Legends, History Archive) keep their supplied layout.

## Checks before I report back
- Homepage and each page type at phone sizes (360, 390, 430), tablet and computer widths.
- No sideways scrolling of the whole page anywhere; rows swipe by touch.
- Computer layout compared before and after to confirm it is unchanged apart from Parts 1 and 2.
- Menus, search, Quick Tools and Ask NaTAA still work.
- A trial build for Vercel; the live Vercel site updates only after it redeploys.

## Technical details
- `src/components/home/ExploreOpening.css` / `.tsx`: at 651px and up, `.twr-visual` becomes `inset: 0` with the file's radial mask (`ellipse 665px 435px at 135px 105px`; 600×420 at 115px 110px between 651 and 850px), background `#e8f0e9`, and the text-shadow rule. Under 651px: photo as full-bleed backdrop with copy overlaid and a top-down light fade; highlights rendered after the cover in a `scroll-snap` row.
- `src/styles.css`: drop the always-on navy rule from `.header-explore-mark` (keep it for `[aria-expanded="true"]`); raise `.header-brand img` size within the existing 80px row and the 78px phone row.
- Phone rules sit in `@media (max-width: 767px)` using a shared swipe-row pattern (`overflow-x: auto`, `scroll-snap-type: x mandatory`, hidden scrollbar, `overscroll-behavior-x: contain`), applied to existing grid and pill classes. No content, data, CMS or route changes.
- Leaflet maps keep `gentleMapGestures`; swipe rows do not wrap maps.

## Order of work
Parts 1 and 2 first, then the phone homepage, then the rest of the site by page type, checking each before moving on.
