import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeFooter } from "@/components/home/HomeFooter";
import { cruiseGuideTopics } from "@/lib/cruise-visitors";

const description = "Everything you need to know for a smooth and enjoyable visit to The Gambia.";
export const Route = createFileRoute("/things-to-do/cruise-visitor-guide")({ staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Cruise Visitor Guide | NaTAA Gambia" }, { name: "description", content: description },
    { property: "og:title", content: "Cruise Visitor Guide — NaTAA Gambia" },
    { property: "og:description", content: description }, { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }), component: CruiseVisitorGuide,
});
function CruiseVisitorGuide() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="adr-main adr-main--cruise">
    <Link to="/things-to-do/cruise-visitors" search={{}} className="adr-back"><ArrowLeft aria-hidden="true" />Back to Cruise Visitors</Link>
    <section className="cruise-guide"><h1>Cruise Visitor Guide</h1><p>{description}</p>
      <div className="cruise-guide-topics">{cruiseGuideTopics.map(([title, body]) => <details key={title}><summary>{title}</summary><p>{body}</p></details>)}</div>
      <p className="cruise-guide-reminder">Enjoy your time ashore, but always keep your ship’s all-aboard time in mind.</p>
      <Link to="/visit" className="cruise-guide-more">More practical information in Visit The Gambia<ArrowRight aria-hidden="true" /></Link>
    </section>
  </main><HomeFooter /></div>;
}