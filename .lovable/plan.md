# Phase 1 only: complete backup, ownership and GitHub preparation

Scope is limited to Phase 1. No CMS work, database, AI integration, hosting move or paid service is included. The live website is not edited, redesigned or republished. After Phase 1 is verified I stop and wait for your approval.

## Answer: what the 305 Lovable-hosted media files are

Verified now (read-only):

- 305 files, about 97 MB in total: 161 WebP, 121 JPEG, 21 PNG and 2 MP4 videos.
- They are a combination of four origins, as recorded in the credit notes beside each image in the code:
  - AI-generated illustrations (credited on the site as AI-generated or AI-assisted).
  - AI-enhanced versions of openly licensed Wikimedia Commons photographs (original author, licence and source link kept).
  - Files you supplied (logo, manuscript images such as the Gambia Beyond and Dark Tourism sets, partner and project photographs).
  - Copies of openly licensed photographs stored on the site.
- By area: menu 103, Gambia Beyond 58, Dark Tourism 26, planner 20, homepage 18 + 9, Wild Encounters 16, halal 15, and smaller sets (chefs, plant-based, West Africa, wonders, quick tools, responsible travel, birding, classification, logo).
- I have not yet counted the exact number in each origin group. That needs each file matched to its credit line; it is the first deliverable below.
- Can they leave Lovable at full quality: yes. I downloaded one file as a test and it was byte-for-byte the stored size (logo, 932,364 bytes). Every file can be downloaded the same way and displayed from any storage.
- One honest limit: the backup holds each file exactly as the site stores and shows it today. Where an image was converted or enhanced before it was stored, any earlier original is not on Lovable; those will be flagged so you can keep your own originals alongside.

Separate from these 305: 78 files (about 21 MB) already travel with the code, and roughly 1,200 photo links point directly to Wikimedia Commons, which does not depend on Lovable.

## What Phase 1 will produce

1. Source code backup
   - Full copy of the project code with its complete change history (258 saved versions), including all 31 data collections, configuration files, tests, the project rules and the deployment notes.
   - A copy of the project's working notes and rules that are kept outside the code, as plain text.
   - A marked restore point for the current version.

2. Media backup (actual files, not links)
   - All 305 Lovable-hosted files downloaded in their stored form, kept in the same folder structure and names the site uses.
   - Each file checked against its recorded size and given a checksum so later copies can be proven identical.
   - The 78 files that already live with the code included as well.

3. Media inventory (spreadsheet)
   - One row per file: path, original name, type, size, checksum, origin group (AI-generated, AI-enhanced from a named source, owner-supplied, openly licensed copy), credit text, licence, source link and the pages that use it.
   - Totals for each origin group, answering your breakdown question exactly.
   - Any file whose origin or licence cannot be confirmed from the project is listed as "unconfirmed" rather than guessed.

4. External image list
   - Every Wikimedia link the site uses, with its credit and licence, as a reference list. Copying those files is not part of Phase 1 unless you ask for it.

5. Registry integrity record
   - A list of every permanent NaTAA ID, site key and continuous number with counts per collection, so any later copy can be compared against it.

6. Dependency and "cannot export" report
   - What works outside Lovable as it is.
   - What depends on Lovable today and what replaces it later: publishing and hosting, the build setup package, the assistant's AI key, the media service, visitor statistics, the error-report hook.
   - What cannot be exported at all: past visitor statistics as a live service, this chat history as a working tool, and the values of private keys and passwords (you must keep your own record of the owner-registry password and secret).
   - Confirmation that nothing in the code requires Supabase-specific services; standard PostgreSQL remains the target.

7. Verification
   - File counts and total sizes compared with the live project.
   - A test restore of the code backup in a temporary folder, with the existing automated tests run there, without touching the live project.
   - The live site checked afterwards to confirm it is unchanged.

Everything is delivered as downloadable archives in your project Files, with a short written inventory. You should store copies in at least two places you control.

## GitHub repository (your step, your ownership)

- I cannot create or connect the repository; it is done from Project settings, Git, using your own GitHub account or organisation. It creates a new private repository owned by you and keeps it in step with the project.
- A free GitHub account is enough; no paid service is involved.
- Important: the repository will hold the code, data collections and the 78 bundled files, but only small pointer files for the 305 Lovable-hosted media. The actual media will be in the backup archive from step 2. Moving those files into your own storage belongs to a later phase.
- After you connect it, I will confirm the code in the project matches what the backup holds and list what the repository contains.

## What Phase 1 will not do

- No change to any page, design, content, ID, image or setting of the website.
- No database, Supabase, hosting, email or AI provider connected or activated.
- No media deleted from or moved off Lovable; pointers stay as they are.
- The only project file touched is the task list, to record Phase 1 progress.

## After Phase 1

I present the inventory, the breakdown totals, the verification results and the list of items that cannot be exported, then stop. Phase 2 starts only with your separate approval.
