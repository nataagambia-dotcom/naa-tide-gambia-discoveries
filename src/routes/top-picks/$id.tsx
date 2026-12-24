import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, BadgeCheck, Clock, ExternalLink, Flame, Globe, Instagram, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { TpGallery } from "@/components/top-picks/TpGallery";
import { findListing, findPartner, listings } from "@/lib/top-picks";

export const Route = createFileRoute("/top-picks/$id")({ staticData: { sitemap: false },
  head: ({ params }) => {
    const x = findListing(params.id) ?? findPartner(params.id);
    const title = x ? `${x.name} — Top Picks & Hotspots | NaTAA Gambia` : "Top Picks & Hotspots | NaTAA Gambia";
    return { meta: [{ title }, { name: "description", content: x?.description ?? "Discover NaTAA Top Picks and Hotspots." }, { property: "og:title", content: title }, { property: "og:description", content: x?.description ?? "Discover NaTAA Top Picks and Hotspots." }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  component: Detail,
});

const tel = (p: string) => `tel:${p.replace(/[^+0-9]/g, "")}`;

function Detail() {
  const { id } = Route.useParams();
  const l = findListing(id);
  const p = findPartner(id);
  if (!l && !p) throw notFound();
  if (p) return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main">
    <Link to="/top-picks" search={{ section: "partners" }} className="editorial-back"><ArrowLeft />NaTAA Tourism Partners</Link>
    <div className="tp-detail">
      <TpGallery photos={p.photos} title={p.name} big />
      <div className="tp-detail-body">
        <span className="tp-partner-badge"><BadgeCheck aria-hidden="true" />{p.status}</span>
        <p className="tp-meta">{p.subcategory} · {p.town}, The Gambia · {p.id}</p>
        <h1>{p.name}</h1><p className="tp-person">With {p.person}</p>
        <p className="tp-lead">{p.description}</p>
        <h2>Experiences offered</h2><ul className="tp-services">{p.services.map(x => <li key={x}>{x}</li>)}</ul>
        <div className="tp-info"><p><Clock aria-hidden="true" /><span><strong>Availability</strong>{p.hours}</span></p></div>
        <div className="tp-actions">
          <a href={tel(p.phone)}><Phone />Call {p.phone}</a>
          <a href={p.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle />WhatsApp</a>
          <a href={p.instagram} target="_blank" rel="noopener noreferrer"><Instagram />Instagram</a>
          <a href={`mailto:${p.email}`}><Mail />Email</a>
        </div>
      </div>
    </div>
    <p className="collection-signoff">Come. Experience. Belong.</p>
  </main></div>;
  const x = l!;
  const back = x.section === "Visitor Essentials" ? "essentials" : "featured";
  const related = listings.filter(o => o.id !== x.id && o.category === x.category).slice(0, 4);
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main">
    <Link to="/top-picks" search={{ section: back }} className="editorial-back"><ArrowLeft />{x.section === "Visitor Essentials" ? "Visitor Essentials" : "Featured Places & Local Hotspots"}</Link>
    <div className="tp-detail">
      <TpGallery photos={x.photos.length ? x.photos : x.areaPhotos} title={x.name} big {...(!x.photos.length && x.areaPhotos.length ? { note: `Area photo · ${x.town}` } : {})} />
      <div className="tp-detail-body">
        <div className="tp-badges"><span className="tp-cat">{x.category}</span>{x.hotspot && <span className="tp-hot"><Flame aria-hidden="true" />Local hotspot</span>}{x.verified && <span className="tp-verified"><BadgeCheck aria-hidden="true" />NaTAA verification confirmed</span>}</div>
        <p className="tp-meta"><MapPin aria-hidden="true" />{x.town}, The Gambia · {x.id}</p>
        <h1>{x.name}</h1>
        <p className="tp-lead">{x.description}</p>
        <div className="tp-info">
          <p><Clock aria-hidden="true" /><span><strong>Opening hours</strong>{x.hours}</span></p>
          <p><Navigation aria-hidden="true" /><span><strong>Getting there</strong>{x.directions}</span></p>
        </div>
        <div className="tp-actions">
          {x.phone && <a href={tel(x.phone)}><Phone />Call {x.phone}</a>}
          {x.website && <a href={x.website} target="_blank" rel="noopener noreferrer"><Globe />Website</a>}
          <a href={x.mapUrl} target="_blank" rel="noopener noreferrer"><MapPin />Open in Google Maps</a>
        </div>
        {x.source && <p className="tp-source">Source: <a href={x.source} target="_blank" rel="noopener noreferrer">{x.source.replace(/^https?:\/\/(www\.)?/, "").split("/")[0]}<ExternalLink /></a></p>}
      </div>
    </div>
    {related.length > 0 && <section className="tp-related"><h2>More {x.category}</h2><div className="tp-related-list">{related.map(o => <Link key={o.id} to="/top-picks/$id" params={{ id: o.id }}><strong>{o.name}</strong><span>{o.town}</span></Link>)}</div></section>}
    <p className="collection-signoff">Come. Experience. Belong.</p>
  </main></div>;
}
