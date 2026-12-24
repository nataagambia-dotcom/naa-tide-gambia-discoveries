import { createFileRoute } from "@tanstack/react-router";
import { ActivityBrowser } from "@/components/things-to-do/ActivityBrowser";
import { validateActivitySearch } from "@/lib/activity-discovery";
import { relaxationPage } from "@/lib/relaxation";

const sharePhoto = relaxationPage.groups[0]?.cover?.url;

export const Route = createFileRoute("/things-to-do/relaxation")({ staticData: { sitemap: true },
  validateSearch: validateActivitySearch,
  head: () => ({ meta: [
    { title: "Relaxation — Things to Do | NaTAA Gambia" },
    { name: "description", content: relaxationPage.lead },
    { property: "og:title", content: "Relaxation — NaTAA Gambia" },
    { property: "og:description", content: "Discover wellness, romantic escapes and peaceful nature retreats across The Gambia." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    ...(sharePhoto?.startsWith("https://") ? [{ property: "og:image", content: sharePhoto }, { name: "twitter:image", content: sharePhoto }] : []),
  ] }),
  component: RelaxationRoute,
});

function RelaxationRoute() {
  const { group, topic, q, page } = Route.useSearch();
  const selectedId = relaxationPage.groups.some(item => item.id === group) ? group : undefined;
  return <ActivityBrowser definition={relaxationPage} selectedId={selectedId} topic={topic} q={q ?? ""} page={page ?? 1} />;
}
