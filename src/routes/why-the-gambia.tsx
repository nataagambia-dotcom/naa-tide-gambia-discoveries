import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeFooter } from "@/components/home/HomeFooter";
import { content } from "@/components/about/why-the-gambia";
import "@/components/about/why-the-gambia.css";
const title = "Why The Gambia Is Uniquely Positioned in Africa | NaTAA Gambia";
const description = "Ten strategic advantages positioning The Gambia for connected, sustainable digital tourism development.";
export const Route = createFileRoute("/why-the-gambia")({ staticData: { sitemap: true },
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }] }),
  component: Statement,
});
function Statement() {
  return <><SiteHeader /><div className="nataa-statement" dangerouslySetInnerHTML={{ __html: content }} /><HomeFooter /></>;
}
