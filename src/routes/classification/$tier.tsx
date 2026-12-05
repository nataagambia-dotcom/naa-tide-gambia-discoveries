import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Gem, Search, X } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SeeMore } from "@/components/SeeMore";
import { RibbonCard } from "@/components/tourism/RibbonCard";
import { filterTier, findTier, siteType, tiers, tierSites, tierTypes, type TierFilters } from "@/lib/classification";

const BATCH = 24;
export const Route = createFileRoute("/classification/$tier")({
  validateSearch: (raw: Record<string, unknown>): TierFilters => ({
    ...(raw["q"] !== undefined && raw["q"] !== "" ? { q: String(raw["q"]) } : {}),
    ...(typeof raw["type"] === "string" && raw["type"] ? { type: raw["type"] } : {}),
    ...(Number(raw["page"]) > 1 ? { page: Math.floor(Number(raw["page"])) } : {}),
  }),
  head: ({ params }) => {
    const tier = findTier(params.tier);
    const title = tier ? `${tier.name} — ${tier.title} | NaTAA Gambia` : "Classification | NaTAA Gambia";
    return { meta: [{ title }, { name: "description", content: tier?.description ?? "Explore NaTAA classifications." }, { property: "og:title", content: title }, { property: "og:description", content: tier?.description ?? "Explore NaTAA classifications." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  component: TierPage,
});

function TierPage() {
  const { tier: slug } = Route.useParams();
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const tier = findTier(slug);
  if (!tier) throw notFound();
  const all = tierSites(tier);
  const results = filterTier(tier, filters);
  const pages = Math.max(1, Math.ceil(results.length / BATCH));
  const page = Math.min(filters.page ?? 1, pages);
  const visible = results.slice(0, page * BATCH);
  const set = (key: "q" | "type", value: string) => {
    const next = { ...filters }; delete next.page;
    if (value) next[key] = value; else delete next[key];
    void navigate({ search: next, replace: key === "q", resetScroll: false });
  };
  return <div className="min-h-screen bg-background"><SiteHeader />
    <header className="tier-hero" data-tier={tier.slug}><div className="tier-hero-inner">
      <Link to="/classification" className="theme-back"><ArrowLeft />All classifications</Link>
      <span className="tier-gem tier-gem--big"><Gem aria-hidden="true" /></span>
      <p className="tier-name">{tier.name}</p><h1>{tier.title}</h1><p className="tier-hero-desc">{tier.description}</p>
      <p className="tier-hero-count"><strong>{all.length}</strong> {tier.name} places to discover</p>
    </div></header>
    <main className="tourism-main">
      <p className="tier-before">{tier.before}</p>
      <div className="tier-tools">
        <label className="search-field"><Search aria-hidden="true" /><Input aria-label={`Search ${tier.name} places`} placeholder="Search a place, region or NaTAA ID" value={filters.q ?? ""} onChange={e => set("q", e.target.value)} /></label>
        <div className="tier-type-pills" role="group" aria-label="Filter by type">
          <Button variant="topic" data-active={!filters.type} onClick={() => set("type", "")}>All ({all.length})</Button>
          {tierTypes(tier).map(([type, n]) => <Button key={type} variant="topic" data-active={filters.type === type} onClick={() => set("type", type)}>{type} ({n})</Button>)}
        </div>
      </div>
      <div className="results-heading"><p role="status"><strong>{results.length}</strong> {results.length === 1 ? "place" : "places"}</p>{(filters.q || filters.type) && <Button variant="ghost" onClick={() => void navigate({ search: {} })}><X />Clear filters</Button>}</div>
      <div className="ribbon-grid">{visible.map(site => <RibbonCard key={site.key} site={site} type={siteType(site)} />)}</div>
      {results.length === 0 && <div className="empty-collection"><h2>No places found</h2><p>Try another name or type.</p></div>}
      {page < pages && <SeeMore shown={visible.length} total={results.length} onMore={() => void navigate({ search: { ...filters, page: page + 1 }, resetScroll: false })} onAll={() => void navigate({ search: { ...filters, page: pages }, resetScroll: false })} />}
      <nav className="tier-switch" aria-label="Other classifications">{tiers.filter(t => t.slug !== tier.slug).map(t => <Link key={t.slug} to="/classification/$tier" params={{ tier: t.slug }} data-tier={t.slug}><Gem aria-hidden="true" />Explore {t.name}<ArrowRight /></Link>)}</nav>
      <p className="collection-signoff">Come. Experience. Belong.</p>
    </main></div>;
}
