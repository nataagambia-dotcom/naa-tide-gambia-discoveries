import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { ArrowLeft, ArrowRight, MapPin, Search, Sparkles, X } from "lucide-react";
import { allThemes, themeLook } from "@/lib/themes";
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
  const keys = new Set(all.map(s => s.key));
  const regionThemes = allThemes.map(theme => ({ theme, n: new Set(theme.categories.flatMap(c => c.siteKeys).filter(k => keys.has(k))).size })).filter(x => x.n > 0);
  const siteThemeLook = (s: { key: string }) => { const th = allThemes.find(t => t.categories.some(c => c.siteKeys.includes(s.key))); return th ? themeLook(th) : { icon: MapPin, color: "var(--region)" }; };
  return <div className="min-h-screen rg-page" data-region={region.slug}><SiteHeader />
    <main className="rg-main rg-region">
      <Link to="/regions" className="rg-back"><ArrowLeft />All regions</Link>
      {hero && <figure className="rg-hero"><img src={hero.url} alt={hero.alt} /><figcaption>{hero.credit}</figcaption></figure>}
      <p className="rg-eyebrow rg-accent">DISCOVER THE GAMBIA · REGION {region.number}</p>
      <h1 className="rg-h1 rg-accent">{region.name}</h1>
      <h2 className="rg-tag rg-accent">{region.tagline}</h2>
      <p className="rg-lede">{region.intro}</p>
      <div className="rg-pills"><a href="#rg-list">{all.length} places to discover ↓</a><a href={`https://www.google.com/maps/search/${encodeURIComponent(region.name + ", The Gambia")}`} target="_blank" rel="noreferrer">Explore regional map ↗</a></div>
      <h2 className="rg-h2" id="rg-list">Sites &amp; Attractions</h2>
      <div className="tier-tools">
        <label className="search-field"><Search aria-hidden="true" /><Input aria-label={`Search places in ${region.name}`} placeholder="Search a place, town or NaTAA ID" value={filters.q ?? ""} onChange={e => set("q", e.target.value)} /></label>
        <div className="tier-type-pills" role="group" aria-label="Filter by classification">
          <Button variant="topic" data-active={!filters.tier} onClick={() => set("tier", "")}>All ({all.length})</Button>
          {TIERS.filter(t => count(t) > 0).map(t => <Button key={t} variant="topic" data-active={filters.tier === t} onClick={() => set("tier", t)}>{t.charAt(0).toUpperCase() + t.slice(1)} ({count(t)})</Button>)}
        </div>
      </div>
      {regionThemes.length > 0 && <div className="rg-themes" role="group" aria-label={`Themes found in ${region.name}`}><span className="rg-themes-label">Themes in this region ({regionThemes.length})</span>
        <div className="rg-themes-list">{regionThemes.map(({ theme, n }) => { const look = themeLook(theme); const Icon = look.icon; return <Link key={theme.slug} to="/themes/$theme" params={{ theme: theme.slug }} className="rg-theme" style={{ "--th": look.color } as CSSProperties}><Icon aria-hidden="true" />{theme.name}<small>{n}</small></Link>; })}</div></div>}
      <div className="results-heading"><p role="status"><strong>{results.length}</strong> {results.length === 1 ? "place" : "places"}</p>{(filters.q || filters.tier) && <Button variant="ghost" onClick={() => void navigate({ search: {} })}><X />Clear filters</Button>}</div>
      <div className="ribbon-grid">{visible.map(site => <RibbonCard key={site.key} site={site} type={siteType(site)} />)}</div>
      {results.length === 0 && <div className="empty-collection"><h2>No places found</h2><p>Try another name or classification.</p></div>}
      {page < pages && <SeeMore shown={visible.length} total={results.length} onMore={() => void navigate({ search: { ...filters, page: page + 1 }, resetScroll: false })} onAll={() => void navigate({ search: { ...filters, page: pages }, resetScroll: false })} />}
      {highlights.length > 0 && <section className="rg-top" aria-labelledby="rg-top-title"><h2 className="rg-h2" id="rg-top-title"><Sparkles aria-hidden="true" />Top Highlights of the Region</h2><p className="rg-lede">{region.experience}</p>
        <div className="rg-highlights">{highlights.map((s, i) => { const th = siteThemeLook(s); const Icon = th.icon; return <Link key={s.key} to="/sites/$siteId" params={{ siteId: s.key }} className="rg-hl" style={{ "--hl": th.color } as CSSProperties}>
          <span className="rg-hl-top"><span className="rg-hl-icon" aria-hidden="true"><Icon /></span><span className="rg-hl-num">0{i + 1}</span></span>
          <span className="rg-tagpill">{siteType(s)}</span><h3>{s.title}</h3><p>{s.description}</p><span className="rg-discover">Discover this place →</span>
        </Link>; })}</div></section>}
      <h2 className="rg-h2">Discover the next region</h2>
      <Link to="/regions/$region" params={{ region: next.slug }} className="rg-next" data-region={next.slug}>
        {nextPhoto && <img src={nextPhoto.url} alt={nextPhoto.alt} loading="lazy" />}
        <div><small>CONTINUE YOUR DISCOVERY</small><h3>{next.name}</h3><p>{next.tagline}</p><strong>Discover region <ArrowRight /></strong>{nextPhoto && <span className="rg-credit">{nextPhoto.credit}</span>}</div>
      </Link>
      <RegionStay regionName={region.name} />
    </main></div>;
}
