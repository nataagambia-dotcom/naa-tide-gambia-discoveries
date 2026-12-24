import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SeeMore } from "@/components/SeeMore";
import { classificationCovers, classificationLayers } from "@/lib/classification-design";
import { filterTier, findTier, siteType, tierSites, tierTypes, type TierFilters } from "@/lib/classification";

const BATCH = 24;
export const Route = createFileRoute("/classification/$tier")({ staticData: { sitemap: true },
  validateSearch: (raw: Record<string, unknown>): TierFilters => ({
    ...(raw["q"] !== undefined && raw["q"] !== "" ? { q: String(raw["q"]) } : {}),
    ...(typeof raw["region"] === "string" && raw["region"] ? { region: raw["region"] } : {}),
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
  const set = (key: "q" | "type" | "region", value: string) => {
    const next = { ...filters }; delete next.page;
    if (value) next[key] = value; else delete next[key];
    void navigate({ search: next, replace: key === "q", resetScroll: false });
  };
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="cf-main cf-detail" data-tier={tier.slug}>
    <header className="cf-header"><Link to="/classification"><ArrowLeft size={18} />Explore by Classification</Link><span>NaTAA Gambia</span></header>
    <Link to="/classification" className="cf-back"><ArrowLeft size={18} />Explore by Classification</Link>
    <img className="cf-hero" src={classificationCovers[tier.slug]} alt={`${tier.name} collection — supplied Gambian landscape illustration`} width={1200} height={420} fetchPriority="high" />
    <p className="cf-credit">Cover illustration supplied in the NaTAA classification reference.</p>
    <p className="cf-eyebrow">{all.length} PLACES IN THE REGISTER</p><h1>{tier.name}</h1><h2>{tier.title}</h2>
    <details className="cf-definition"><summary>Definition — {classificationLayers[tier.slug]}</summary><p>{tier.description}</p></details>
    <p>{tier.before}</p>
    <div className="cf-filters">
      <input type="search" aria-label={`Search ${tier.name} places`} placeholder="Search a place, region or NaTAA ID" value={filters.q ?? ""} onChange={e => set("q", e.target.value)} />
      <select aria-label="Filter by region" value={filters.region ?? ""} onChange={e => set("region", e.target.value)}><option value="">All regions</option>{[...new Set(all.map(site => site.region))].sort().map(region => <option key={region}>{region}</option>)}</select>
      <select aria-label="Filter by type" value={filters.type ?? ""} onChange={e => set("type", e.target.value)}><option value="">All attraction types</option>{tierTypes(tier).map(([type, n]) => <option key={type} value={type}>{type} ({n})</option>)}</select>
    </div>
    <p className="cf-muted" role="status">{results.length} of {all.length} places</p>
    {visible.map(site => <article key={site.key} className="cf-result"><Link to="/sites/$siteId" params={{ siteId: site.key }}><h3><span className="cf-rownum">{site.number}. </span>{site.title}</h3><p>{site.description}</p><span className="cf-muted">{site.registryId ?? site.manuscriptId ?? "NaTAA ID needed — flagged"} · {site.location} · {siteType(site)} · {site.classification}</span></Link></article>)}
    {results.length === 0 && <p>No places found. Try another name or type.</p>}
    {page < pages && <SeeMore shown={visible.length} total={results.length} onMore={() => void navigate({ search: { ...filters, page: page + 1 }, resetScroll: false })} onAll={() => void navigate({ search: { ...filters, page: pages }, resetScroll: false })} />}
    <Link to="/classification" className="cf-back"><ArrowLeft size={18} />Discover another collection</Link>
    <footer className="cf-footer">NaTAA Gambia · Come. Experience. Belong.</footer>
  </main></div>;
}
