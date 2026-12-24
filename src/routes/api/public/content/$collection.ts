import { createFileRoute } from "@tanstack/react-router";

// Read-only public content API: exactly what the website is showing for one collection (published CMS content
// where a collection is live, otherwise the built-in file). No drafts, no accounts, no private data.
const files = import.meta.glob<{ default: unknown }>("/src/data/*.json");
const names = Object.keys(files).map((path) => path.slice(path.lastIndexOf("/") + 1, -5)).sort();
const headers = { "cache-control": "public, max-age=60", "access-control-allow-origin": "*", "x-content-type-options": "nosniff" };

export const Route = createFileRoute("/api/public/content/$collection")({ staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async ({ params }) => {
        if (params.collection === "index") return Response.json({ collections: names }, { headers });
        const load = files[`/src/data/${params.collection}.json`];
        if (!load) return Response.json({ message: "Unknown collection." }, { status: 404, headers });
        return Response.json({ collection: params.collection, content: (await load()).default }, { headers });
      },
    },
  },
});
