# Site-wide image audit and authentic photo replacement

## What the audit found so far

A first count of the images the website uses today:

| Area | Images | Finding |
| --- | --- | --- |
| Tourism places (238 profiles) | 628 photo slots, 158 different photos | 60 slots are AI-generated illustrations; one photo is reused across 45 places; 38 places have a single photo |
| Town pages | 38 cover photos | 8 are AI-generated illustrations |
| Homepage, Wonders, Hidden Islands, Off Season, responsible travel | about 30 covers | Mostly AI-generated or AI-enhanced, and labelled as such |
| Experiences | 236 slots, 136 photos | 150 are under 1000 px wide; many repeat the same photo |
| Themes | 27 gateway photos | 20 are under 1000 px wide |
| Food guide | 49 slots | 40 are under 1000 px wide |
| Things to Do | 26 covers | Stored without a credit record of their own |
| Travel news | 6 | Stored without a credit record |
| Menu, planner, halal, vegan, chefs, wildlife, West Africa, Beyond | about 290 files | Not yet classified; to be checked one by one |

## What will be done

1. **Full inventory.** List every image on the site with where it appears, its source, credit, licence, pixel size, and whether it is AI-made, generic, repeated, or shows somewhere other than the place it stands for. Saved to your Files as a spreadsheet.
2. **Find authentic replacements,** in this order of priority:
   - AI-generated and AI-enhanced images (enhanced ones go back to the original photograph in HD)
   - the photo reused across 45 places, and other generic repeats
   - photos that do not show the named place or activity
   - photos under 1000 px wide, replaced by the full-size original or a better photograph
   Sources: Wikimedia Commons first, then Pexels, Flickr (reusable licences only), and official platforms only where the page states that reuse is permitted.
3. **Verify each candidate before use.** The source page's title, description, location or coordinates and categories must name the Gambian place or activity. I then look at the photo itself to confirm it matches. Anything from Senegal or elsewhere, or with unclear location or licence, is rejected.
4. **Replace in place.** Only the image address, description for screen readers, credit, source link and licence change. Text, layouts, NaTAA IDs, classifications, list numbers, filters and links stay exactly as they are.
5. **Keep what cannot be replaced.** Where no authentic reusable photo exists, the current image stays, keeps its honest label, and is listed in the spreadsheet as "awaiting authentic photo" for you to supply later.
6. **Check and report.** Every replaced image is loaded on its page on phone and desktop widths; existing tests are run; the final report gives counts replaced, kept, and still awaiting.

## Left untouched

- The three Stories pages built from your supplied files and the Dark Tourism manuscript, which you asked to keep exactly as supplied. Their images are included in the audit list only.
- The logo, classification emblems, icons, maps and flags.
- Partner photos in Top Picks supplied for those businesses.
- Places outside The Gambia (Senegal and West Africa pages) keep photos of their own country; they are checked for accuracy against that country, not replaced with Gambian photos.

## Expected outcome and limits

- Well-photographed places (Banjul, Kunta Kinteh Island, Wassu, Abuko, Kachikally, Tanji, the coast) should all get authentic HD photographs.
- Many small villages, remote islands and specific cultural ceremonies have no reusable photograph online. Those keep their current image and are flagged rather than given a look-alike.
- The work is large, so it runs in batches: illustrations first, then places, towns, experiences, themes and food, then the remaining sections.

## Technical details

- Place photos are edited in `src/data/tourism-sites.json` (`photos[]`: `url`, `alt`, `credit`, `source`, `licenseUrl`); keys, `registryId`, `manuscriptId` and `number` are not touched. Same pattern for `town-heroes.json` (`kind: "illustration"` becomes a photograph record), `experience.json`, `themes.json`, `food-guide.json`, `things-to-do.json`, `travel-news.json`, and the illustrated covers in `src/lib/home-visuals.ts`, `wonders.ts`, `islands.ts`, `off-season.ts`, `responsible-travel.ts`.
- Wikimedia metadata (author, licence, dimensions, description, coordinates, categories) is read from the Commons API per file; originals under 1600 px on the long side are only used when nothing larger exists. Wikimedia photos stay linked at a 1600–1920 px rendition; Pexels and other sources are uploaded as site assets with pointer files so they also reach the Vercel copy.
- Credits continue through the existing `ImageCredits` and per-photo credit lines; no component or layout changes.
- Before editing, check whether the CMS overlay holds its own copy of any photo record, so a publish from the CMS does not bring an old image back.
- Tests: existing registry, region and discover tests must pass unchanged; a small test asserts that every photo record has a credit and a source link.
