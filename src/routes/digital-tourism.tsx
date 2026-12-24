import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeFooter } from "@/components/home/HomeFooter";
import { content } from "@/components/about/digital-tourism";
import "@/components/about/digital-tourism.css";
const title = "Digital Tourism in The Gambia | NaTAA Gambia";
const description = "NaTAA Gambia\u2019s vision for tourism asset management, digital intelligence, heritage preservation and sustainable destination development.";
export const Route = createFileRoute("/digital-tourism")({ staticData: { sitemap: true },
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }] }),
  component: Statement,
});
function Statement() {
  return <><SiteHeader /><div className="nataa-statement" dangerouslySetInnerHTML={{ __html: content }} /><HomeFooter /></>;
}
