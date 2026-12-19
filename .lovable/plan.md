# Phase 3 plan — Production integration and CMS completion

Nothing in this plan has been started. Every stage waits for your approval, and each stage ends with a report and a stop.

## What I checked today

- Your Supabase project is connected and empty: no tables, no accounts, no storage buckets, PostgreSQL 17.
- The Phase 2 dashboard exists at /admin, but its service only runs in my temporary test environment. On the published website it answers "not connected".
- Public pages still read the 31 content files directly (38 code files import them; the largest file is 0.8 MB).
- I hold a Supabase service key, but not the database connection string (password). Stage 1 needs it from you, added privately.
- I cannot see GitHub from here; I rely on your confirmation that the repository is in sync.

## 1. Database: Supabase used as plain PostgreSQL

- Supabase is PostgreSQL underneath. The CMS will use it only as a database, in its own `nataa_cms` area, through a normal PostgreSQL connection. No Supabase sign-in, no Supabase-only features in the CMS logic.
- Moving later to a VPS stays the same procedure: standard export, standard restore, change one private connection setting.
- Transfer: the test database holds no real work, so nothing is copied from it. I run the same numbered structure scripts on Supabase, load the 31 collections from the source files, then verify every collection byte-for-byte and all 238 registry records, exactly as in Phase 2.
- Structure changes: numbered SQL scripts kept in the repository, each recorded once it has run.
- Protection: the CMS area is kept out of Supabase's public data access, with access rules switched on and no public permissions. Only the website's server can reach it.

## 2. How the parts talk to each other

```text
Visitor ──> Public website ──> Published content only (read)
Admin   ──> /admin dashboard ──> CMS API (signed in, permission-checked)
                                   │
                    PostgreSQL (drafts, published, versions, accounts, activity)
                    File storage (original media, private)
```

- Today the CMS is a separate program that needs its own computer. Your current hosting cannot run it. In Stage 1 the same CMS logic is fitted into the website's own server so it works where the site is hosted now, and still runs standalone on a VPS later.
- Two APIs, both documented in the repository: a private admin API (sign-in, edit, publish, import/export, media, backup) and a public read-only API that returns published content only.
- Search, filters, maps and coordinates keep working because the same page logic receives the same content in the same shape. Only where it comes from changes.

## 3. Live publishing

- Each collection gets an owner switch: "read from files" (today) or "read from database". A collection is switched only after an automatic comparison shows its pages are identical to today. Switching back is one click. The files stay as the restore point.
- Once switched, pressing Publish makes the change appear on the public site within about a minute, with no rebuild and no Lovable credits.
- Individual records: every place, experience, story, news item and event gets its own draft, preview, publish, unpublish and archive state, plus its own history and rollback.
- Preview: signed-in administrators can view the real public page with draft content before publishing.
- Unpublished content is simply absent from the public site; it never falls back silently to the old file.

## 4. Completing the CMS

| Area | How |
|---|---|
| Sites, experiences, stories, news, regions, themes, classifications | Proper forms per record type, with relationship checks (a theme or region cannot be removed while places use it) |
| Permanent IDs and registry | Stay locked; owner-only allocation; reserved slots protected; register exportable |
| Pages, navigation, homepage, footer | Text, links, pictures, order and visibility become editable fields with today's values as the starting point. Layout and design stay in code |
| Media | Library with upload, credit and licence fields, "used on" list, originals kept unmodified |
| SEO | Title, description and share picture per page and per record |
| Roles | Owner, admin, editor, publisher, viewer; account management screen; activity log |
| Enquiries | Contact form saves to an inbox in the dashboard (replaces the pending Formspree step if you prefer) |
| Visitor accounts | Optional sign-in to keep trip planner and passport across devices; browser saving continues without an account |

Not in Phase 3: AI-assisted administration, the AI code pipeline, and moving to a VPS. The public assistant stays as it is.

## 5. Sign-in and security

- Your owner account: you set your own email and password on a one-time setup screen that needs a setup code you add privately. The password never passes through chat. The screen closes for good once the owner exists.
- Administrators and visitors are kept in separate account tables with separate sessions; a visitor account can never reach /admin.
- All secrets live in private server settings, never in the repository or the browser.
- Every admin action is checked on the server. Deleting is replaced by archiving; restores go to draft first; permanent IDs cannot be edited.

## 6. Portability

Repository holds: all source, structure scripts, settings template, API documentation, deployment and restore guides. Database and file storage are reached through standard interfaces (PostgreSQL, S3-style storage), so either can be replaced by a VPS disk and local PostgreSQL. The one remaining Lovable dependency is the public assistant's AI connection, already documented.

## 7. Backup and recovery

- Source code: GitHub.
- Database: scheduled standard export, encrypted, stored outside Supabase. Proposed runner: a scheduled job in your own GitHub account; I will confirm its free allowance before setting it up.
- Media: originals copied to the same off-site location with checksums; your Phase 1 archive remains the baseline.
- Restore rehearsal into an empty database every stage, with counts and checksums compared.

## 8. Costs and dependencies

Supabase's published figures: Free plan gives 500 MB database and 1 GB file storage, pauses a project after one week of inactivity and has no automatic backups; Pro starts at $25/month with daily backups kept 7 days and no pausing ([pricing](https://supabase.com/pricing)).

- Your content is about 3 MB and the originals about 95 MB, so the Free plan is large enough to build and test.
- Risk on Free: pausing would take the live content offline. Before the first collection goes live you choose between Pro, or moving to your VPS. I will not activate either.
- Visitor accounts need an email-sending service for verification and password reset. Choice and cost to be confirmed with you at Stage 6; not activated without approval.
- No AI charges are added in Phase 3.
- Credits: I cannot give reliable numbers. Relative size is shown per stage below; Stage 3 is the largest.

## 9. Stages

| Stage | Deliverable | Needs from you | Main risk | Accepted when | Size |
|---|---|---|---|---|---|
| 1. Persistent foundation | CMS running on the real site against your Supabase; owner account; media originals stored | Database connection string and setup code as private secrets | Current hosting may refuse a direct database connection; fallback is Supabase's web interface behind the same code, which I would report first | You sign in at /admin on the published site; 31 collections, 238 records, 305 files verified | Medium |
| 2. Individual records | Per-record draft, publish, archive, history; proper forms | — | Nested records in some collections | Every record round-trips unchanged; tests pass | Medium |
| 3. Live publishing | Published-content API, preview, per-collection switch; collections converted in order, news and events first, registry last | Approval per batch | Largest change to how pages get content | Automatic comparison shows identical pages; 432 existing tests pass; one-click switch back works | Large |
| 4. Pages, navigation, SEO | Editable text, menus, homepage blocks, page metadata | — | 85 pages; done in batches | Edited text appears live; untouched pages identical | Large |
| 5. Media and backups | Full media library, scheduled off-site backups, restore guide | Backup location choice | Storage limits | Restore rehearsal passes from an off-site copy | Medium |
| 6. Enquiries and visitor accounts | Enquiry inbox; optional visitor sign-in | Email service choice | Email delivery | Enquiry reaches inbox; planner follows a visitor across devices | Medium |
| 7. Final verification | Security review, phone and desktop checks, full report | — | — | All checks documented; you approve | Small |

## 10. Testing and preservation

- Phase 2 work is kept and extended, not rebuilt.
- Before each collection is switched: page-by-page comparison against today's output, existing 432 tests, CMS tests, desktop and phone checks.
- Security checks each stage: signed-out access, wrong-role access, cross-site requests, public API never returning drafts.
- No design, layout, ID, classification, coordinate, image or navigation change at any point.

## Technical details

- CMS tables stay in schema `nataa_cms`; new tables: `records`, `record_versions`, `pages`, `settings`, `seo`, `enquiries`, `visitors`, `visitor_sessions`, `visitor_state`.
- Server connects with `pg` over the pooled connection; `cms/lib` gains a storage driver (local disk or S3-compatible) and Web-standard request handlers shared by the Node service and the website's server routes.
- `pg_dump`/`pg_restore` remain CLI-only (VPS or scheduled job); the hosted site cannot run them.
- Public reads use short HTTP caching keyed by a per-collection publish revision.
- Module-level computations over imported JSON are refactored to functions over supplied data, collection by collection, behind the switch.
