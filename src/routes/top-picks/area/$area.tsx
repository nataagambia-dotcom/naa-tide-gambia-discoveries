import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Eye, Footprints, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { TpGallery } from "@/components/top-picks/TpGallery";
import { RibbonCard } from "@/components/tourism/RibbonCard";
import { siteType } from "@/lib/classification";
import { findArea, listings, siteForHighlight } from "@/lib/top-picks";

export const Route = createFileRoute("/top-picks/area/$area")({ staticData: { sitemap: false },
  head: ({ params }) => {
    const a = findArea(params.area);
    const title = a ? `${a.name} — ${a.tag} | NaTAA Gambia` : "Neighbourhoods & Towns | NaTAA Gambia";
    return { meta: [{ title }, { name: "description", content: a?.description ?? "Explore Gambian neighbourhoods and towns." }, { property: "og:title", content: title }, { property: "og:description", content: a?.description ?? "Explore Gambian neighbourhoods and towns." }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  component: AreaPage,
});

function AreaPage() {
  const { area } = Route.useParams();
  const a = findArea(area);
  if (!a) throw notFound();
  const sites = a.highlights.map(h => siteForHighlight(h.name)).filter((s, i, arr): s is NonNullable<typeof s> => !!s && arr.indexOf(s) === i);
  const key = a.name.split(" ")[0]!.toLowerCase();
  const nearbyListings = listings.filter(l => l.town.toLowerCase().includes(key)).slice(0, 6);
  return <div className="min-h-screen bg-background"><SiteHeader />
    <header className="tp-area-hero"><div className="tier-hero-inner">
      <Link to="/top-picks" className="theme-back"><ArrowLeft />Neighbourhoods & Towns</Link>
      <p className="tp-meta tp-meta--light"><MapPin aria-hidden="true" />{a.town}</p>
      <h1>{a.name}</h1><p className="region-hero-tag">{a.tag}</p>
    </div></header>
    <main className="tourism-main">
      <div className="tp-detail">
        <TpGallery photos={a.photos} title={a.name} big />
        <div className="tp-detail-body">
          <p className="tp-lead">{a.description}</p>
          <div className="tp-info">
            <p><Eye aria-hidden="true" /><span><strong>What to look for</strong>{a.lookFor}</span></p>
            <p><Footprints aria-hidden="true" /><span><strong>Suggested walk</strong>{a.walk}</span></p>
            <p><MapPin aria-hidden="true" /><span><strong>Nearby</strong>{a.nearby}</span></p>
          </div>
        </div>
      </div>
      {sites.length > 0 && <section className="tp-related"><h2>Attractions in and around {a.name}</h2><div className="ribbon-grid">{sites.map(s => <RibbonCard key={s.key} site={s} type={siteType(s)} />)}</div></section>}
      {nearbyListings.length > 0 && <section className="tp-related"><h2>Places to stay, eat and explore</h2><div className="tp-related-list">{nearbyListings.map(o => <Link key={o.id} to="/top-picks/$id" params={{ id: o.id }}><strong>{o.name}</strong><span>{o.category}</span></Link>)}</div></section>}
      <p className="collection-signoff">Come. Experience. Belong.</p>
    </main></div>;
}
