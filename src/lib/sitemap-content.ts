import { tourismSites } from "@/lib/tourism";
import { allThemes } from "@/lib/themes";
import { regions } from "@/lib/regions";
import { collections, heritageRecords } from "@/lib/culture";
import { expCollections, expSlug, regenerative, traditional } from "@/lib/experience";
import { storySections } from "@/lib/stories";
import { travelNews } from "@/lib/travel-news";
import { discoverTowns } from "@/lib/discover";
import { discoverRegions } from "@/lib/discover-regions";
import type { FileRoutesById } from "@/routeTree.gen";
import { tiers } from "@/lib/classification";
import { ttdCollections } from "@/lib/things-to-do";
import { beyondCollections } from "@/lib/beyond";

export type SitemapItem = { routeId: keyof FileRoutesById; params: Record<string, string> };

/** Item pages listed in the sitemap, from the same public content the pages read. Retired places are left out:
 *  their old addresses only forward to the place that replaced them. Publication dates are not content-update timestamps, so no lastmod is invented. */
export function sitemapItems(): SitemapItem[] {
  const many = (routeId: keyof FileRoutesById, name: string, values: string[]): SitemapItem[] => values.map(value => ({ routeId, params: { [name]: value } }));
  return [
    ...many("/sites/$siteId", "siteId", tourismSites.map(site => site.key)),
    ...many("/themes/$theme", "theme", allThemes.map(theme => theme.slug)),
    ...many("/regions/$region", "region", regions.map(region => region.slug)),
    ...many("/classification/$tier", "tier", tiers.map(tier => tier.slug)),
    ...many("/culture-heritage/$collection", "collection", collections.map(collection => collection.slug)),
    ...many("/heritage/$entryId", "entryId", heritageRecords.map(record => record.entryId)),
    ...many("/experience/traditional/$collection", "collection", expCollections.map(collection => collection.code.toLowerCase())),
    ...many("/experience/regenerative/$category", "category", regenerative.map(category => category.slug)),
    ...many("/experience/$id", "id", traditional.map(experience => expSlug(experience.id))),
    ...many("/things-to-do/$collection", "collection", ttdCollections.map(collection => collection.slug)),
    ...many("/stories/$section", "section", storySections.map(section => section.slug)),
    ...many("/beyond/$collection", "collection", beyondCollections.map(collection => collection.slug)),
    ...many("/discover/$slug", "slug", [...new Set([...discoverTowns.map(town => town.slug), ...discoverRegions.map(region => region.slug)])]),
    ...many("/travel-news/$slug", "slug", travelNews.map(article => article.slug)),
  ];
}
