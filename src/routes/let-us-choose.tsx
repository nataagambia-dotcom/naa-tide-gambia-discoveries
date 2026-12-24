import { createFileRoute } from "@tanstack/react-router";
import { SmartPlanner } from "@/components/planner/SmartPlanner";
export const Route = createFileRoute("/let-us-choose")({ staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): { visitor?: "cruise" } => (search["visitor"] === "cruise" ? { visitor: "cruise" } : {}),
  head: () => ({
    meta: [
      { title: "Let Us Choose For You — Smart Travel Planner | NaTAA Gambia" },
      {
        name: "description",
        content:
          "Your time. Your interests. Your Gambia. Create a personal, adjustable itinerary through the Smiling Coast with NaTAA.",
      },
      { property: "og:title", content: "Let Us Choose For You | NaTAA Gambia" },
      {
        property: "og:description",
        content:
          "Seven short stages to your own Gambia journey, with timed stops and discoveries from the NaTAA catalogue.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LetUsChoose,
});

function LetUsChoose() {
  const { visitor } = Route.useSearch();
  return <SmartPlanner cruise={visitor === "cruise"} />;
}
