import { useRef, useState } from "react";
import { primaryType, siteHasType, siteTypeLabels } from "@/lib/site-types";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronLeft, ChevronRight, Compass, MapPin, Search, X } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import logoAsset from "@/assets/nataa-logo.png.asset.json";
import bannerImg from "@/assets/menu/sites-attractions-banner.webp.asset.json";
import { SeeMore } from "@/components/SeeMore";
import { SitePhoto } from "@/components/tourism/SitePhoto";
import { filterSites, regions, themes, tourismSites, type SiteFilters } from "@/lib/tourism";

export const Route = createFileRoute("/tourism-sites")({
  validateSearch: (raw: Record<string, unknown>): SiteFilters & { type?: string } => ({
    ...(typeof raw["type"] === "string" && raw["type"] ? { type: raw["type"] } : {}),
    ...(raw["q"] !== undefined && raw["q"] !== "" ? { q: String(raw["q"]) } : {}),
    ...(typeof raw["region"] === "string" && regions.includes(raw["region"]) ? { region: raw["region"] } : {}),
    ...(typeof raw["theme"] === "string" && themes.includes(raw["theme"]) ? { theme: raw["theme"] } : {}),
    ...(typeof raw["classification"] === "string" && ["Gold", "Platinum", "Diamond"].includes(raw["classification"]) ? { classification: raw["classification"] } : {}),
    ...(Number(raw["page"]) > 1 ? { page: Math.floor(Number(raw["page"])) } : {}),
  }),
  head: () => ({ meta: [
    { title: `${tourismSites.length} Tourism Sites & Places | NaTAA Gambia` },
    { name: "description", content: `Explore NaTAA Gambia's ${tourismSites.length}-place editorial collection with original stories, classifications, regional filters and visitor information.` },
    { property: "og:title", content: "Tourism Sites & Places — NaTAA Gambia" },
    { property: "og:description", content: `${tourismSites.length} places. One remarkable country. Discover the heritage and landscapes of The Gambia.` },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Directory,
});

const allTypes = [...siteTypeLabels].sort((a, b) => a.localeCompare(b, "en"));
const Laurel = () => <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"><path d="M7 21C3.5 18.5 2.5 14 3.6 9.5 M5 19.5 3.2 18.7 M4 16.6l-1.6-.3 M3.6 13.5l-1.4.2 M3.8 10.7 2.6 11 M17 21c3.5-2.5 4.5-7 3.4-11.5 M19 19.5l1.8-.8 M20 16.6l1.6-.3 M20.4 13.5l1.4.2 M20.2 10.7l1.2.3" /></g>;
const TierSymbol = ({ tier }: { tier: string }) => <svg viewBox="0 0 24 24" aria-hidden="true"><Laurel />{tier === "Gold" ? <path d="m12 5 1.9 3.9 4.2.6-3 3 .7 4.2L12 14.7l-3.8 2 .7-4.2-3-3 4.2-.6Z" fill="currentColor" /> : tier === "Platinum" ? <path d="M7 10h10L12 6.5Z M8 11h1.4v5H8Z M11.3 11h1.4v5h-1.4Z M14.6 11H16v5h-1.4Z M7 17h10v1.4H7Z" fill="currentColor" /> : <path d="M8.5 8h7l2 2.6-5.5 7-5.5-7Z M6.5 10.6h11 M12 17.6 10 10.6l1.2-2.6 M12 17.6l2-7-1.2-2.6" fill="currentColor" fillOpacity=".55" stroke="currentColor" strokeWidth=".8" strokeLinejoin="round" />}</svg>;

function Directory() {
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const pillRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const { type, ...siteFilters } = filters;
  const results = filterSites(siteFilters).filter(s => !type || siteHasType(s, type));
  const pages = Math.max(1, Math.ceil(results.length / 24));
  const page = Math.min(filters.page ?? 1, pages);
  const visible = results.slice(0, page * 24);
  const update = (key: "q" | "region" | "classification" | "theme" | "type", value: string) => {
    const next = { ...filters }; delete next.page;
    if (value) next[key] = value; else delete next[key];
    void navigate({ search: next, replace: key === "q", resetScroll: false });
  };
  const scroll = (d: number) => pillRef.current?.scrollBy({ left: d, behavior: "smooth" });
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="sa-main">
    <Link to="/" className="sa-back"><ArrowLeft />Explore The Gambia</Link>
    <div className="sa-bannerrow">
      <div className="sa-banner" style={{ ["--sa-img" as string]: `url(${bannerImg.url})` }}><p className="sa-eyebrow">EXPLORE THE GAMBIA</p><h1>Sites &amp; Attractions</h1><p>Discover historic sites, heritage landmarks, natural attractions and unique places across The Gambia.</p><span className="sa-rule" /></div>
      <div className="sa-total"><strong>{tourismSites.length}</strong><span>places to discover</span></div>
    </div>
    <section aria-label="Find a place" className="sa-tools">
      <label className="sa-search"><span>&nbsp;</span><span className="sa-search-box"><Search aria-hidden="true" /><input type="search" aria-label="Search places" placeholder="Search a place, locality or NaTAA ID" value={filters.q ?? ""} onChange={e => update("q", e.target.value)} /></span></label>
      <label><span>Region</span><select aria-label="Filter by region" value={filters.region ?? ""} onChange={e => update("region", e.target.value)}><option value="">All regions</option>{regions.map(r => <option key={r}>{r}</option>)}</select></label>
      <label><span>Classification</span><select aria-label="Filter by classification" value={filters.classification ?? ""} onChange={e => update("classification", e.target.value)}><option value="">All classifications</option>{["Gold", "Platinum", "Diamond"].map(t => <option key={t}>{t}</option>)}</select></label>
      <label><span>Theme</span><select aria-label="Filter by theme" value={filters.theme ?? ""} onChange={e => update("theme", e.target.value)}><option value="">All themes</option>{themes.map(t => <option key={t}>{t}</option>)}</select></label>
    </section>
    <div className={`sa-filterbar${expanded ? " expanded" : ""}`}>
      <div className="sa-pills" ref={pillRef} role="group" aria-label="Type of place">
        {["All", ...allTypes].map(t => { const on = (type ?? "All") === t; return <button key={t} type="button" className={`sa-pill${on ? " selected" : ""}`} aria-pressed={on} onClick={() => update("type", t === "All" ? "" : t)}>{t}</button>; })}
      </div>
      {!expanded && <><button type="button" className="sa-control" aria-label="Previous filters" onClick={() => scroll(-450)}><ChevronLeft /></button><button type="button" className="sa-control" aria-label="Next filters" onClick={() => scroll(450)}><ChevronRight /></button></>}
      <button type="button" className="sa-control sa-expand" aria-expanded={expanded} onClick={() => setExpanded(v => !v)}>{expanded ? "Show Less" : `View All Filters (${allTypes.length})`}</button>
    </div>
    <div className="sa-results-heading"><p role="status"><strong>{results.length}</strong> {results.length === 1 ? "place" : "places"}{type ? ` · ${type}` : ""}{filters.region ? ` in ${filters.region}` : ""}</p>{Object.keys(filters).some(k => k !== "page") && <Button variant="ghost" onClick={() => void navigate({ search: {} })}><X />Clear filters</Button>}</div>
    <div className="sa-grid">{visible.map(site => { const label = type && type !== "All" ? type : primaryType(site, tourismSites); const tone = Math.max(0, siteTypeLabels.indexOf(label ?? "")) % 8; return <Link key={site.key} to="/sites/$siteId" params={{ siteId: site.key }} className="sa-card" aria-label={`Discover ${site.title}`}>
      <span className="sa-card-img"><SitePhoto title={site.title} creditLinked={false} {...(site.photos[0] ? { photo: site.photos[0] } : {})} />
        {label && <span className="sa-type" data-tone={tone}>{label}</span>}
        {site.photos[0] && <img className="sa-mark" src={logoAsset.url} alt="" aria-hidden="true" />}</span>
      <span className="sa-card-body"><span className="sa-id">{site.registryId ?? site.manuscriptId}</span><strong>{site.title}</strong>
        <small><MapPin aria-hidden="true" />{site.locality ?? site.region}</small><em>{site.description}</em>
        {site.classification && <span className={`sa-tier ${site.classification.toLowerCase()}`} role="img" aria-label={`${site.classification} classification`} title={site.classification}><TierSymbol tier={site.classification} /></span>}</span>
    </Link>; })}</div>
    {results.length === 0 && <div className="empty-collection"><Compass /><h2>No places found</h2><p>Try another name or widen your filters.</p><Button variant="outline" onClick={() => void navigate({ search: {} })}>Show all {tourismSites.length} places</Button></div>}
    {page < pages && <SeeMore shown={visible.length} total={results.length} onMore={() => void navigate({ search: { ...filters, page: page + 1 }, resetScroll: false })} onAll={() => void navigate({ search: { ...filters, page: pages }, resetScroll: false })} />}
  </main></div>;
}
