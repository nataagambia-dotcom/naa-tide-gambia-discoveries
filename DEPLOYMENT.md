# NaTAA Gambia — independent deployment

The complete, rehearsed guide for running the website, dashboard (CMS), PostgreSQL and media on your own server is **`deploy/INSTALL.md`**. The files it uses (settings template, nginx site, service and timer files, backup script, photo-folder tool) are in `deploy/`.

- Build for a Node.js server: `NITRO_PRESET=node-server bun run build` → `.output/`, started with `node .output/server/index.mjs`.
- The default build (no preset) targets the serverless host used by Lovable publishing.
- Dashboard service details and command-line tools: `cms/README.md`.
