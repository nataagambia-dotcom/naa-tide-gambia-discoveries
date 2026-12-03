import { CardLabels } from "@/components/tourism/CardLabels";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { storySections } from "@/lib/stories";

export const Route = createFileRoute("/stories/")({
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
      <header className="st-landing"><p className="by-label">NaTAA Gambia · Stories</p><h1>Stories of The Gambia</h1><p>Discover the people, memories, traditions and stories that have shaped The Gambia — and the stories shaping it today.</p></header>
      <div className="st-grid">{storySections.map((s, i) => <Link key={s.slug} to="/stories/$section" params={{ section: s.slug }} className={`st-card st-tone-${i}`}>
        <figure><img src={s.photo.url} alt={s.photo.alt} width={800} height={520} loading={i < 3 ? "eager" : "lazy"} /><CardLabels label={s.title} /></figure>
        <div><span>{String(i + 1).padStart(2, "0")}</span><h2>{s.title}</h2><p>{s.paras[0]}</p><em>Explore <ArrowUpRight aria-hidden="true" /></em></div>
        <small className="st-credit">{s.photo.credit}</small>
      </Link>)}</div>
    </main></div>;
}
