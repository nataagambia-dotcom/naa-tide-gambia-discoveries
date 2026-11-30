import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Compass, MapPin, Search, X } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ClassificationBadge } from "@/components/tourism/ClassificationBadge";
import { SitePhoto } from "@/components/tourism/SitePhoto";
import { TripPlannerButton } from "@/components/tourism/TripPlannerButton";
import { filterSites, regions, themes, tourismSites, type SiteFilters } from "@/lib/tourism";

export const Route = createFileRoute("/tourism-sites")({
  validateSearch: (raw: Record<string, unknown>): SiteFilters => ({
    ...(typeof raw["q"] === "string" && raw["q"] ? { q: raw["q"] } : {}),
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

function Directory() {
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const results = filterSites(filters);
  const pages = Math.max(1, Math.ceil(results.length / 18));
  const page = Math.min(filters.page ?? 1, pages);
  const visible = results.slice((page - 1) * 18, page * 18);
  const update = (key: "q" | "region" | "classification" | "theme", value: string) => {
    const next = { ...filters }; delete next.page;
    if (value) next[key] = value; else delete next[key];
    void navigate({ search: next, replace: key === "q" });
  };
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main">
    <div className="directory-intro">
      <Link to="/" className="editorial-back"><ArrowLeft />Explore The Gambia</Link>
      <p className="section-number">01 / Explore The Gambia</p>
      <div className="directory-title-row"><div><h1>Tourism Sites & Places</h1><p className="directory-lede">The Home of The Gambia’s Tourism Treasures</p></div><div className="collection-count"><strong>{tourismSites.length}</strong><span>places to discover</span></div></div>
      <p className="directory-copy">From the capital to the river’s eastern reaches, find the places, stories and landscapes that draw you into The Gambia.</p>
      
    </div>
    <section aria-label="Find a place" className="directory-filters">
      <label className="search-field"><Search aria-hidden="true" /><Input aria-label="Search places" placeholder="Search a place, locality or NaTAA ID" value={filters.q ?? ""} onChange={e => update("q", e.target.value)} /></label>
      <label><span>Region</span><select aria-label="Filter by region" value={filters.region ?? ""} onChange={e => update("region", e.target.value)}><option value="">All regions</option>{regions.map(region => <option key={region}>{region}</option>)}</select></label>
      <label><span>Classification</span><select aria-label="Filter by classification" value={filters.classification ?? ""} onChange={e => update("classification", e.target.value)}><option value="">All classifications</option>{["Diamond", "Platinum", "Gold"].map(tier => <option key={tier}>{tier}</option>)}</select></label>
      <label><span>Theme</span><select aria-label="Filter by theme" value={filters.theme ?? ""} onChange={e => update("theme", e.target.value)}><option value="">All themes</option>{themes.map(theme => <option key={theme}>{theme}</option>)}</select></label>
    </section>
    <div className="results-heading"><p role="status"><strong>{results.length}</strong> {results.length === 1 ? "place" : "places"}{filters.region ? ` in ${filters.region}` : " in the collection"}</p>{Object.keys(filters).some(k => k !== "page") && <Button variant="ghost" onClick={() => void navigate({ search: {} })}><X />Clear filters</Button>}</div>
    <div className="site-grid">{visible.map(site => <article key={site.key} className="site-card">
      <Link to="/sites/$siteId" params={{ siteId: site.key }} className="site-card-media" aria-label={`Discover ${site.title}`}><SitePhoto title={site.title} {...(site.photos[0] ? { photo: site.photos[0] } : {})} /><ClassificationBadge classification={site.classification} /><span className="pass-dot" data-included={site.passIncluded} title={site.passIncluded ? "Included in the Discovery Visitor Pass" : "Not part of the Discovery Visitor Pass"} /></Link>
      <div className="site-card-content"><p className="site-category">{site.themes[0]}</p><h2><Link to="/sites/$siteId" params={{ siteId: site.key }}>{site.title}</Link></h2><p className="site-card-description">{site.description}</p><p className="site-card-location"><MapPin />{site.locality ?? site.region}</p><div className="site-card-bottom"><span>{site.registryId ?? site.manuscriptId}</span><TripPlannerButton siteKey={site.key} compact /><Link to="/sites/$siteId" params={{ siteId: site.key }} aria-label={`Read about ${site.title}`}><ArrowRight /></Link></div></div>
    </article>)}</div>
    {results.length === 0 && <div className="empty-collection"><Compass /><h2>No places found</h2><p>Try another name or widen your filters.</p><Button variant="outline" onClick={() => void navigate({ search: {} })}>Show all {tourismSites.length} places</Button></div>}
    {pages > 1 && <nav className="directory-pagination" aria-label="Collection pages"><Button variant="outline" disabled={page === 1} onClick={() => void navigate({ search: { ...filters, page: page - 1 } })}><ArrowLeft />Previous</Button><span>Page {page} of {pages}</span><Button variant="outline" disabled={page === pages} onClick={() => void navigate({ search: { ...filters, page: page + 1 } })}>Next<ArrowRight /></Button></nav>}
    <p className="collection-signoff">Come. Experience. Belong.</p>
  </main></div>;
}