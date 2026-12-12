import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Search, X } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SeeMore } from "@/components/SeeMore";
import { RibbonCard } from "@/components/tourism/RibbonCard";
import { siteType } from "@/lib/classification";
import { RegionStay } from "@/components/tourism/RegionStay";
import { filterRegion, findRegion, regionCover, regions, regionSites, type RegionFilters } from "@/lib/regions";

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
  const next = regions[(idx + 1) % regions.length] ?? region;
  const hero = regionCover(region);
  const nextPhoto = regionCover(next);
  const highlights = all.slice(0, 3);
  return <div className="min-h-screen rg-page" data-region={region.slug}><SiteHeader />
    <main className="rg-main rg-region">
      <Link to="/regions" className="rg-back"><ArrowLeft />All regions</Link>
      {hero && <figure className="rg-hero"><img src={hero.url} alt={hero.alt} /><figcaption>{hero.credit}</figcaption></figure>}
      <p className="rg-eyebrow rg-accent">DISCOVER THE GAMBIA · REGION {region.number}</p>
      <h1 className="rg-h1 rg-accent">{region.name}</h1>
      <h2 className="rg-tag rg-accent">{region.tagline}</h2>
      <p className="rg-lede">{region.intro}</p>
      <div className="rg-pills"><a href="#rg-list">{all.length} places to discover ↓</a><a href={`https://www.google.com/maps/search/${encodeURIComponent(region.name + ", The Gambia")}`} target="_blank" rel="noreferrer">Explore regional map ↗</a></div>
      {highlights.length > 0 && <><h2 className="rg-h2">Regional highlights</h2><p className="rg-lede">{region.experience}</p>
        <div className="rg-highlights">{highlights.map(s => <Link key={s.key} to="/sites/$siteId" params={{ siteId: s.key }} className="rg-hl">
          <span className="rg-tagpill">{siteType(s)}</span><h3>{s.title}</h3><p>{s.description}</p><span className="rg-discover">Discover this place →</span>
        </Link>)}</div></>}
      <h2 className="rg-h2" id="rg-list">Sites &amp; Attractions</h2>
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
      <h2 className="rg-h2">Discover the next region</h2>
      <Link to="/regions/$region" params={{ region: next.slug }} className="rg-next" data-region={next.slug}>
        {nextPhoto && <img src={nextPhoto.url} alt={nextPhoto.alt} loading="lazy" />}
        <div><small>CONTINUE YOUR DISCOVERY</small><h3>{next.name}</h3><p>{next.tagline}</p><strong>Discover region <ArrowRight /></strong>{nextPhoto && <span className="rg-credit">{nextPhoto.credit}</span>}</div>
      </Link>
      <RegionStay regionName={region.name} />
    </main></div>;
}
