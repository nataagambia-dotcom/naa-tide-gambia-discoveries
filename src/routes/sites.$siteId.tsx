import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MapPin, Navigation, Clock, Banknote, CalendarCheck, Sun, Mail, Phone, ExternalLink, BookOpen, Share2 } from "lucide-react";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { ClassificationBadge } from "@/components/tourism/ClassificationBadge";
import { SitePhoto } from "@/components/tourism/SitePhoto";
import { VisitAction } from "@/components/tourism/VisitAction";
import { TripPlannerButton } from "@/components/tourism/TripPlannerButton";
import { PassIndicator } from "@/components/tourism/PassIndicator";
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
  if (!site) return <div><SiteHeader /><main className="tourism-main empty-collection"><h1>Place not found</h1><Button asChild><Link to="/tourism-sites">Back to all places</Link></Button></main></div>;
  const visit = site.number === 105 ? kuntaVisit : null;
  const previous = tourismSites.find(s => s.number === site.number - 1);
  const next = tourismSites.find(s => s.number === site.number + 1);
  const mapQuery = site.coords ? site.coords.join(",") : site.mapQuery ?? `${site.title}, ${site.location}`;
  const highlights = visit?.highlights ?? site.description.split(/(?<=[.!?])\s+/).filter(Boolean).slice(0, 3);
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: site.title, url: window.location.href });
      else { await navigator.clipboard.writeText(window.location.href); setShareStatus("Link copied"); }
    } catch { setShareStatus("Use your browser’s address bar to copy this page’s link."); }
  };
  const unknown = "Not confirmed yet";
  return <div className="min-h-screen dossier-page"><SiteHeader /><main className="tourism-main dossier-main">
    <Link to="/tourism-sites" className="editorial-back"><ArrowLeft />All {tourismSites.length} Tourism Sites & Places</Link>
    <header className="dossier-heading"><p className="section-number">{String(site.number).padStart(3, "0")} / {site.region}</p><div className="dossier-registry"><ClassificationBadge classification={site.classification} /><span>{site.registryId ?? site.manuscriptId}</span><PassIndicator included={site.passIncluded} /></div><h1>{site.title}</h1><p className="dossier-location"><MapPin />{site.location}</p><div className="dossier-actions"><VisitAction siteKey={site.key} /><TripPlannerButton siteKey={site.key} /><Button variant="ghost" onClick={() => void share()}><Share2 />Share this place</Button><span role="status">{shareStatus}</span></div></header>
    <div className="dossier-gallery">{[0, 1, 2].map((index) => <SitePhoto key={index} title={site.title} priority {...(site.photos[index] ? { photo: site.photos[index] } : {})} />)}</div>
    <nav className="dossier-jump" aria-label="On this page">{[["about", "The place"], ["plan", "Plan your visit"], ["location", "Map & directions"], ["sources", "Sources"]].map(([id, label]) => <Button key={id} asChild variant="ghost"><a href={`#${id}`}>{label}</a></Button>)}</nav>
    <div className="dossier-layout"><div className="dossier-editorial">
      <section id="about" className="dossier-section"><p className="section-number">Discover</p><h2>Description & significance</h2><p className="editorial-narrative">{site.description}</p><div className="story-intro"><p className="story-eyebrow">Every Place Has a Story</p><p className="story-sub">Discover the Story of This Place</p><div className="closer-look"><BookOpen /><h3>{site.storyTitle.includes("A closer look") ? site.storyTitle : `${site.storyTitle}`}</h3><p>{site.story}</p></div></div></section>
      <section className="dossier-section"><h2>Highlights</h2><ul className="highlight-list">{highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul></section>
      <section id="location" className="dossier-section"><p className="section-number">Find your way</p><h2>Location & getting there</h2><p className="location-callout"><MapPin />{site.location}</p><p>{visit?.directions ?? site.directions}</p><div className="map-surface"><iframe title={`Map showing ${site.title}`} src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=14&output=embed`} width="100%" height="360" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" /></div><Button asChild><a href={mapsUrl(site)} target="_blank" rel="noopener noreferrer"><Navigation />Open in Google Maps<ExternalLink /></a></Button></section>
      <section className="dossier-section"><h2>Distance from</h2><div className="distance-list">{hubs.map((hub, i) => <div key={hub}><div><strong>{hub}</strong><p>{visit?.distances[i] ?? site.distances[i] ?? "Not confirmed yet"}</p></div></div>)}</div><p className="editorial-note">Approximate road distance and driving time; ferry and road conditions can change journey times.</p></section>
      <section className="dossier-section"><h2>Tips for your visit</h2><ul className="highlight-list">{(visit?.tips ?? [site.visitorNote]).map(tip => <li key={tip}>{tip}</li>)}</ul></section>
      <section id="sources" className="dossier-section sources-section"><p className="section-number">Learn more</p><h2>Research sources & further reading</h2><h3>Research sources</h3><ul>{site.sources.map(source => <li key={source}>{source}{source.startsWith("UNESCO · Kunta") && <a href="https://whc.unesco.org/en/list/761/" target="_blank" rel="noopener noreferrer"> UNESCO record <ExternalLink /></a>}{source.startsWith("UNESCO · Stone") && <a href="https://whc.unesco.org/en/list/1226/" target="_blank" rel="noopener noreferrer"> UNESCO record <ExternalLink /></a>}</li>)}</ul><h3>Further reading</h3><ul>{site.furtherReading.map(source => <li key={source}>{source}</li>)}</ul></section>
    </div><aside id="plan" className="dossier-sidebar">
      <section className="plan-visit"><p className="section-number">Before you go</p><h2>Plan your visit</h2><dl>{[
        { label: "Opening hours", value: visit?.hours ?? site.hours ?? unknown, Icon: Clock },
        { label: "Locality", value: site.locality ?? "Exact locality awaiting confirmation", Icon: MapPin },
        { label: "Region", value: site.region, Icon: MapPin },
        { label: "Entry & cost", value: visit?.cost ?? unknown, Icon: Banknote },
        { label: "Visit length", value: visit?.length ?? unknown, Icon: Clock },
        { label: "Best time", value: visit?.bestTime ?? unknown, Icon: Sun },
        { label: "Visitor availability", value: "Available for tourists. Visitor availability confirmed — any days the site is closed to visitors will be communicated accordingly.", Icon: CalendarCheck },
      ].map(({ label, value, Icon }) => <div key={label}><dt><Icon />{label}</dt><dd>{value}</dd></div>)}</dl></section>
      <section className="dossier-section"><h2>Contact & links</h2><p><Mail />info@nataagambia.com</p><p><Phone />Direct telephone not confirmed yet</p>{site.website.filter(s => s !== "Not available").map(s => <p key={s}>{s}</p>)}</section>
      <section className="dossier-section"><h2>Asset information</h2><dl className="asset-info"><dt>Category</dt><dd>{site.themes.join(" · ")}</dd><dt>Region</dt><dd>{site.region}</dd><dt>Classification</dt><dd>{site.classification}</dd><dt>Permanent NaTAA ID</dt><dd>{site.registryId ?? site.manuscriptId}</dd></dl></section>
    </aside></div>
    <nav className="dossier-neighbours" aria-label="Explore more places">{previous ? <Button asChild variant="outline"><Link to="/sites/$siteId" params={{ siteId: previous.key }}><ArrowLeft />Previous place</Link></Button> : <span />}{next && <Button asChild variant="outline"><Link to="/sites/$siteId" params={{ siteId: next.key }}>Next place<ArrowRight /></Link></Button>}</nav>
    <p className="collection-signoff">Come. Experience. Belong.</p>
  </main></div>;
}