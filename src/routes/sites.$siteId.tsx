import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MapPin, Navigation, Clock, Banknote, Accessibility, Sun, Mail, Phone, ExternalLink, BookOpen, Share2 } from "lucide-react";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { ClassificationBadge } from "@/components/tourism/ClassificationBadge";
import { SitePhoto } from "@/components/tourism/SitePhoto";
import { VisitAction } from "@/components/tourism/VisitAction";
import { findSite, tourismSites, hubs, kuntaVisit, mapsUrl } from "@/lib/tourism";

export const Route = createFileRoute("/sites/$siteId")({
  head: ({ params }) => {
    const site = findSite(params.siteId);
    const title = site ? `${site.title} | NaTAA Gambia` : "Place unavailable | NaTAA Gambia";
    const description = site?.description ?? "This place could not be found in the NaTAA Gambia collection.";
    const photo = site?.photos[0]?.url;
    return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }, ...(photo?.startsWith("https://") ? [{ property: "og:image", content: photo }, { name: "twitter:image", content: photo }] : [])] };
  },
  component: SiteDossier,
});

function SiteDossier() {
  const { siteId } = Route.useParams();
  const site = findSite(siteId);
  const [shareStatus, setShareStatus] = useState("");
  const [showMap, setShowMap] = useState(false);
  if (!site) return <div><SiteHeader /><main className="tourism-main empty-collection"><h1>Place not found</h1><Button asChild><Link to="/tourism-sites">Back to all places</Link></Button></main></div>;
  const visit = site.number === 105 ? kuntaVisit : null;
  const previous = tourismSites.find(s => s.number === site.number - 1);
  const next = tourismSites.find(s => s.number === site.number + 1);
  const mapKey = import.meta.env["VITE_GOOGLE_MAPS_EMBED_KEY"] as string | undefined;
  const mapQuery = site.mapQuery ?? `${site.title}, ${site.location}`;
  const highlights = visit?.highlights ?? site.description.split(/(?<=[.!?])\s+/).filter(Boolean);
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: site.title, url: window.location.href });
      else { await navigator.clipboard.writeText(window.location.href); setShareStatus("Link copied"); }
    } catch { setShareStatus("Use your browser’s address bar to copy this page’s link."); }
  };
  const unknown = "Not yet confirmed — contact the site before travelling.";
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main dossier-main">
    <Link to="/tourism-sites" className="editorial-back"><ArrowLeft />All {tourismSites.length} Tourism Sites & Places</Link>
    <header className="dossier-heading"><p className="section-number">{String(site.number).padStart(3, "0")} / {site.region}</p><div className="dossier-registry"><ClassificationBadge classification={site.classification} /><span>{site.registryId ?? `Manuscript ID ${site.manuscriptId} · duplicate under review`}</span></div><h1>{site.title}</h1><p className="dossier-location"><MapPin />{site.location}</p><div className="dossier-actions"><VisitAction /><Button variant="ghost" onClick={() => void share()}><Share2 />Share this place</Button><span role="status">{shareStatus}</span></div></header>
    {(site.reviewRequired || !site.registryId) && <aside className="review-notice">{site.reviewRequired ? "Editorial research entry: site-specific evidence and public access need confirmation before planning a visit." : "Permanent registry identity is awaiting clarification because the manuscript contains a duplicate ID."}</aside>}
    <div className="dossier-gallery">{[0, 1, 2].map((index) => <SitePhoto key={index} title={site.title} priority={index === 0} {...(site.photos[index] ? { photo: site.photos[index] } : {})} />)}</div>
    <nav className="dossier-jump" aria-label="On this page">{[["about", "The place"], ["plan", "Plan your visit"], ["location", "Map & directions"], ["sources", "Sources"]].map(([id, label]) => <Button key={id} asChild variant="ghost"><a href={`#${id}`}>{label}</a></Button>)}</nav>
    <div className="dossier-layout"><div className="dossier-editorial">
      <section id="about" className="dossier-section"><p className="section-number">Discover</p><h2>Description & significance</h2><p className="editorial-narrative">{site.description}</p><div className="closer-look"><BookOpen /><h3>{site.storyTitle}</h3><p>{site.story}</p></div></section>
      <section className="dossier-section"><h2>Highlights</h2><ul className="highlight-list">{highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul></section>
      <section id="location" className="dossier-section"><p className="section-number">Find your way</p><h2>Location & getting there</h2><p className="location-callout"><MapPin />{site.location}</p><p>{visit?.directions ?? site.directions}</p><p className="editorial-note">Exact entrance coordinates are awaiting verification. Google Maps searches for the named place; confirm the destination with a local custodian.</p><div className="map-surface">{showMap && mapKey ? <iframe title={`Google street map for ${site.title}`} src={`https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(mapKey)}&q=${encodeURIComponent(mapQuery)}&maptype=roadmap`} width="100%" height="360" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /> : <div><MapPin /><h3>{site.title}</h3><p>{mapKey ? "Google street map" : "Street map connection not yet configured"}</p>{mapKey && <Button variant="outline" onClick={() => setShowMap(true)}>Show Google street map</Button>}</div>}</div><Button asChild><a href={mapsUrl(site)} target="_blank" rel="noopener noreferrer"><Navigation />Open in Google Maps<ExternalLink /></a></Button></section>
      <section className="dossier-section"><h2>Distance from</h2>{visit && <p className="editorial-note">Your supplied indicative distances and times; confirm ferry, boat and road conditions before travelling.</p>}<div className="distance-list">{hubs.map((hub, i) => <div key={hub}><div><strong>{hub}</strong><p>{visit?.distances[i] ?? "Distance & journey time awaiting verification"}</p></div><Button asChild variant="ghost" size="icon"><a href={mapsUrl(site, hub)} target="_blank" rel="noopener noreferrer" aria-label={`Directions from ${hub}`} title={`Directions from ${hub}`}><ArrowRight /></a></Button></div>)}</div></section>
      <section className="dossier-section"><h2>Tips for your visit</h2><ul className="highlight-list">{(visit?.tips ?? [site.visitorNote]).map(tip => <li key={tip}>{tip}</li>)}</ul></section>
      <section id="sources" className="dossier-section sources-section"><p className="section-number">Learn more</p><h2>Research sources & further reading</h2><h3>Research sources</h3><ul>{site.sources.map(source => <li key={source}>{source}{source.startsWith("UNESCO · Kunta") && <a href="https://whc.unesco.org/en/list/761/" target="_blank" rel="noopener noreferrer"> UNESCO record <ExternalLink /></a>}{source.startsWith("UNESCO · Stone") && <a href="https://whc.unesco.org/en/list/1226/" target="_blank" rel="noopener noreferrer"> UNESCO record <ExternalLink /></a>}</li>)}</ul><h3>Further reading</h3><ul>{site.furtherReading.map(source => <li key={source}>{source}</li>)}</ul></section>
    </div><aside id="plan" className="dossier-sidebar">
      <section className="plan-visit"><p className="section-number">Before you go</p><h2>Plan your visit</h2><dl>{[
        { label: "Opening hours", value: visit?.hours ?? unknown, Icon: Clock },
        { label: "Locality", value: site.locality ?? "Exact locality awaiting confirmation", Icon: MapPin },
        { label: "Region", value: site.region, Icon: MapPin },
        { label: "Entry & cost", value: visit?.cost ?? "Current fees, resident rates and payment options not yet confirmed.", Icon: Banknote },
        { label: "Visit length", value: visit?.length ?? unknown, Icon: Clock },
        { label: "Best time", value: visit?.bestTime ?? unknown, Icon: Sun },
        { label: "Accessibility", value: visit?.accessibility ?? unknown, Icon: Accessibility },
      ].map(({ label, value, Icon }) => <div key={label}><dt><Icon />{label}</dt><dd>{value}</dd></div>)}</dl>{visit && <p className="editorial-note">Visitor details supplied by NaTAA; current hours and prices require reconfirmation.</p>}</section>
      <section className="dossier-section"><h2>Contact & links</h2><p><Mail />Site email not yet confirmed</p><p><Phone />Direct telephone not yet confirmed</p>{site.website.filter(s => s !== "Not available").map(s => <p key={s}>{s}</p>)}<p className="editorial-note">Contact details will be added once verified; no sample numbers are published.</p></section>
      <section className="dossier-section"><h2>Asset information</h2><dl className="asset-info"><dt>Category</dt><dd>{site.themes.join(" · ")}</dd><dt>Region</dt><dd>{site.region}</dd><dt>Classification</dt><dd>{site.classification}</dd><dt>Permanent NaTAA ID</dt><dd>{site.registryId ?? "Awaiting duplicate-ID clarification"}</dd></dl></section>
    </aside></div>
    <nav className="dossier-neighbours" aria-label="Explore more places">{previous ? <Button asChild variant="outline"><Link to="/sites/$siteId" params={{ siteId: previous.key }}><ArrowLeft />Previous place</Link></Button> : <span />}{next && <Button asChild variant="outline"><Link to="/sites/$siteId" params={{ siteId: next.key }}>Next place<ArrowRight /></Link></Button>}</nav>
    <p className="collection-signoff">Come. Experience. Belong.</p>
  </main></div>;
}