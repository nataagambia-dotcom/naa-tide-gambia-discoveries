import { createFileRoute } from "@tanstack/react-router";
import { SuppliedStoryPage } from "@/components/stories/SuppliedStoryPage";
import { content, script } from "@/components/stories/pages/folktales";
import "@/components/stories/pages/folktales.css";

const title = "Gambian Folktales | NaTAA Gambia";
const description = "Tales we grew up with, legends and proverbs from across The Gambia, to explore by collection and by language.";
export const Route = createFileRoute("/stories/folktales")({ staticData: { sitemap: true },
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }] }),
  component: () => <SuppliedStoryPage name="folktales" content={content} script={script} />,
});
