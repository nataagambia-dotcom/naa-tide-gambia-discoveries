import { createFileRoute } from "@tanstack/react-router";
import { ActivityBrowser } from "@/components/things-to-do/ActivityBrowser";
import { validateActivitySearch } from "@/lib/activity-discovery";
import { familyPage } from "@/lib/family";

const sharePhoto = familyPage.groups[0]?.cover?.url;

export const Route = createFileRoute("/things-to-do/family")({ staticData: { sitemap: true },
  validateSearch: validateActivitySearch,
  head: () => ({ meta: [
    { title: "Family Activities — Things to Do | NaTAA Gambia" },
    { name: "description", content: familyPage.lead },
    { property: "og:title", content: "Family Activities — NaTAA Gambia" },
    { property: "og:description", content: "Family days out, kids’ activities, wildlife, beaches and culture for the whole family in The Gambia." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    ...(sharePhoto?.startsWith("https://") ? [{ property: "og:image", content: sharePhoto }, { name: "twitter:image", content: sharePhoto }] : []),
  ] }),
  component: FamilyRoute,
});

function FamilyRoute() {
  const { group, topic, q, page } = Route.useSearch();
  const selectedId = familyPage.groups.some(item => item.id === group) ? group : undefined;
  return <ActivityBrowser definition={familyPage} selectedId={selectedId} topic={topic} q={q ?? ""} page={page ?? 1} />;
}
