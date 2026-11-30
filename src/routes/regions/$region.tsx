import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MapPin, Search, X } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SeeMore } from "@/components/SeeMore";
import { RibbonCard } from "@/components/tourism/RibbonCard";
import { siteType } from "@/lib/classification";
import { filterRegion, findRegion, regions, regionSites, type RegionFilters } from "@/lib/regions";

const BATCH = 24;
const TIERS = ["diamond", "platinum", "gold"] as const;
export const Route = createFileRoute("/regions/$region")({
  validateSearch: (raw: Record<string, unknown>): RegionFilters => ({
    ...(typeof raw["q"] === "string" && raw["q"] ? { q: raw["q"] } : {}),
    ...(typeof raw["tier"] === "string" && raw["tier"] ? { tier: raw["tier"] } : {}),
    ...(Number(raw["page"]) > 1 ? { page: Math.floor(Number(raw["page"])) } : {}),
  }),
  head: ({ params }) => {
    const r = findRegion(params.region);
    const title = r ? `${r.name} — ${r.tagline} | NaTAA Gambia` : "Explore by Region | NaTAA Gambia";
    return { meta: [{ title }, { name: "description", content: r?.intro ?? "Explore the regions of The Gambia." }, { property: "og:title", content: title }, { property: "og:description", content: r?.intro ?? "Explore the regions of The Gambia." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  component: RegionPage,
});

function RegionPage() {
  const { region: slug } = Route.useParams();
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const region = findRegion(slug);
  if (!region) throw notFound();
  const all = regionSites(region);
  const results = filterRegion(region, filters);
  const pages = Math.max(1, Math.ceil(results.length / BATCH));
  const page = Math.min(filters.page ?? 1, pages);
  const visible = results.slice(0, page * BATCH);
  const count = (t: string) => all.filter(s => s.classification.toLowerCase() === t).length;
  const set = (key: "q" | "tier", value: string) => {
    const next = { ...filters }; delete next.page;
    if (value) next[key] = value; else delete next[key];
    void navigate({ search: next, replace: key === "q", resetScroll: false });
  };
  const idx = regions.indexOf(region);
  return <div className="min-h-screen bg-background"><SiteHeader />
    <header className="region-hero" data-region={region.slug}><div className="tier-hero-inner">
      <Link to="/regions" className="theme-back"><ArrowLeft />All regions</Link>
      <p className="region-num region-num--big">{region.number}</p>
      <h1>{region.name}</h1><p className="region-hero-tag">{region.tagline}</p><p className="tier-hero-desc">{region.intro}</p>
      <div className="region-experience"><strong>What to experience</strong><p>{region.experience}</p></div>
      <p className="tier-hero-count"><strong>{all.length}</strong> places to discover</p>
    </div></header>
    <main className="tourism-main">
      <div className="tier-tools">
        <label className="search-field"><Search aria-hidden="true" /><Input aria-label={`Search places in ${region.name}`} placeholder="Search a place, town or NaTAA ID" value={filters.q ?? ""} onChange={e => set("q", e.target.value)} /></label>
        <div className="tier-type-pills" role="group" aria-label="Filter by classification">
          <Button variant="topic" data-active={!filters.tier} onClick={() => set("tier", "")}>All ({all.length})</Button>
          {TIERS.filter(t => count(t) > 0).map(t => <Button key={t} variant="topic" data-active={filters.tier === t} onClick={() => set("tier", t)}>{t.charAt(0).toUpperCase() + t.slice(1)} ({count(t)})</Button>)}
        </div>
      </div>
      <div className="results-heading"><p role="status"><strong>{results.length}</strong> {results.length === 1 ? "place" : "places"}</p>{(filters.q || filters.tier) && <Button variant="ghost" onClick={() => void navigate({ search: {} })}><X />Clear filters</Button>}</div>
      <div className="ribbon-grid">{visible.map(site => <RibbonCard key={site.key} site={site} type={siteType(site)} />)}</div>
      {results.length === 0 && <div className="empty-collection"><h2>No places found</h2><p>Try another name or classification.</p></div>}
      {page < pages && <SeeMore shown={visible.length} total={results.length} onMore={() => void navigate({ search: { ...filters, page: page + 1 }, resetScroll: false })} onAll={() => void navigate({ search: { ...filters, page: pages }, resetScroll: false })} />}
      <nav className="region-switch" aria-label="Other regions">{regions.filter(r => r !== region).map(r => <Link key={r.slug} to="/regions/$region" params={{ region: r.slug }} data-region={r.slug}><MapPin aria-hidden="true" />{r.name}<ArrowRight /></Link>)}</nav>
      {idx >= 0 && <p className="collection-signoff">Come. Experience. Belong.</p>}
    </main></div>;
}
