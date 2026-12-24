import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { rightTabs } from "@/lib/navigation";

const storiesTab = rightTabs.find(t => t.slug === "stories");

export const Route = createFileRoute("/stories/")({ staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Stories of The Gambia | NaTAA Gambia" },
    { name: "description", content: "Discover the people, memories, traditions and stories that have shaped The Gambia — and the stories shaping it today." },
    { property: "og:title", content: "Stories of The Gambia — NaTAA Gambia" },
    { property: "og:description", content: "Historians, legends, elders, the River Gambia, folktales, archives and tourism news." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: StoriesIndex,
});

function StoriesIndex() {
  return <div className="min-h-screen bg-background"><SiteHeader />
    <main className="tourism-main">
      <h1 className="sr-only">Stories of The Gambia</h1>
      <div className="stories-board">
        <img className="stories-board-hero" src={storiesTab?.hero} alt="Stories of The Gambia — Discover the people, memories, traditions and stories that have shaped The Gambia." width={384} height={685} />
        <div className="stories-board-cards">{storiesTab?.groups.map(g => <Link key={g.title} to="/stories/$section" params={{ section: g.items[0] ?? "historians-chair" }} className="mega-card"><img src={g.image} alt="" width={640} height={360} /><span className="mega-card-title">{g.title}<ChevronRight aria-hidden /></span></Link>)}</div>
      </div>
    </main></div>;
}
