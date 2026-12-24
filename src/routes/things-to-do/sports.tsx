import { createFileRoute } from "@tanstack/react-router";
import { ActivityBrowser } from "@/components/things-to-do/ActivityBrowser";
import { validateActivitySearch } from "@/lib/activity-discovery";
import { sportsPage } from "@/lib/sports";

const sharePhoto = sportsPage.groups[0]?.cover?.url;

export const Route = createFileRoute("/things-to-do/sports")({ staticData: { sitemap: true },
  validateSearch: validateActivitySearch,
  head: () => ({ meta: [
    { title: "Sports & Active Recreation — Things to Do | NaTAA Gambia" },
    { name: "description", content: sportsPage.lead },
    { property: "og:title", content: "Sports & Active Recreation — NaTAA Gambia" },
    { property: "og:description", content: "Discover golf, cycling, water sports, traditional wrestling, horse riding and active recreation in The Gambia." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    ...(sharePhoto?.startsWith("https://") ? [{ property: "og:image", content: sharePhoto }, { name: "twitter:image", content: sharePhoto }] : []),
  ] }),
  component: SportsRoute,
});

function SportsRoute() {
  const { group, topic, q, page } = Route.useSearch();
  const selectedId = sportsPage.groups.some(item => item.id === group) ? group : undefined;
  return <ActivityBrowser definition={sportsPage} selectedId={selectedId} topic={topic} q={q ?? ""} page={page ?? 1} />;
}
