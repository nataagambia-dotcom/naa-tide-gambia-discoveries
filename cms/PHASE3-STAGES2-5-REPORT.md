# NaTAA CMS — Phase 3, Stages 2 to 5 report (19 December 2026)

Approved by the owner on 19 December 2026 ("Stages 2 to 5, all"). Stage 1 is reported in `PHASE3-STAGE1-REPORT.md`.
No paid service was activated. The public website's pages, design, URLs and source files are unchanged.

## Stage 2 — live publishing

**How it works.** Each collection has a "Live on website" switch (Website publishing screen). When a live collection is
published, the CMS writes the published copy to private storage (`published/current.json` and
`published/live-<version>.json`, through `lib/storage.mjs`). The website loads the current version before its own code
runs, so every page, list, map, search and count is built from it. Collections that are not live, or whose published
copy equals the built-in file, use the built-in file exactly as before.

**Verified**
- CMS rules (automated, 11 new tests): nothing reaches the website until a collection is switched live; only the
  published copy does; a live collection cannot be unpublished or archived; a publication that breaks the structure
  the pages rely on is refused; one entry can be published on its own.
- Website, preview: a test publication appeared on first load (complete server-rendered page) and, when published while
  the server was running, in the browser; withdrawing it returned the built-in text. No browser errors.
- Website, published-style build (same runtime as the published host): start-up load, public content address, a new
  publication noticed after 15 seconds and shown in a browser, complete pages for link-preview crawlers.
- Real database: a test SEO entry was published, went live, showed on `/visit`, and was removed again. `Site SEO` was
  left switched live with no entries (no visible effect).

**Limits, stated plainly**
- After a publish, a running server instance cannot rebuild its pages from the new content. Until it restarts, it
  sends visitors a light page that is assembled in their browser from the new version; link-preview and search
  crawlers get a complete page from the version that instance holds. On the current host instances restart on their
  own schedule, so crawlers may see the previous wording for a while after a publish.
- If private storage cannot be read when a server instance starts, the website serves its built-in files rather than
  an error page. Because live collections cannot be unpublished and identified entries cannot be deleted, this can
  show older wording during an outage, never withdrawn records. `cli export-published` writes the published content as
  files so the built-in files can be refreshed at any rebuild.
- `CMS_LIVE_CONTENT=on` is saved for the preview. The published website picks it up at its next publish from Lovable.
- Public read-only content address: `/api/public/content/index` and `/api/public/content/<collection>`.

## Stage 3 — remaining manual tools

Built and checked in a browser as the owner: add an entry to a list collection; publish a single entry; draft preview
on the real website (signed-in administrators only, two hours per device); Page SEO screen (title and description per
page address, applied to the website when `Site SEO` is live); stored translations per entry with draft/approved
status, "original changed" warning and export; media picker in the editor; "Allow on website" for uploaded originals
(a public copy is made; the original stays private).

**Not built — still missing**
- Editing navigation menus and the fixed wording inside page layouts (homepage sections, headers, footers). These live
  in the website's code, not in a collection; moving them into the CMS is a separate piece of work.
- Showing stored translations on the public website. The website still translates in the visitor's browser.
- Clock-based automatic backups (they run once a day when an owner or admin opens the dashboard).
- Not tested: uploading a new media file through the dashboard and allowing it on the website (the code path is
  covered only by the Stage 1 storage tests).

## Stage 4 — AI in the dashboard

- Provider-neutral layer (`lib/ai.mjs`): OpenAI, Claude (Anthropic) and Gemini drivers, each called with the owner's own
  key held as a private server setting (`OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GEMINI_API_KEY`). Provider and model are
  chosen in the dashboard; the model list is loaded from the provider with the key. On/off switch, monthly token limit
  and a dollar limit that applies once the provider's prices are entered.
- Assistant: reads and searches the content, then proposes edits, new entries, SEO text and translations. It cannot
  save or publish. Each proposal shows before and after; approving saves a draft only; publishing stays a human step.
  It cannot change permanent IDs or create registry places.
- Visitor assistant (Ask NaTAA): can be switched to the owner's own key in AI settings; otherwise it keeps using
  Lovable's AI service. With the own key the answer arrives in one piece rather than word by word.

**After the independent review**: the visitor assistant on the owner's key now stops at its own monthly token limit (set in AI settings, counted in private storage) and sends only the recent part of a conversation; `export-published` puts changed, not-live copies in a separate `not-live/` folder. Open point: the OpenAI driver relies on OpenAI keeping each response briefly to continue a tool step; an organisation with zero data retention would need a different continuation, untested.

**Verified**: automated tests with simulated provider replies for all three providers (request format, tool round trip,
usage accounting, limits, refusal messages, proposals → approval → draft only, rejected proposal changes nothing).
With the owner's real OpenAI key: sign-in to OpenAI and the model list work.

**Not verified**: a real answer from any provider. OpenAI refused the first real request with "You have no credits
remaining". Claude and Gemini were never called for real (no keys). The visitor assistant on the owner's key was not
exercised for the same reason.

## Stage 5 — portability

- Snapshot and restore rehearsal including the new tables (settings, releases, proposals, translations, AI usage and
  messages): restored into a new empty local PostgreSQL 18 database; counts and content fingerprints identical; a second
  restore refused.
- `cli export-published <dir>`: all 32 collections exported; the 31 source collections byte-identical to `src/data`.
- `cli media-export <dir>`: writes every stored original with a checksum manifest (not run for this report; the 305
  originals were re-verified in place: 305 of 305).
- Fresh snapshot in private storage and a standard `pg_dump` of the live database delivered with this report.
- Tests: 92 of 93 CMS tests pass on a temporary local database (the remaining one needs the 305 real media files and
  passes against the real storage check above); 436 website tests pass.

## Moving to your own server later

1. PostgreSQL 15+ and Node 22+. Restore the dump (`cli restore`) or a snapshot (`cli snapshot-restore`) into an empty database.
2. Set `CMS_DATABASE_URL`, `CMS_DATA_DIR` (private directory) and copy the originals there (`cli media-export`), or keep a private bucket with `CMS_OBJECT_STORE_URL`/`CMS_OBJECT_STORE_KEY`.
3. `node start.mjs` behind HTTPS; set `CMS_SERVICE_URL` on the website to reach it. Add your AI key(s) as environment variables.
4. Set `CMS_LIVE_CONTENT=on` for the website. On a Node host, restarting the website process after a publish gives complete server-rendered pages immediately.
