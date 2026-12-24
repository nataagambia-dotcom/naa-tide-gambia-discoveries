import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import framework from "@/lib/classification-framework.json";
export const Route = createFileRoute("/classification/framework")({ staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Tourism Asset Classification Framework | NaTAA Gambia" },
    { name: "description", content: "NaTAA’s independent classification methodology and responsible visitation principles." },
    { property: "og:title", content: "Tourism Asset Classification Framework — NaTAA Gambia" },
    { property: "og:description", content: "An independent Gambian approach to recognising tourism treasures." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: FrameworkPage,
});
function FrameworkPage() {
  return <div className="min-h-screen bg-background"><SiteHeader /><div className="cf-main"><Link to="/classification" className="cf-back"><ArrowLeft size={18} />Explore by Classification</Link></div><div className="cf-framework" dangerouslySetInnerHTML={{ __html: framework.html }} /></div>;
}
