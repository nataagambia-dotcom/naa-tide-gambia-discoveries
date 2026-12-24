import { createFileRoute } from "@tanstack/react-router";
import { ActivityBrowser } from "@/components/things-to-do/ActivityBrowser";
import { validateActivitySearch } from "@/lib/activity-discovery";
import { sustainableTravelPage } from "@/lib/sustainable-travel";

const sharePhoto = sustainableTravelPage.groups[0]?.cover?.url;

export const Route = createFileRoute("/things-to-do/sustainable-travel")({ staticData: { sitemap: true },
  validateSearch: validateActivitySearch,
  head: () => ({ meta: [
    { title: "Sustainable Travel — Things to Do | NaTAA Gambia" },
    { name: "description", content: sustainableTravelPage.lead },
    { property: "og:title", content: "Sustainable Travel — NaTAA Gambia" },
    { property: "og:description", content: "Ecotourism, community-based tourism, regenerative tourism, agritourism and responsible travel in The Gambia." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    ...(sharePhoto?.startsWith("https://") ? [{ property: "og:image", content: sharePhoto }, { name: "twitter:image", content: sharePhoto }] : []),
  ] }),
  component: SustainableTravelRoute,
});

function SustainableTravelRoute() {
  const { group, topic, q, page } = Route.useSearch();
  const selectedId = sustainableTravelPage.groups.some(item => item.id === group) ? group : undefined;
  return <ActivityBrowser definition={sustainableTravelPage} selectedId={selectedId} topic={topic} q={q ?? ""} page={page ?? 1} />;
}
