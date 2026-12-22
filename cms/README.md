# NaTAA independent CMS — Phase 2

## Status and isolation

This module runs on **Node.js 22+ with standard PostgreSQL 16+**. Its private dashboard is the website’s new `/admin` route; its service is separate from the existing public website. It uses no Supabase, Neon, Lovable Cloud, external authentication, external storage or AI service. The newly connected Supabase project is not read, written or used by this CMS.

**Public pages, designs, navigation, content JSON, URLs, assets, maps, planners, passports and the public assistant have not been modified.** CMS publishing currently updates the database snapshot only. Public loaders still use their original source files. Switching the public website to database content is a separate Phase 3 decision, requiring route-by-route integration and tests; this module must not be presented as already doing that.

## Phase 3 Stage 1 additions

The same handler now runs three ways: `bun run start` (stand-alone private service on your server), embedded in the website's server on Node hosts when `CMS_DATABASE_URL` is set and `CMS_SERVICE_URL` is not, or behind the proxy as before. Remote databases use verified TLS by default; a Supabase-hosted PostgreSQL is verified with its public root certificate in `certs/`. Media originals and snapshots use `lib/storage.mjs`: a private disk (`CMS_STORAGE=file`) or a private bucket (`CMS_STORAGE=object`). `node cli.mjs snapshot`, `snapshot-verify <location> [sha256]` and `snapshot-restore <location> [sha256]` manage complete table snapshots; restore works only into an empty database. See `PHASE3-STAGE1-REPORT.md` for results and the published-host limitation.

## What is included

- A private administration portal with form-based editing for scalar fields and expandable nested arrays/objects, plus an advanced JSON editor for complete collection structure, additions and reordering.
- All **31 source JSON collections**, original byte strings and SHA-256 checksums, original parsed content, independent drafts and published snapshots. Empty sources are retained too.
- Permanent IDs, keys, source numbers and existing slugs are protected. Original registry identities are retained separately; missing public IDs are not invented. Only an owner may add an explicitly allocated new site identity. Reserved/reassigned historical slots cannot be allocated by normal editing.
- Owner/admin/editor/publisher/viewer roles enforced on every protected request, salted scrypt passwords, private expiring sessions, CSRF and same-origin checks. No public registration, no default account/password. Named accounts, account deactivation and password change with session revocation.
- Optimistic revision checks, atomic updates, version history, restore-as-draft, draft/publish/unpublish/archive at **collection level**. A collection may contain multiple records; this is not per-record publishing.
- CSV, XLSX and JSON exports/imports using the same lossless `path,label,value` template. IDs and nested references remain within JSON `value` cells. Validation occurs before committing, and all rows commit atomically. Excel’s cell limit causes a clear refusal rather than truncation; use CSV/JSON for oversized records. `.xls` is not supported.
- A credited media library with original references, 305 CDN asset pointers, actual independently stored originals where attached, byte checksums and administrator uploads without resizing. External-reference photos are not silently copied or stripped of credit. Private original download and attribution editing. No automatic remote URL download/SSRF.
- Activity logs, content-only checked backups and owner-only restore-as-draft, plus a full PostgreSQL/media backup and isolated recovery CLI.

## Scope limits, deliberately not hidden

The 31 JSON collections are not every page’s entire content. Some pages, navigation, homepage sections, recommendation rules and additional collections remain embedded in TypeScript/JSX. Their source is preserved in Phase 1, but **no public-code editing, homepage visual editor, or source-to-database rewrite is included in this Phase 2 module**. They require explicit content schemas and safe public adapters during the next authorised phase. The portal does not execute source code or accept HTML scripts.

Existing visitors’ saved trips and achievements remain in browser storage; visitor accounts, booking/enquiry delivery, multilingual editorial workflows, administrative AI and a separate code-development pipeline have not been migrated or activated. The existing public assistant is unchanged and still depends on its existing AI Gateway configuration. The full website’s build-tool portability remains a later migration task. The CMS service itself is independently runnable now.

## First local setup

1. Install Node.js 22+, PostgreSQL 16+ including `pg_dump`/`pg_restore`, and Bun (or npm).
2. In PostgreSQL create a dedicated login role and database you own. Do not use a superuser for the running service. Keep the database on loopback/private networking.
3. Copy the values in `cms/.env.example` into **private environment settings outside the repository**. Do not commit passwords, connection strings, dumps or uploaded media. Create a private writable `CMS_DATA_DIR` on a persistent disk. Set `CMS_ALLOWED_ORIGINS` for your actual host; for localhost use `http://localhost:8080`.
4. `cd cms && bun install`
5. `bun run migrate` — creates only the dedicated `nataa_cms` schema.
6. `bun run seed` — reads the existing 31 JSON sources; inserts only missing collections; never overwrites drafts or republishes removed content.
   After the website's built-in files change (for example a photo audit), `node cli.mjs refresh` brings unedited, not-live collections up to date (the earlier copy is kept as a version; edited or live collections are reported and left alone; identities must be unchanged), then `node cli.mjs media-refresh` updates the photo records: same photo at a new size keeps its record, new photos are added, unused records are kept and marked. Take a snapshot first.
7. `bun run verify` — validates source bytes/checksums and semantic equality. Its `ok` covers originals; `draftEqual`/`publishedEqual` report whether copies have subsequently changed.
8. `node cli.mjs media-seed` — retains pointers and credited photo references.
9. If you have the Phase 1 media archive, safely extract its `media/lovable-hosted/` subtree outside the repository. Supply that subtree root to `node cli.mjs media-attach /private/extracted/media/lovable-hosted`. It expects `src/assets/...` beneath that root. `node cli.mjs media-verify` checks actual files.
10. Set `CMS_OWNER_EMAIL`, `CMS_OWNER_NAME`, `CMS_OWNER_PASSWORD` privately for `bun run owner` only; password must have at least 12 characters. Unset afterward. No owner credentials are supplied with the repository.
11. `bun run start` starts the loopback-only service. In the website’s server environment set `CMS_SERVICE_URL=http://127.0.0.1:8090`.
12. Run the website as usual and open `/admin` in a top-level tab. The independent dashboard uses secure Lax cookies, so a cross-site editor iframe may not retain its session. Do not weaken cookie security to work around the iframe.

The sandbox local PostgreSQL instance is temporary testing infrastructure, not production hosting. Data must be backed up before restarting the sandbox. Nothing has been purchased.

## Independent VPS deployment preparation

A normal Linux VPS can run the database, this Node service and the separately built public website. A reverse proxy terminates HTTPS. Keep PostgreSQL and CMS port 8090 private; expose `/admin` through the website and `/api/cms/` through either the website proxy (`CMS_SERVICE_URL`) or a same-origin reverse proxy. Never let a public caller set trusted internal `x-cms-original-origin`; the website proxy overwrites it. If routing directly to this service, strip that header and set it to your canonical HTTPS origin at the reverse proxy.

Use dedicated OS accounts, private file permissions, firewall, security updates, TLS, monitored disk capacity and off-host backups. For production, split the database migration/ownership role from the runtime role: grant runtime USAGE on `nataa_cms`, SELECT/INSERT/UPDATE/DELETE on its tables and sequence permissions, but no schema creation or superuser powers. Migrations run manually with the migration role. Set SQL statement timeouts, proxy upload limits and login-abuse controls at your independently operated proxy/firewall. No paid service is required by the code.

The CMS API is authenticated; it is **not a public visitor content API**. A future public adapter must serve only the published snapshot and must return absence for unpublished/archived content, without JSON fallback. Do not expose the private documents endpoint to visitors.

## Backup and restoration

### Content backup from dashboard

The download includes original sources, drafts, published snapshots and media reference/attribution metadata, with an integrity checksum. It does **not** include file bytes, passwords, users, session data or activity/version tables. Dashboard restore validates all collections against the preserved source inventory and restores drafts only. It never republishes or touches accounts/files. Version history records the state before each restore.

### Complete database and media backup

`bun run backup /private/backups/nataa-YYYY-MM-DD`

The target must be a new directory. This invokes standard `pg_dump --format=custom --no-owner --no-acl`, copies independent media originals and creates a checksum manifest. It includes users/password hashes, versions, activity and sources; encrypt it with an independently controlled tool/key and store a second copy outside your VPS. Do not put it in GitHub or share it as a public download. Schedule with your own cron/systemd timer only after deployment approval. Restrict permissions and retain multiple generations.

For a recovery rehearsal, create a **new empty PostgreSQL database**, use a new private data directory, point `CMS_DATABASE_URL` to it, then run:

`CMS_RESTORE_CONFIRM=RESTORE_ISOLATED_DATABASE bun run restore /private/backups/nataa-YYYY-MM-DD`

The command refuses a target containing the CMS table, verifies checksums, restores standard SQL objects and file bytes, and revokes saved sessions. It never deletes production objects or runs `pg_restore --clean`. Reconnect the service only after comparing record counts/checksums and checking sign-in, drafts and media. Moving to another host uses the same procedure and environment changes.

## Tests

`bun run test` runs pure content/security/spreadsheet tests. To exercise real PostgreSQL, set `CMS_TEST_DATABASE_URL` to a dedicated seeded testing database and run the same command. Database tests create temporary named test accounts, preserve/reinstate their starting content and remove those accounts afterward; do not point tests at production.

Phase 2 checks are documented in `cms/PHASE2-REPORT.md`. The source itself and `cms/bun.lock` can be kept in your GitHub repository; `cms/node_modules` is excluded by the existing ignore rules. GitHub sync is managed in Project settings → Git; the agent cannot independently inspect that connection’s repository name or sync status.

## Phase 3 Stages 2–5 (live publishing, manual tools, AI, portability)

See `PHASE3-STAGES2-5-REPORT.md` for what was verified and what is still missing.

- **Live publishing:** `sql/004-phase3.sql` adds `documents.live`. Publishing a live collection calls `lib/release.mjs`, which writes `published/current.json` and `published/live-<version>.json` through `lib/storage.mjs`. The website (`src/lib/live-content.server.ts`, `vite-live-content.ts`) loads that version before its code runs when `CMS_LIVE_CONTENT=on`. `node cli.mjs release` rebuilds the website copy by hand.
- **Public read-only API:** `/api/public/content/index`, `/api/public/content/<collection>`, `/api/public/media/<id>.<ext>` (only media marked "Allow on website").
- **AI:** `lib/ai.mjs` (drivers for OpenAI, Anthropic, Gemini), `lib/proposals.mjs` (before/after, approval saves a draft only). Keys: `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GEMINI_API_KEY`.
- **Export:** `node cli.mjs export-published <dir>` (published content as files, source bytes preserved where unchanged) and `node cli.mjs media-export <dir>` (every stored original with checksums).
