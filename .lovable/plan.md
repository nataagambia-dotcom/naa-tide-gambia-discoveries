# NaTAA Gambia: independent CMS, AI and migration assessment

Read-only assessment. Nothing was built, changed, connected or activated. Nothing in this plan starts until you approve it, and no paid service is activated without your separate approval.

## 1. What exists today (verified in the project)

- The site is a React 19 + TanStack Start (Vite, Tailwind 4) application with 85 route files. It renders on a server, so it needs a host that runs JavaScript server code.
- All content lives in 31 JSON files in the source code (for example 238 tourism sites, 134 culture and heritage records, 699 birds, 27 themes, experiences, stories, news, regions, registry retirements and reassignments).
- There is no database, no visitor accounts, no admin dashboard and no booking system. Trip planner, Explorer Passport/Challenge and language choice are stored only in each visitor's browser. The contact form is intentionally disabled.
- No dedicated data files exist yet for tour guides, operators, accommodation, restaurants or transport providers. These would be new CMS sections, not migrations.
- Two server endpoints exist: the public virtual assistant and the private, read-only owner registry (password + encrypted cookie).
- The source code is in Lovable's own git storage. No GitHub repository is connected.

## 2. Recommended CMS and database

**Recommendation: a CMS built into the existing website, on PostgreSQL that you own.**

Why not the existing CodeIgniter + MySQL CMS as the single system:
- From the schema you shared (regions, categories, places, place links, place images, posts, pages, post categories) it covers roughly 8 table types. The website has 31 collections, many deeply nested (experiences, top picks, themes, islands, birds, food guide, signature heritage, registry history).
- It is a separate PHP application. The public site would either have to be rebuilt in PHP (which breaks your "do not redesign" rule) or the CMS would need a new API plus many new tables for every other collection.
- I have only seen its table screenshots, not its code, so I cannot confirm its API, security or permission model.
- It remains useful for the CSV import already prepared, and can keep running in parallel. It is not a good fit as the authoritative source for this website.

Why PostgreSQL:
- Open standard, free, runs on any VPS or as a managed service; full export with standard tools.
- Stores structured tables and whole JSON documents, so each existing collection can be kept in its current shape. The public pages keep reading the same structure, so designs and features stay untouched.
- Built-in row-level permissions for visitor and admin data.

Two ways to run it (same schema, you can move between them):
- Managed: your own Supabase account (free tier to start; paid tier when traffic or backups require it).
- Self-hosted: PostgreSQL on your own VPS (free software; you maintain backups and updates).

How content is stored:
- Tourism sites, regions, themes, classifications, experiences, news, events, media, providers: proper tables, keyed by the existing permanent NaTAA IDs and site keys. IDs are never regenerated.
- Complex editorial collections: stored as versioned JSON documents validated against the current structure.
- Every record has status (draft, published, archived), version history, author and timestamp.
- The JSON files stay in the repository as the migration source and backup. After verification the database becomes authoritative, and unpublished or deleted items do not reappear from the files.

Admin portal (at /admin inside the same app, same hosting):
- Sign-in with roles (owner, editor, contributor, viewer) kept in a separate roles table.
- Create, edit, preview, publish, unpublish, archive for every section in your list.
- Media library with compulsory credit and licence fields.
- CSV/JSON import and export, activity log, version history with restore, one-click full backup download.
- Pages, navigation, homepage sections, banners, SEO fields, site settings, assistant knowledge.
- Bookings/enquiries inbox, visitor accounts, saved trip planners and passports (new features; browser-saved data can be offered for upload when a visitor signs in).

## 3. AI administration and development

Two clearly separate systems:

**A. AI content assistant (inside the dashboard)**
- You type an instruction; the AI can only call the same CMS actions an editor has (create draft, edit fields, link records, suggest SEO).
- It never publishes. Every change lands as a draft with a before/after comparison; you approve or reject.
- All actions are written to the activity log and can be rolled back from version history.

**B. AI source-code development (outside the live site)**
- Changing designs, layouts, new pages and new features means changing code. This must not run inside the live website.
- Safe route: your GitHub repository + an AI coding agent working on a separate branch, an automatic preview deployment, the existing automated tests, then your approval to merge. Rollback is a git revert or redeploying the previous version.
- The dashboard can include a "development request" panel that sends your instruction to that pipeline and shows the preview link and status.
- Honest limitation: this will not be identical to Lovable's live-preview editor. Building a full equivalent is a large product in itself. The branch-and-preview pipeline gives the same safety with standard tools.

**Provider independence and cost control**
- The project already includes the open "ai" SDK, which supports OpenAI, Google Gemini, Anthropic Claude and any OpenAI-compatible self-hosted model through adapters.
- Settings panel: provider and model per purpose (public assistant, admin content AI), keys stored server-side only, on/off switches, usage log per request, estimated cost, separate monthly limits for public and admin AI enforced by the app before each call.
- When AI is off, unavailable or over its limit, the site and manual CMS work normally and the assistant shows a polite notice.
- The public assistant currently sends the whole catalogue with each question. Moving it to search the database for relevant records first reduces cost per question substantially.

## 4. Current dependencies and replacements

| Today | Depends on Lovable? | Replacement |
| --- | --- | --- |
| Source code storage | Yes (Lovable git) | Your GitHub repository |
| Hosting and publishing | Yes | VPS (Node) or Cloudflare/Netlify/Vercel |
| Build configuration package | Yes (@lovable.dev/vite-tanstack-config) | Standard TanStack Start config |
| Public assistant | Yes (Lovable AI Gateway key) | Direct provider key via the "ai" SDK |
| 305 image/media pointers | Yes (Lovable asset CDN) | Your own storage bucket; pointers rewritten |
| 78 files in public folder | No | Travel with the code |
| Wikimedia photo links | No (external) | Optionally copied into your storage with credits |
| Visitor analytics | Yes | Self-hosted or free analytics of your choice |
| Error reporting hook | Yes (harmless outside Lovable) | Removed or replaced |
| Language switch | No (Google website translation) | Stays; CMS translations later |
| Maps | No (Leaflet/OpenStreetMap, optional Google embed key) | Stays |
| Domain | No (Hostinger nameservers, per earlier inspection) | Stays under your control |

Environment variables needed: database URL and keys, storage keys, AI provider key(s), registry password and session secret, email service key, optional maps key.

## 5. Hosting

- Conventional PHP shared hosting is not suitable for this site; it needs a Node or edge server runtime.
- Lowest-cost independent option: one small VPS running the site, PostgreSQL and media storage, with a reverse proxy and automatic certificates.
- Lowest-maintenance option: an edge/serverless host for the site plus a managed database and object storage.
- Changing host later means: deploy the same GitHub code, restore the database backup, point storage and environment variables, switch DNS.

## 6. Costs (approximate; to be confirmed on each provider's pricing page before any purchase)

| Item | Free route | Paid route as it grows |
| --- | --- | --- |
| Hosting | Free tier on an edge host | Small VPS, roughly USD 5–12/month |
| Database | Self-hosted PostgreSQL, or managed free tier | Managed plan, roughly USD 25/month |
| Media storage | Free tier covers the current ~86 MB | A few USD/month at several GB |
| AI | Off, or self-hosted model | Usage-based, capped by your monthly limits |
| Email/notifications | Free tier of a transactional email service | Paid above the free volume |
| Backups | Scheduled dump to your storage | Storage cost only |
| Domain | Already yours | Annual renewal |

Implementation cost: this is a large build delivered in phases. I cannot give a reliable credit figure in advance; each phase would be scoped and approved separately so spending stays under your control.

## 7. Phased plan (each phase needs your approval)

1. Backup and repository: full export of code, data and media; connect your GitHub; tag the current version as the restore point.
2. Staging: second deployment on your chosen host with its own database; the live site is untouched.
3. Database schema and migration scripts: load all 31 collections; automatic record-by-record comparison against the JSON files (counts, IDs, relationships).
4. Admin sign-in, roles, activity log, version history, backup/restore.
5. Editing screens section by section, starting with tourism sites and registry, then culture, experiences, news/events, media, pages and navigation, SEO and settings.
6. Switch public pages to read from the database, one collection at a time, each with a comparison check that the rendered page is unchanged.
7. Media moved to your storage with credits preserved.
8. New operational sections: providers, bookings/enquiries, visitor accounts and saved planners/passports.
9. AI: provider settings, spending limits, public assistant on your own key, admin content assistant.
10. Code-development pipeline: branch, preview, tests, approval, rollback.
11. Final testing, your sign-off, DNS switch. The Lovable-hosted site stays online until then and for a fallback period after.

## 8. Backup, testing and rollback

- Before anything: complete downloadable archive of code, JSON data and media, kept by you.
- Every phase is built and tested on staging first; existing automated tests plus page-by-page comparisons against the current site.
- Database: nightly automatic dumps plus manual backup button; restore rehearsed on staging before go-live.
- Rollback at any point: redeploy the tagged version, restore the last dump, or point DNS back to the current site.

## 9. Limitations to know

- A Lovable-style live AI code editor cannot be transferred; the branch-and-preview pipeline replaces it.
- Visitor accounts, bookings and provider directories do not exist yet and are new development.
- Trip planners and passports saved in visitors' browsers cannot be collected centrally; they can only be uploaded by each visitor after signing in.
- Multilingual content today is machine translation in the browser; human-reviewed translations are new work.
- Self-hosted AI models need a server with enough capacity and usually give weaker results than the commercial models.
- I could not inspect the CodeIgniter CMS code, so my view of it rests on the shared table structure only.

## Decision needed from you

Approve this direction (integrated CMS on your own PostgreSQL), or tell me which parts to change. On approval, work begins only with Phase 1 (backup and GitHub).
