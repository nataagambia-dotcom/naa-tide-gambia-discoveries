import { readFileSync } from "node:fs";
import type { Plugin } from "vite";

// Live publishing (Phase 3, Stage 2). Every content file under src/data and src/cms-content is still bundled exactly
// as before; this only lets a published copy from the owner's CMS take its place when one was loaded BEFORE the
// app's code runs (see src/lib/live-content.server.ts). With nothing loaded, the website behaves exactly as built.
const prefix = "\0nataa-live:";
const content = /\/src\/(?:data|cms-content)\/([a-z0-9-]+)\.json$/;

export function liveContent(): Plugin {
  return {
    name: "nataa-live-content",
    enforce: "pre",
    async resolveId(source, importer, options) {
      if (source.includes("?") || !source.endsWith(".json")) return null;
      const resolved = await this.resolve(source, importer, { ...options, skipSelf: true });
      // The virtual id must not end in ".json", or bundlers would parse this JavaScript module as JSON.
      return resolved && content.test(resolved.id) ? `${prefix}${resolved.id}.live.js` : null;
    },
    load(id) {
      if (!id.startsWith(prefix)) return null;
      const file = id.slice(prefix.length, -".live.js".length);
      const name = JSON.stringify(content.exec(file)?.[1] ?? "");
      this.addWatchFile(file);
      // Inlined rather than re-imported: the content file stays the single source and no second loader is involved.
      const bundled = JSON.stringify(JSON.parse(readFileSync(file, "utf8")));
      return `const bundled = ${bundled};
const live = globalThis.__NATAA_LIVE__;
export default live && Object.prototype.hasOwnProperty.call(live, ${name}) ? live[${name}] : bundled;
`;
    },
  };
}
