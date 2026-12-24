import { createFileRoute } from "@tanstack/react-router";
import { newsFeed } from "@/lib/feeds";

export const Route = createFileRoute("/rss")({
  staticData: { sitemap: false },
  server: { handlers: { GET: async () => new Response(newsFeed(), { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } }) } },
});
