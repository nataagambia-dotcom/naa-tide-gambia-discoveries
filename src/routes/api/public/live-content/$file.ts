import { createFileRoute } from "@tanstack/react-router";

// The published content version a page was rendered with, as a script the page loads before its own code.
// Public by design: it holds only content the owner published to the website. Versions never change, so they cache forever.
export const Route = createFileRoute("/api/public/live-content/$file")({ staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async ({ params }) => {
        const version = /^([a-f0-9]{16})\.js$/.exec(params.file)?.[1];
        if (!version) return new Response("Not found", { status: 404 });
        try {
          const { getBlob, storageMode } = await import("../../../../../cms/lib/storage.mjs");
          const blob = JSON.parse((await getBlob(`published/live-${version}.json`, storageMode(), { timeoutMs: 8000 })).toString("utf8")) as { collections: unknown };
          const json = JSON.stringify(blob.collections).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
          return new Response(`globalThis.__NATAA_LIVE__=${json};globalThis.__NATAA_LIVE_SRC__="/api/public/live-content/${version}.js";`, {
            headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "public, max-age=31536000, immutable", "x-content-type-options": "nosniff" },
          });
        } catch {
          return new Response("Not found", { status: 404, headers: { "cache-control": "no-store" } });
        }
      },
    },
  },
});
