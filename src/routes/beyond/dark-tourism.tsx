import { createFileRoute } from "@tanstack/react-router";
import { DarkTourismPage } from "@/components/beyond/DarkTourismPage";

export const Route = createFileRoute("/beyond/dark-tourism")({ staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Dark Tourism — Memory, National Resilience & Sites of Conscience | NaTAA Gambia" },
    { name: "description", content: "Explore The Gambia's difficult heritage, historic places, national memory and resilience through three carefully interpreted journeys." },
    { property: "og:title", content: "Dark Tourism — Memory, National Resilience & Sites of Conscience | NaTAA Gambia" },
    { property: "og:description", content: "Explore The Gambia's difficult heritage, historic places, national memory and resilience through three carefully interpreted journeys." },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: DarkTourismPage,
});