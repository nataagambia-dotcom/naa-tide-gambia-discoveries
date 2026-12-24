import { createFileRoute, Link } from "@tanstack/react-router";
import { Anchor, Fish, Sailboat, Waves } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { tourismSites } from "@/lib/tourism";
import { siteHasType } from "@/lib/site-types";
import { findTtd, guideSlug, ttdCredit, type TtdCollection } from "@/lib/things-to-do";

const groups = [
  { id: "beach", name: "Beach & Coastal Leisure", slug: "beaches-and-coastal-leisure", Icon: Waves },
  { id: "water", name: "Water Activities", slug: "water-sports-and-marine-activities", Icon: Sailboat },
  { id: "fishing", name: "Fishing", slug: "fishing-and-angling", Icon: Fish },
  { id: "cruise", name: "Cruise & Boat Trips", slug: "cruises-and-boat-trips", Icon: Anchor },
] as const;

export const Route = createFileRoute("/things-to-do/beach-and-coast")({ staticData: { sitemap: true },
  validateSearch: (s: Record<string, unknown>): { group?: string } => {
    const g = s["group"];
    return typeof g === "string" && groups.some(x => x.id === g) && g !== "beach" ? { group: g } : {};
  },
  head: () => ({ meta: [
    { title: "Beach & Coast — Things to Do | NaTAA Gambia" },
    { name: "description", content: "Discover The Gambia’s coastline, waterways and life by the water." },
    { property: "og:title", content: "Beach & Coast — NaTAA Gambia" },
  ] }),
  component: BeachCoastPage,
});

function BeachCoastPage() {
  const { group = "beach" } = Route.useSearch();
  const active = groups.find(g => g.id === group) ?? groups[0];
  const collection = findTtd(active.slug) as TtdCollection;
  const beaches = tourismSites.filter(s => siteHasType(s, "Coastal Beach"));
  return <div className="min-h-screen bg-background"><SiteHeader />
    <main className="bc-main">
      <div className="bc-crumb"><Link to="/things-to-do">Things to Do</Link> / Beach &amp; Coast</div>
      <h1>Beach &amp; Coast</h1>
      <p className="bc-lead">Discover The Gambia’s coastline, waterways and life by the water.</p>
      <nav className="bc-tabs" aria-label="Beach and coast categories">
        {groups.map(g => <Link key={g.id} to="." search={g.id === "beach" ? {} : { group: g.id }} replace className={g.id === active.id ? "is-on" : ""} activeProps={{}} aria-current={g.id === active.id ? "true" : undefined}>{g.name}</Link>)}
      </nav>
      <section className="bc-cards">
        {groups.map(g => { const c = findTtd(g.slug); return <Link key={g.id} to="." search={g.id === "beach" ? {} : { group: g.id }} replace className={`bc-card bc-${g.id}${g.id === active.id ? " selected" : ""}`}>
          <div className="bc-photo"><g.Icon aria-hidden="true" />{c && <img src={c.image} alt={g.name} loading="lazy" width={480} height={312} />}</div>
          <strong>{g.name}</strong>
          {c && <small>{ttdCredit(c)}</small>}
        </Link>; })}
      </section>
      <section className="bc-details" aria-live="polite">
        {active.id === "beach" ? <>
          <h2>Explore all beaches in The Gambia</h2>
          <div className="bc-sub">{beaches.map(s => <Link key={s.key} to="/sites/$siteId" params={{ siteId: s.key }}>{s.title}<span>{s.location || s.region}</span></Link>)}</div>
          <h3>Coastal leisure guides</h3>
        </> : <h2>{active.name}</h2>}
        <div className="bc-sub">{collection.guides.map(g => <Link key={g} to="/things-to-do/$collection/$guide" params={{ collection: collection.slug, guide: guideSlug(g) }}>{g}<span>Read the guide</span></Link>)}</div>
        <p className="bc-note"><Link to="/things-to-do/$collection" params={{ collection: collection.slug }}>Open the full {collection.title} collection →</Link></p>
      </section>
      <footer className="bc-foot">NaTAA Gambia · Come. Experience. Belong.</footer>
    </main></div>;
}
