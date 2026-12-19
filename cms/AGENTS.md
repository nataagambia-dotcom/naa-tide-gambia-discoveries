# Independent CMS
- This module is a separate Node.js service against standard PostgreSQL, not public Worker code; filesystem media and PostgreSQL tools stay portable.
- Phase 2 edits verified database copies only; never alter public loaders without separate approval or reseed over existing drafts. Missing/unpublished database content has no source fallback.
- Every privileged API authenticates, checks server-side permissions and validates CSRF/origin on writes. Never add public default credentials or expose private content to visitors.
- Preserve source bytes, permanent identities, coordinates, credits and nested relationships. Restore standard backups only into empty isolated databases; uploaded originals are private, unmodified files.
