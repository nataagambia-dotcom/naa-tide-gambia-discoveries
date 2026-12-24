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
          const location = router.buildLocation({ to: item.routeId, params: item.params, search: () => ({}), hash: "" } as never);
          const path = sitemapPathForLocation(router, location, item.routeId);
          if (path) entries.push(item.lastmod ? { path, lastmod: item.lastmod } : { path });
        }
        if (entries.length === 0) return new Response("No pages are included in this sitemap.", { status: 404, headers: { "Cache-Control": "no-store" } });
        return new Response(sitemapXML(SITE_ORIGIN, entries), { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
