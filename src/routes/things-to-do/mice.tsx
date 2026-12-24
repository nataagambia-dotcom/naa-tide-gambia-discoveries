import { createFileRoute } from "@tanstack/react-router";
import { ActivityBrowser } from "@/components/things-to-do/ActivityBrowser";
import { validateActivitySearch } from "@/lib/activity-discovery";
import { micePage } from "@/lib/mice";

const sharePhoto = micePage.groups[0]?.cover?.url;

export const Route = createFileRoute("/things-to-do/mice")({ staticData: { sitemap: true },
  validateSearch: validateActivitySearch,
  head: () => ({ meta: [
    { title: "MICE — Things to Do | NaTAA Gambia" },
    { name: "description", content: micePage.lead },
    { property: "og:title", content: "MICE — NaTAA Gambia" },
    { property: "og:description", content: micePage.lead },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    ...(sharePhoto?.startsWith("https://") ? [{ property: "og:image", content: sharePhoto }, { name: "twitter:image", content: sharePhoto }] : []),
  ] }),
  component: MiceRoute,
});

function MiceRoute() {
  const { group, page } = Route.useSearch();
  const selectedId = micePage.groups.some(item => item.id === group) ? group : undefined;
  return <ActivityBrowser definition={micePage} selectedId={selectedId} page={page ?? 1} />;
}