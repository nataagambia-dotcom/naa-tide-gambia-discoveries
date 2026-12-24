import { createFileRoute } from "@tanstack/react-router";

// Media the owner marked "Show on website" in the CMS. Only those copies exist under public-media/; originals stay private.
const types: Record<string, string> = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif", pdf: "application/pdf", mp4: "video/mp4" };

export const Route = createFileRoute("/api/public/media/$file")({ staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async ({ params }) => {
        const match = /^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\.(png|jpe?g|webp|gif|pdf|mp4)$/.exec(params.file);
        const type = match ? types[match[2] ?? ""] : undefined;
        if (!match || !type) return new Response("Not found", { status: 404 });
        try {
          const { getBlob, storageMode } = await import("../../../../../cms/lib/storage.mjs");
          const bytes = await getBlob(`public-media/${match[1]}.${match[2]}`, storageMode(), { timeoutMs: 20000 });
          return new Response(new Uint8Array(bytes), { headers: { "content-type": type, "cache-control": "public, max-age=86400", "x-content-type-options": "nosniff" } });
        } catch {
          return new Response("Not found", { status: 404, headers: { "cache-control": "no-store" } });
        }
      },
    },
  },
});
