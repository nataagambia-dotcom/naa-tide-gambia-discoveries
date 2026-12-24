import { createFileRoute } from "@tanstack/react-router";
import { ActivityBrowser } from "@/components/things-to-do/ActivityBrowser";
import { validateActivitySearch } from "@/lib/activity-discovery";
import { dinePage } from "@/lib/dine";

const sharePhoto = dinePage.groups[0]?.cover?.url;

export const Route = createFileRoute("/things-to-do/dine")({ staticData: { sitemap: true },
  validateSearch: validateActivitySearch,
  head: () => ({ meta: [
    { title: "Dine — Things to Do | NaTAA Gambia" },
    { name: "description", content: dinePage.lead },
    { property: "og:title", content: "Dine — NaTAA Gambia" },
    { property: "og:description", content: "Discover Gambian food, restaurants, markets, shopping and evening experiences." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    ...(sharePhoto?.startsWith("https://") ? [{ property: "og:image", content: sharePhoto }, { name: "twitter:image", content: sharePhoto }] : []),
  ] }),
  component: DineRoute,
});

function DineRoute() {
  const { group, topic, q, page } = Route.useSearch();
  const selectedId = dinePage.groups.some(item => item.id === group) ? group : undefined;
  return <ActivityBrowser definition={dinePage} selectedId={selectedId} topic={topic} q={q ?? ""} page={page ?? 1} />;
}
