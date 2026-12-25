import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";

import { isSitemapRouteIncluded, sitemapPathForLocation, sitemapStaticPaths, sitemapXML, type SitemapEntry } from "@/lib/sitemap";
import { sitemapItems } from "@/lib/sitemap-content";
import { SITE_ORIGIN } from "@/lib/site-origin";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map(path => ({ path }));
        for (const item of sitemapItems()) {
          if (!isSitemapRouteIncluded(router.routesById[item.routeId])) continue;
          // Each branch uses its actual route and named parameter so the router checks them.
          const location = (() => {
            switch (item.routeId) {
              case "/sites/$siteId": return router.buildLocation({ to: "/sites/$siteId", params: { siteId: item.params["siteId"]! }, search: () => ({}), hash: "" });
              case "/themes/$theme": return router.buildLocation({ to: "/themes/$theme", params: { theme: item.params["theme"]! }, search: () => ({}), hash: "" });
              case "/regions/$region": return router.buildLocation({ to: "/regions/$region", params: { region: item.params["region"]! }, search: () => ({}), hash: "" });
              case "/classification/$tier": return router.buildLocation({ to: "/classification/$tier", params: { tier: item.params["tier"]! }, search: () => ({}), hash: "" });
              case "/culture-heritage/$collection": return router.buildLocation({ to: "/culture-heritage/$collection", params: { collection: item.params["collection"]! }, search: () => ({}), hash: "" });
              case "/heritage/$entryId": return router.buildLocation({ to: "/heritage/$entryId", params: { entryId: item.params["entryId"]! }, search: () => ({}), hash: "" });
              case "/experience/traditional/$collection": return router.buildLocation({ to: "/experience/traditional/$collection", params: { collection: item.params["collection"]! }, search: () => ({}), hash: "" });
              case "/experience/regenerative/$category": return router.buildLocation({ to: "/experience/regenerative/$category", params: { category: item.params["category"]! }, search: () => ({}), hash: "" });
              case "/experience/$id": return router.buildLocation({ to: "/experience/$id", params: { id: item.params["id"]! }, search: () => ({}), hash: "" });
              case "/things-to-do/$collection": return router.buildLocation({ to: "/things-to-do/$collection", params: { collection: item.params["collection"]! }, search: () => ({}), hash: "" });
              case "/stories/$section": return router.buildLocation({ to: "/stories/$section", params: { section: item.params["section"]! }, search: () => ({}), hash: "" });
              case "/beyond/$collection": return router.buildLocation({ to: "/beyond/$collection", params: { collection: item.params["collection"]! }, search: () => ({}), hash: "" });
              case "/discover/$slug": return router.buildLocation({ to: "/discover/$slug", params: { slug: item.params["slug"]! }, search: () => ({}), hash: "" });
              case "/travel-news/$slug": return router.buildLocation({ to: "/travel-news/$slug", params: { slug: item.params["slug"]! }, search: () => ({}), hash: "" });
              default: return undefined;
            }
          })();
          if (!location) continue;
          const path = sitemapPathForLocation(router, location, item.routeId);
          if (path) entries.push({ path });
        }
        if (entries.length === 0) return new Response("No pages are included in this sitemap.", { status: 404, headers: { "Cache-Control": "no-store" } });
        return new Response(sitemapXML(SITE_ORIGIN, entries), { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
