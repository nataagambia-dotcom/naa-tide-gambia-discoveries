import { CardLabels } from "@/components/tourism/CardLabels";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BadgeCheck, Building2, Compass, Flame, MapPin, Search, Sparkles, Star, X } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SeeMore } from "@/components/SeeMore";
import { TpGallery } from "@/components/top-picks/TpGallery";
import { areas, categories, matches, partners, sectionListings, sections, topPicksNote, type SectionSlug } from "@/lib/top-picks";

const BATCH = 24;
type Search = { section?: SectionSlug; cat?: string; q?: string; page?: number };
const icons = { neighbourhoods: Compass, featured: Star, new: Sparkles, essentials: Building2, partners: BadgeCheck };

export const Route = createFileRoute("/top-picks/")({ staticData: { sitemap: true },
  validateSearch: (raw: Record<string, unknown>): Search => ({
    ...(sections.some(s => s.slug === raw["section"]) ? { section: raw["section"] as SectionSlug } : {}),
    ...(typeof raw["cat"] === "string" && raw["cat"] ? { cat: raw["cat"] } : {}),
    ...(typeof raw["q"] === "string" && raw["q"] ? { q: raw["q"] } : {}),
    ...(Number(raw["page"]) > 1 ? { page: Math.floor(Number(raw["page"])) } : {}),
  }),
  head: () => ({ meta: [
    { title: "Top Picks & Hotspots — Eat. Stay. Shop. Relax. Discover. | NaTAA Gambia" },
    { name: "description", content: "Find places, neighbourhoods and trusted visitor services across The Gambia." },
    { property: "og:title", content: "Top Picks & Hotspots — NaTAA Gambia" },
    { property: "og:description", content: "Eat. Stay. Shop. Relax. Discover." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: TopPicks,
});

function TopPicks() {
  const s = Route.useSearch();
  const navigate = Route.useNavigate();
  const section = s.section ?? "featured";
  const set = (next: Search, replace = false) => void navigate({ search: next, replace, resetScroll: false });
  const base = sectionListings(section);
  const cats = categories(base);
  const list = base.filter(l => (section === "new" || !s.cat || l.category === s.cat) && matches(`${l.name} ${l.town} ${l.category} ${l.description} ${l.id}`, s.q));
  const areaList = areas.filter(a => matches(`${a.name} ${a.town} ${a.tag} ${a.description}`, s.q));
  const partnerList = partners.filter(p => matches(JSON.stringify(p), s.q));
  const total = section === "neighbourhoods" ? areaList.length : section === "partners" ? partnerList.length : list.length;
  const pages = Math.max(1, Math.ceil(total / BATCH));
  const page = Math.min(s.page ?? 1, pages);
  const shown = page * BATCH;
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main">
    <Link to="/" className="editorial-back"><ArrowLeft />Explore The Gambia</Link>
    <div className="directory-intro">
      <p className="section-number">06 / Explore The Gambia</p>
      <div className="directory-title-row"><div><h1>Top Picks & Hotspots</h1><p className="directory-lede">Eat. Stay. Shop. Relax. Discover.</p></div></div>
      <p className="directory-copy">Find places, neighbourhoods and trusted visitor services.</p>
    </div>
    <nav className="tp-tabs" aria-label="Top Picks sections">{sections.filter(x => x.slug !== "neighbourhoods").map(x => { const Icon = icons[x.slug]; return <button key={x.slug} type="button" data-active={section === x.slug} onClick={() => set({ section: x.slug, ...(s.q ? { q: s.q } : {}) })}><Icon aria-hidden="true" /><span>{x.name}</span></button>; })}</nav>
    <div className="tier-tools">
      <label className="search-field"><Search aria-hidden="true" /><Input aria-label="Search Top Picks" placeholder="Search a place, town or service" value={s.q ?? ""} onChange={e => { const n = { ...s }; delete n.page; if (e.target.value) n.q = e.target.value; else delete n.q; set(n, true); }} /></label>
      {(section === "featured" || section === "essentials") && <div className="tier-type-pills" role="group" aria-label="Filter by category">
        <Button variant="topic" data-active={!s.cat} onClick={() => { const n = { ...s }; delete n.cat; delete n.page; set(n); }}>All ({base.length})</Button>
        {cats.map(([c, n]) => <Button key={c} variant="topic" data-active={s.cat === c} onClick={() => { const m = { ...s, cat: c }; delete m.page; set(m); }}>{c} ({n})</Button>)}
      </div>}
    </div>
    <div className="results-heading"><p role="status"><strong>{total}</strong> {section === "neighbourhoods" ? "areas" : section === "partners" ? "partners" : "listings"}</p>{(s.q || s.cat) && <Button variant="ghost" onClick={() => set({ section })}><X />Clear filters</Button>}</div>

    {section === "neighbourhoods" && <div className="tp-grid">{areaList.slice(0, shown).map(a => <Link key={a.slug} to="/top-picks/area/$area" params={{ area: a.slug }} className="tp-card tp-card--area">
      <div className="labelled-media"><TpGallery photos={a.photos} title={a.name} /><CardLabels label="Neighbourhoods & Towns" /></div>
      <div className="tp-card-body"><p className="tp-meta"><MapPin aria-hidden="true" />{a.town}</p><h3>{a.name}</h3><p className="tp-tag">{a.tag}</p><p className="tp-desc">{a.description}</p><span className="tp-go">Explore the area<ArrowRight /></span></div>
    </Link>)}</div>}

    {section === "partners" && <div className="tp-grid">{partnerList.map(p => <Link key={p.id} to="/top-picks/$id" params={{ id: p.id }} className="tp-card tp-card--partner">
      <div className="labelled-media"><TpGallery photos={p.photos} title={p.name} /><CardLabels label={p.subcategory} /></div>
      <div className="tp-card-body"><span className="tp-partner-badge"><BadgeCheck aria-hidden="true" />{p.status}</span><p className="tp-meta">{p.subcategory} · {p.town} · {p.id}</p><h3>{p.name}</h3><p className="tp-desc">{p.description}</p><span className="tp-go">View partner profile<ArrowRight /></span></div>
    </Link>)}</div>}

    {(section === "featured" || section === "new" || section === "essentials") && <div className="tp-grid">{list.slice(0, shown).map(l => <Link key={l.id} to="/top-picks/$id" params={{ id: l.id }} className="tp-card">
      <div className="labelled-media"><TpGallery photos={l.photos.length ? l.photos : l.areaPhotos} title={l.name} {...(!l.photos.length && l.areaPhotos.length ? { note: `Area photo · ${l.town}` } : {})} /><CardLabels label={l.category} /></div>
      <div className="tp-card-body">
        <div className="tp-badges"><span className="tp-cat">{l.category}</span>{l.hotspot && <span className="tp-hot"><Flame aria-hidden="true" />Local hotspot</span>}{section === "new" && <span className="tp-new">New</span>}</div>
        <p className="tp-meta"><MapPin aria-hidden="true" />{l.town} · {l.id}</p><h3>{l.name}</h3><p className="tp-desc">{l.description}</p><span className="tp-go">View photos & visitor information<ArrowRight /></span>
      </div>
    </Link>)}</div>}

    {total === 0 && <div className="empty-collection"><h2>Nothing found</h2><p>Try another name or town.</p></div>}
    {page < pages && <SeeMore shown={Math.min(shown, total)} total={total} onMore={() => set({ ...s, page: page + 1 })} onAll={() => set({ ...s, page: pages })} />}
    <p className="tp-note">{topPicksNote}</p>
    <p className="collection-signoff">Come. Experience. Belong.</p>
  </main></div>;
}
