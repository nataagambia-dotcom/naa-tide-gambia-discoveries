import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin, Clock, Banknote, CalendarCheck, Sun, Hourglass, Ticket, Crosshair, GraduationCap, BookOpen, Landmark, Newspaper, PlayCircle, Library, Leaf, Camera, Compass, Sparkles, Eye, X, ChevronRight } from "lucide-react";
import { SocialShareButton } from "@/components/sharing/SocialShareButton";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { ClassificationBadge } from "@/components/tourism/ClassificationBadge";
import { VisitAction } from "@/components/tourism/VisitAction";
import { TripPlannerButton } from "@/components/tourism/TripPlannerButton";
import { PassIndicator } from "@/components/tourism/PassIndicator";
import { IslandDocumentary } from "@/components/tourism/IslandDocumentary";
import { StopsAlongTheWay } from "@/components/tourism/StopsAlongTheWay";
import { readingAge, readingsForSite, sourceUrl, type Reading } from "@/lib/further-reading";
import { nearbyPlaces } from "@/lib/tourism-map";
import { canonicalSiteKey, findSite, tourismSites, hubs, kuntaVisit, mapsUrl, type TourismSite } from "@/lib/tourism";

export const Route = createFileRoute("/sites/$siteId")({ staticData: { sitemap: true },
  beforeLoad: ({ params }) => {
    const siteId = canonicalSiteKey(params.siteId);
    if (siteId !== params.siteId) throw redirect({ to: "/sites/$siteId", params: { siteId }, statusCode: 301 });
  },
  head: ({ params }) => {
    const site = findSite(params.siteId);
    const title = site ? `${site.title} | NaTAA Gambia` : "Place unavailable | NaTAA Gambia";
    const description = site?.description ?? "This place could not be found in the NaTAA Gambia collection.";
    const photo = site?.photos[0]?.url;
    return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }, ...(photo?.startsWith("https://") ? [{ property: "og:image", content: photo }, { name: "twitter:image", content: photo }] : [])] };
  },
  component: SiteDossier,
});

const readingGroups = [
  { id: "reports", label: "Official & institutional", test: /institution|official|report|government/i, Icon: Landmark },
  { id: "books", label: "Books & academic", test: /book|academic|journal|peer|thesis/i, Icon: BookOpen },
  { id: "articles", label: "Articles", test: /news|article|media|web|expedition/i, Icon: Newspaper },
  { id: "video", label: "Video", test: /video|film|documentary|channel/i, Icon: PlayCircle },
] as const;
const readingGroup = (reading: Reading) => readingGroups.find(group => group.test.test(reading.medium)) ?? { id: "background", label: "Background", Icon: Library };
const fmtKm = (km: number) => km < 1 ? `${Math.max(100, Math.round(km * 10) * 100)} m` : `${km.toFixed(km < 10 ? 1 : 0)} km`;
const fmtDrive = (km: number) => { const min = Math.max(1, Math.round((km / 40) * 60)); return min < 60 ? `${min} min` : `${Math.floor(min / 60)} h ${min % 60} min`; };
const highlightIcons = [Compass, Sparkles, Eye];

/** Further reading in the academic panel; filter tabs appear only when the place's own readings span more than one type. */
function SiteResearch({ site }: { site: TourismSite }) {
  const readings = readingsForSite(site);
  const [group, setGroup] = useState("all");
  const present = [...new Map(readings.map(reading => { const g = readingGroup(reading); return [g.id, g.label] as const; }))];
  const shown = readings.filter(reading => group === "all" || readingGroup(reading).id === group);
  return <section id="academic" className="sd-section sd-academic">
    <div className="sd-academic-head"><span className="sd-academic-icon"><GraduationCap aria-hidden="true" /></span><h2>Further reading</h2></div>
    <p className="sd-academic-intro">Continue your research with academic works, institutional records and contemporary reporting related to this place. Additional recommendations are not all sources consulted for this profile.</p>
    {present.length > 1 && <div className="sd-rtabs" role="group" aria-label="Filter further reading">{[["all", "All"] as const, ...present].map(([id, label]) => <button key={id} type="button" className="sd-rtab" aria-pressed={group === id} onClick={() => setGroup(id)}>{label}</button>)}</div>}
    {readings.length ? <div className="sd-resources">{shown.map((reading, index) => { const g = readingGroup(reading); return <article className="sd-res" data-cat={g.id} key={`${reading.citation}-${index}`}>
      <span className="sd-res-icon"><g.Icon aria-hidden="true" /></span>
      <div>{reading.url ? <a href={reading.url} target="_blank" rel="noopener noreferrer">{reading.citation}</a> : <strong>{reading.citation}</strong>}
        <div className="sd-res-meta">{reading.medium}{reading.year ? ` · ${reading.year}` : ""}</div><p>{readingAge(reading.year)}</p></div>
    </article>; })}</div> : <p className="sd-academic-intro">Additional reading is being assembled for this place.</p>}
    {site.sources.length > 0 && <details className="sd-credits"><summary><ChevronRight aria-hidden="true" />Sources consulted for this profile</summary><div className="sd-credits-body">{site.sources.map(source => { const url = sourceUrl(source); return <p key={source}>{url ? <a href={url} target="_blank" rel="noopener noreferrer">{source}</a> : source}</p>; })}</div></details>}
    {site.photos.length > 0 && <details className="sd-credits"><summary><ChevronRight aria-hidden="true" />Photo credits & reuse licences</summary><div className="sd-credits-body">{site.photos.map(photo => <p key={photo.url}><a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.alt}</a> — {photo.credit.replace(/^Photo:\s*/, "")}{photo.licenseUrl && <> · <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">Licence</a></>}</p>)}</div></details>}
  </section>;
}

function SiteDossier() {
  const { siteId } = Route.useParams();
  const site = findSite(siteId);
  const [zoomed, setZoomed] = useState<number | null>(null);
  const [tab, setTab] = useState("story");
  useEffect(() => { setZoomed(null); setTab("story"); }, [siteId]);
  useEffect(() => {
    if (zoomed === null) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setZoomed(null); };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [zoomed]);
  if (!site) return <div><SiteHeader /><main className="tourism-main empty-collection"><h1>Place not found</h1><Button asChild><Link to="/tourism-sites">Back to all places</Link></Button></main></div>;
  const visit = site.number === 105 ? kuntaVisit : null;
  const previous = tourismSites.find(s => s.number === site.number - 1);
  const next = tourismSites.find(s => s.number === site.number + 1);
  const mapQuery = site.coords ? site.coords.join(",") : site.mapQuery ?? `${site.title}, ${site.location}`;
  const highlights = visit?.highlights ?? site.description.split(/(?<=[.!?])\s+/).filter(Boolean).slice(0, 3);
  const unknown = "Not confirmed yet";
  const id = site.registryId ?? site.manuscriptId;
  const photos = site.photos.slice(0, 3);
  const nearby = nearbyPlaces(site.key);
  const tips = visit?.tips ?? [site.visitorNote];
  const tabs = [["story", "Every Place Has a Story"], ["description", "Description"], ["special", "What makes it special"], ["map", "Find the place"], ["academic", "Research & reading"], ...(nearby.length ? [["nearby", "Explore nearby"]] : [])] as [string, string][];
  const zoomedPhoto = zoomed === null ? undefined : photos[zoomed];
  return <div className="min-h-screen dossier-page sd-page"><SiteHeader /><main className="sd-main">
    <nav className="sd-crumb" aria-label="Breadcrumb"><Link to="/tourism-sites"><ArrowLeft aria-hidden="true" />All {tourismSites.length} tourism sites & places</Link><span>/</span><span>{site.region}</span><span>/</span><span>{site.title}</span></nav>
    <div className="sd-identity"><span className="sd-eyebrow">{String(site.number).padStart(3, "0")} · {site.region}</span><ClassificationBadge classification={site.classification} /><span className="sd-pill">{id}</span><PassIndicator included={site.passIncluded} /></div>
    <h1>{site.title}</h1>
    <p className="sd-loc"><MapPin aria-hidden="true" />{site.location}</p>
    {site.heroIntro && <p className="sd-intro">{site.heroIntro}</p>}
    <section className="sd-gallery" data-count={photos.length} aria-label={`Photographs of ${site.title}`}>
      {photos.length ? photos.map((photo, index) => <figure className="sd-photo" key={photo.url}>
        <button type="button" onClick={() => setZoomed(index)} aria-label={`Enlarge photograph: ${photo.alt}`}><img src={photo.url} alt={photo.alt} loading={index === 0 ? "eager" : "lazy"} {...(index === 0 ? { fetchPriority: "high" as const } : {})} width={1200} height={800} /></button>
        <figcaption><span>{photo.alt}</span><a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a></figcaption>
      </figure>) : <div className="sd-photo sd-photo-awaiting"><Camera aria-hidden="true" /><span>{site.title}</span><small>Photograph coming soon</small></div>}
    </section>
    {photos.length > 0 && <p className="sd-gallery-note"><span>Tap any photograph to enlarge.</span><span>Full credits under Research & reading.</span></p>}
    <div className="sd-actions"><VisitAction siteKey={site.key} /><TripPlannerButton siteKey={site.key} /><StopsAlongTheWay key={site.key} site={site} /><SocialShareButton label="Share" card={{ title: site.title, when: `${id} · ${site.classification}`, place: site.location, label: "Discover this place", photoUrl: site.photos[0]?.url, credit: site.photos[0] ? site.photos[0].credit : undefined, attribution: site.photos[0] ? `${site.photos[0].credit} · ${site.photos[0].source}` : undefined, pageUrl: `/sites/${site.key}` }} /><a className="sd-act-primary" href={mapsUrl(site)} target="_blank" rel="noopener noreferrer"><ArrowUpRight aria-hidden="true" />Get directions</a></div>
    <nav className="sd-jump" aria-label="On this page">{tabs.map(([anchor, label], index) => <a key={anchor} href={`#${anchor}`} aria-current={tab === anchor ? "true" : undefined} onClick={() => setTab(anchor)}>{String(index + 1).padStart(2, "0")} · {label}</a>)}</nav>
    <section id="story" className="sd-story"><p className="sd-story-kicker">Every Place Has a Story</p><h2>{site.storyTitle}</h2><p className="sd-story-sub">Discover the Story of This Place</p><p className="sd-story-lead">{site.story}</p></section>
    <div className="sd-layout"><div className="sd-content">
      <section id="description" className="sd-section"><p className="sd-kicker">02 · Description</p><div className="sd-card sd-overview"><h2>Description & significance</h2><p>{site.description}</p>{tips.length === 1 ? <p className="sd-callout">{tips[0]}</p> : <div className="sd-callout"><strong>Tips for your visit</strong><ul>{tips.map(tip => <li key={tip}>{tip}</li>)}</ul></div>}</div>
        {site.storySections?.map(section => <div key={section.title} className="sd-card sd-overview"><h2>{section.title}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}{section.subsections?.map(subsection => <div key={subsection.title}><h3>{subsection.title}</h3>{subsection.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>)}</div>)}
      </section>
      <section id="special" className="sd-section"><p className="sd-kicker">03 · Discover</p><h2 className="sd-title">What makes it special</h2><div className="sd-hl-grid">{highlights.map((highlight, index) => { const photo = photos.length ? photos[index % photos.length] : undefined; const Icon = highlightIcons[index % highlightIcons.length] ?? Compass; return <article className="sd-hl" key={highlight}>{photo && <div className="sd-hl-img"><img src={photo.url} alt="" loading="lazy" width={400} height={240} /></div>}<div className="sd-hl-body"><span className="sd-hl-icon"><Icon aria-hidden="true" /></span><p>{highlight}</p></div></article>; })}</div></section>
      <section id="map" className="sd-section"><div className="sd-find"><Crosshair aria-hidden="true" className="sd-find-cross" /><h2>Find {site.title}</h2><p className="sd-coords">{site.location}{site.coords ? ` · Approx. ${site.coords[0].toFixed(4)}, ${site.coords[1].toFixed(4)}` : ""}</p>
        <div className="sd-map-split"><div className="sd-map-box"><iframe title={`Map showing ${site.title}`} src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=14&output=embed`} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" /></div>
          <div className="sd-card sd-how"><h3>How to get there</h3><p>{visit?.directions ?? site.directions}</p><a className="sd-btn-maps" href={mapsUrl(site)} target="_blank" rel="noopener noreferrer">Open in Google Maps<ArrowUpRight aria-hidden="true" /></a></div></div></div></section>
      <section className="sd-section"><p className="sd-kicker">Travel times</p><h2 className="sd-title">Distance from</h2><div className="sd-dist-grid">{hubs.map((hub, i) => <div className="sd-dist" key={hub}><strong>{hub}</strong><span>{visit?.distances[i] ?? site.distances[i] ?? unknown}</span></div>)}</div><p className="sd-note">Approximate road distance and driving time; ferry and road conditions can change journey times.</p></section>
      <IslandDocumentary siteKey={site.key} />
      <SiteResearch site={site} />
      {nearby.length > 0 && <section id="nearby" className="sd-section"><p className="sd-kicker">{String(tabs.length).padStart(2, "0")} · Continue</p><h2 className="sd-title">Explore nearby</h2><div className="sd-near-grid">{nearby.map(({ site: place, km }) => <article className="sd-near" key={place.key}>
        {place.photos[0] ? <img src={place.photos[0].url} alt={place.photos[0].alt} loading="lazy" width={400} height={240} /> : <div className="sd-near-blank"><Camera aria-hidden="true" /></div>}
        <div className="sd-near-body"><p className="sd-near-tag">{place.themes[0] ?? place.region}</p><h3>{place.title}</h3><p>{km === null ? place.region : `~${fmtKm(km)} · ~${fmtDrive(km)} drive`}</p><Link to="/sites/$siteId" params={{ siteId: place.key }}>Explore<ArrowUpRight aria-hidden="true" /></Link>{place.photos[0] && <small>{place.photos[0].credit}</small>}</div>
      </article>)}</div></section>}
      <div className="sd-guidelines"><h2><Leaf aria-hidden="true" />Responsible Visitor Guidelines</h2><p>Take care of and admire our heritage, respect local customs and culture, keep the surroundings clean, and follow designated paths and guidelines at each attraction. Help preserve its unique character and environment for future generations.</p></div>
    </div><aside id="visit" className="sd-sidebar">
      <div className="sd-card sd-dark"><p className="sd-kicker">Visitor essentials</p><h2>Plan your visit</h2><p>Key details at a glance.</p>{[
        { label: "Opening hours", value: visit?.hours ?? site.hours ?? unknown, Icon: Clock },
        { label: "Entry & cost", value: visit?.cost ?? site.entryCost ?? unknown, Icon: Banknote },
        { label: "Visit length", value: visit?.length ?? site.visitLength ?? unknown, Icon: Hourglass },
        { label: "Best time to visit", value: visit?.bestTime ?? site.bestTime ?? unknown, Icon: Sun },
        { label: "Visitor availability", value: "Available for tourists. Any days the site is closed to visitors will be communicated accordingly.", Icon: CalendarCheck },
        { label: "Location", value: site.locality && site.locality !== site.region ? `${site.locality} · ${site.region}` : site.locality ?? `${site.region} · exact locality awaiting confirmation`, Icon: MapPin },
      ].map(({ label, value, Icon }) => <div className="sd-vrow" key={label}><Icon aria-hidden="true" /><div><strong>{label}</strong><span>{value}</span></div></div>)}
        {site.passIncluded && <div className="sd-access"><Ticket aria-hidden="true" /><span>Access · Included with Discovery Visitor Pass</span></div>}
        <a className="sd-btn-side" href={mapsUrl(site)} target="_blank" rel="noopener noreferrer">Get directions<ArrowUpRight aria-hidden="true" /></a></div>
      <div className="sd-card"><h2>Contact</h2><div className="sd-info"><span>Phone</span><strong>Direct telephone not confirmed yet</strong></div><div className="sd-info"><span>Email</span><strong><a href="mailto:info@nataagambia.com">info@nataagambia.com</a></strong></div>{site.website.filter(s => s !== "Not available").map(s => <div className="sd-info" key={s}><span>Website</span><strong>{s}</strong></div>)}</div>
      <div className="sd-card"><h2>Asset information</h2><div className="sd-info"><span>Category</span><strong>{site.themes.join(" · ")}</strong></div><div className="sd-info"><span>Region</span><strong>{site.region}</strong></div><div className="sd-info"><span>Classification</span><strong>{site.classification}</strong></div><div className="sd-info"><span>Permanent NaTAA ID</span><strong>{id}</strong></div></div>
    </aside></div>
    <nav className="dossier-neighbours" aria-label="Explore more places">{previous ? <Button asChild variant="outline"><Link to="/sites/$siteId" params={{ siteId: previous.key }}><ArrowLeft />Previous place</Link></Button> : <span />}{next && <Button asChild variant="outline"><Link to="/sites/$siteId" params={{ siteId: next.key }}>Next place<ArrowRight /></Link></Button>}</nav>
    <p className="collection-signoff">Come. Experience. Belong.</p>
  </main>
  {zoomedPhoto && <div className="sd-lightbox" role="dialog" aria-modal="true" aria-label="Enlarged photograph" onClick={() => setZoomed(null)}><button type="button" aria-label="Close photograph" onClick={() => setZoomed(null)}><X aria-hidden="true" /></button><figure onClick={event => event.stopPropagation()}><img src={zoomedPhoto.url} alt={zoomedPhoto.alt} /><figcaption>{zoomedPhoto.alt} · <a href={zoomedPhoto.source} target="_blank" rel="noopener noreferrer">{zoomedPhoto.credit}</a></figcaption></figure></div>}
  </div>;
}
