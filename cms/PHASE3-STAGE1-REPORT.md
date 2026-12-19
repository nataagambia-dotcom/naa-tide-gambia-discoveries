# NaTAA independent CMS — Phase 3, Stage 1 report

Date: 19 December 2026. Scope: Stage 1 only (persistent database, owner account, backups, published-site test). Stages 2–5 were not started. No public page, design, URL, data file or loader was changed. No paid service was activated.

## Results

| Task | Result |
| --- | --- |
| Database connection | **Works.** Verified-TLS connection to the owner's PostgreSQL 17 (Supabase project, used as plain PostgreSQL through its session pooler). |
| CMS structure installed | **Done.** Private schema `nataa_cms`, migrations 1 to 3. Visitors' keys have no access (checked: no schema privilege; public data API refuses the schema). |
| 31 collections | **Done, verified.** 31/31 byte-exact sources, 31/31 checksums, 31/31 original, draft and published copies equal to the source files. |
| Permanent registry | **Done, verified.** 238 records, 238 distinct numbers, 238 registry IDs; Diamond 20, Platinum 79, Gold 139; 198 with coordinates (same as the source). |
| Media | **Done, verified.** 844 media records (305 stored originals + 539 credited references). All 305 originals re-read from private storage and matched by size and SHA-256. |
| Dashboard on the owner's database | **Works in the Lovable preview** (desktop and phone): sign-in, 31 collections, editing API, CSV/Excel export, original download, snapshots, sign-out. |
| Dashboard on the published address | **Not possible on the current host — see below.** Owner decision needed. |
| Owner account | **Not created.** The saved owner password is still shorter than the 12 characters the system requires. Email and name are fine. |
| Backups | **Done, restore tested twice.** See below. |
| Tests | 82 CMS tests and 432 existing website tests pass. |

## The published-address test (first Stage 1 task)

The published website runs on a serverless host. Tested on the same kind of server locally: it opens encrypted connections only to databases whose certificate comes from a publicly trusted authority. Supabase's database endpoints use Supabase's own private authority, so the encrypted connection is refused. Encrypted connections to public websites worked in the same test, which isolates the cause.

The only way to connect from that host today would be **without encryption**, which would send content, account data and session tokens across the internet in clear text. That was not done and the code refuses to do it. On the published address the dashboard therefore shows a plain "not available here yet" message instead of failing obscurely.

This is the fallback named in the approved plan: **a small server the owner controls**. Options, none activated:

1. **Own small server (VPS)** running the CMS service that already exists in `cms/` (`node start.mjs`). This is the architecture already approved for independence; it can keep using the current database at first. Paid by the owner to the hosting company; needs approval.
2. **Keep using the dashboard through the Lovable preview** for now. Works today at no extra cost, but depends on Lovable and is not the final arrangement.
3. **A Supabase-only web connection** from the published site. Not recommended: it means rewriting the data layer around one provider, against the portability requirement.

## Backups

- **Database snapshots (new):** a complete checksummed copy of every CMS table in private storage. Taken automatically once a day when an owner or admin opens the dashboard, and on demand with "Back up now"; the newest 14 are kept. Baseline: `backups/20261219T173031Z`.
- **Standard PostgreSQL dump:** `node cli.mjs backup <new directory>` (pg_dump, custom format, CMS schema only). A baseline dump was delivered to the owner's Files.
- **Restore rehearsals (both passed):** the snapshot and the dump were each restored into a separate, empty local PostgreSQL 18 database and compared with the live database: documents, registry, media and accounts fingerprints identical; 31/31 collections in the restored copy equal the source files. A second restore into the same database was refused, as designed.
- **Honest limit:** the automatic snapshot runs when the dashboard is opened, not on a clock. Content only changes through the dashboard, so a day with changes always starts with a snapshot, but changes made after it wait until the next day's opening or a manual "Back up now". A clock-based job (cron + pg_dump) belongs on the owner's server.
- Media originals are not duplicated by snapshots; they remain in private storage with recorded checksums, and in the Phase 1 media archive.

## What changed in the code

- `cms/lib/db.mjs`: tolerant connection-string parsing (passwords with reserved characters), verified TLS by default for remote hosts, per-request connections for hosts that need them.
- `cms/lib/storage.mjs`, `cms/sql/002-storage.sql`: media and snapshots can live on a private disk (own server) or a private bucket; each media record states which.
- `cms/lib/snapshot.mjs`, CLI `snapshot`, `snapshot-verify`, `snapshot-restore`; dashboard "Database snapshots" panel.
- `cms/start.mjs`: the stand-alone service entry for the owner's server. `cms/server.mjs` is now the pure request handler.
- `src/routes/api/cms/$.ts`: runs the handler inside the website server when no separate service is configured; refuses on serverless hosts unless explicitly enabled for a publicly trusted database certificate.
- Website packages: `pg` and `exceljs` added so the website build includes the handler.

## Independent review

A separate review found three issues, all fixed and re-tested: a database on another host can no longer be reached without verified encryption under any setting; the pg_dump/pg_restore commands now verify the server certificate; each snapshot records which private store holds it. The storage bucket was confirmed private.

## Not tested / not verified

- The dashboard on the real published address (blocked as explained; the published site was not republished in this stage).
- Sign-in with the owner's real account (not created yet).
- Uploading a new media file to private storage through the dashboard (reads and checksum verification were tested; the write path is covered by automated tests on disk storage only).
- GitHub sync status (cannot be seen from here).
- Supabase free-plan limits: the database is 17 MB and storage about 108 MB today.

## Waiting on the owner

1. An owner password of at least 12 characters (secure form).
2. A choice among the three options above for where the dashboard runs.
3. Approval before any Stage 2 work.
