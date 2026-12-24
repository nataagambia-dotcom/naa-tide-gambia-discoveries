import { createFileRoute } from "@tanstack/react-router";
import { SuppliedStoryPage } from "@/components/stories/SuppliedStoryPage";
import { content, script } from "@/components/stories/pages/archive-gallery";
import "@/components/stories/pages/archive-gallery.css";

const title = "Gambia History & Archive Gallery | NaTAA Gambia";
const description = "Windows into the past: The Gambia's history through original photographs, films, newspapers, letters, maps, documents and recordings.";
export const Route = createFileRoute("/stories/archive-gallery")({ staticData: { sitemap: true },
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }] }),
  component: () => <SuppliedStoryPage name="archive-gallery" content={content} script={script} />,
});
