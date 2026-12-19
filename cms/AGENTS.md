# Independent CMS
- `server.mjs` is a pure request handler against standard PostgreSQL: `start.mjs` serves it on the owner's server, and the website route embeds it on Node hosts. Never connect to the database without verified TLS off loopback; the serverless published host cannot verify a private-CA database, so it refuses rather than downgrade. Why: Stage 1 test.
- Bytes go through `lib/storage.mjs` (private disk or private bucket, recorded per media row); CLI-only code that reads the repository stays out of the handler's imports. Why: one handler for every host.
- Phase 2 edits verified database copies only; never alter public loaders without separate approval or reseed over existing drafts. Missing/unpublished database content has no source fallback.
- Every privileged API authenticates, checks server-side permissions and validates CSRF/origin on writes. Never add public default credentials or expose private content to visitors.
- Preserve source bytes, permanent identities, coordinates, credits and nested relationships. Restore standard backups only into empty isolated databases; uploaded originals are private, unmodified files.
