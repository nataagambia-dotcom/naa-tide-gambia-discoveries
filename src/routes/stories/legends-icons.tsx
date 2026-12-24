import { createFileRoute } from "@tanstack/react-router";
import { SuppliedStoryPage } from "@/components/stories/SuppliedStoryPage";
import { content, script } from "@/components/stories/pages/legends-icons";
import "@/components/stories/pages/legends-icons.css";

const title = "Hall of Gambian Legends & Icons | NaTAA Gambia";
const description = "Nation builders, icons, pioneers, unsung heroes and the women we celebrate: the people who shaped The Gambia.";
export const Route = createFileRoute("/stories/legends-icons")({ staticData: { sitemap: true },
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }] }),
  component: () => <SuppliedStoryPage name="legends-icons" content={content} script={script} />,
});
