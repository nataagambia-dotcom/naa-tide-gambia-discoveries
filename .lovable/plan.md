# Add Future-Ready Tourism and update the homepage search presentation

## Current state

- The About page renders its introduction and then the supplied “What Does NaTAA GAMBIA Mean?” section.
- The homepage footer has a separate row containing exactly these three links: Discover Your Gambia, Nearby Escapes: Senegambia, and West Africa Overland: Start in The Gambia.
- The homepage currently uses a different search title and description. The CMS Site SEO source is empty, so no CMS entry currently overrides the homepage metadata.
- The uploaded Future-Ready Tourism file is a self-contained section with scoped styles, responsive layouts and further-reading links; it contains no images.

## 1. Add the Future-Ready Tourism section

- Add “Building a Future-Ready Tourism System” to the bottom of the existing About page, directly below “What Does NaTAA GAMBIA Mean?”.
- Preserve the supplied section’s wording, order, colours, cards, typography, responsive two-column layouts, mobile single-column layout, sign-off and expandable further-reading list.
- Keep the supplied external reference links and their accessibility and focus behaviour. Do not add images, invent progress figures or turn the progress list into live metrics.
- Add a footer About link labelled “Building a Future-Ready Tourism System” immediately below “What Does NaTAA GAMBIA Mean?”, opening the About page at the new section.
- Keep the existing homepage-only footer behaviour and do not restore the removed collaboration line or logos.

## 2. Remove the three named footer links

- Remove the footer’s “Travel further” row containing Discover Your Gambia, Nearby Escapes: Senegambia, and West Africa Overland: Start in The Gambia.
- Remove only that row and its now-unused footer styles.
- Leave the three destination pages, their existing homepage features, menu links and all other content unchanged.

## 3. Set the Google/search title and description

Update the homepage’s search and sharing metadata to:

- **Title:** Your Digital Gateway to Explore The Smiling Coast of Africa
- **Description:** NaTAA Gambia is a comprehensive tourism platform dedicated to documenting and showcasing The Gambia’s diverse attractions, rich cultural heritage, iconic landmarks and authentic experiences to the world like never before.

Use the same wording for the homepage’s ordinary search description and its social title/description equivalents. Leave the visible About introduction, homepage text and every other page’s own metadata unchanged.

This sets what the website supplies to Google and social services. Google controls when it recrawls the page and may sometimes choose a different displayed snippet.

## 4. Verification

- Check the About page on phone, tablet and desktop widths: the new section appears below the NaTAA meaning section, its layout does not overflow, and the footer link jumps to it.
- Check the homepage footer and confirm all three named links are gone without removing their pages or other homepage sections.
- Inspect the rendered homepage head and confirm the exact title, description, social title and social description.
- Run the existing test suite and the project checks.
- After deployment, check the public homepage’s served metadata. Confirming Google’s actual search display requires Google to recrawl the page and cannot be guaranteed by the website.

## Technical details

- New files: `src/components/about/future-ready.ts` and `src/components/about/future-ready.css`, following the existing supplied-HTML component pattern and scoped to `#nataa-future-ready`.
- Edit `src/routes/about.tsx` to import and render the new section after `meaningContent`.
- Edit `src/components/home/HomeFooter.tsx` to add the new About hash link and remove the `hf-travel-row` navigation.
- Edit `src/styles.css` only to remove the unused `hf-travel-row` rules.
- Edit `src/routes/index.tsx` to replace its `head()` title, description, `og:title` and `og:description` values.
- No database, CMS records, sitemap entries, registry data or routes are changed.
