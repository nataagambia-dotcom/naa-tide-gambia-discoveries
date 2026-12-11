import { SiteCard } from "@/components/tourism/SiteCard";
import { primaryType } from "@/lib/site-types";
import { tourismSites } from "@/lib/tourism";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, ChevronDown, ExternalLink, Landmark, MapPin, Navigation, ShieldCheck, TreePine } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { CardLabels } from "@/components/tourism/CardLabels";
import { findSite } from "@/lib/tourism";
import { signatureCollections, signaturePhoto, type SignatureChapter, type SignatureCollection, type SignatureItem, type SignaturePhoto } from "@/lib/signature-heritage";

function Photo({ photo, eager = false, collectionImage = false }: { photo: SignaturePhoto; eager?: boolean; collectionImage?: boolean }) {
  return <figure className="signature-photo">
    <img src={photo.url} alt={photo.alt} width={1280} height={850} loading={eager ? "eager" : "lazy"} />
    <figcaption>{collectionImage && <strong>Gambian baobab · Collection image — not a verified portrait of the named tree. </strong>}<a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a></figcaption>
  </figure>;
}

function Chapter({ chapter, flip }: { chapter: SignatureChapter; flip: boolean }) {
  return <section id={chapter.id} className={`signature-chapter ${flip ? "is-flipped" : ""}`}>
    {chapter.photo && <Photo photo={signaturePhoto(chapter.photo)} />}
    <div className="signature-chapter-copy">
      <p className="signature-eyebrow">{chapter.eyebrow}</p>
      <h2>{chapter.title}</h2>
      {chapter.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </div>
  </section>;
}

function ItemAction({ item }: { item: SignatureItem }) {
  if (item.siteKey) return <Link to="/sites/$siteId" params={{ siteId: item.siteKey }} className="signature-text-link">Open the full place profile <ArrowRight aria-hidden /></Link>;
  if (item.beyondId) return <Link to="/beyond/$collection" params={{ collection: "hidden-gems" }} hash={item.beyondId} className="signature-text-link">Discover the quarry story <ArrowRight aria-hidden /></Link>;
  if (item.directorySearch) return <Link to="/tourism-sites" search={{ q: item.directorySearch }} className="signature-text-link">Explore registered stone circles <ArrowRight aria-hidden /></Link>;
  return <a href="#map" className="signature-text-link">Locate this living landmark <MapPin aria-hidden /></a>;
}

function ItemCard({ item, collection }: { item: SignatureItem; collection: SignatureCollection }) {
  const site = item.siteKey ? findSite(item.siteKey) : undefined;
  if (site) return <div className="sa-card-wrap"><SiteCard site={site} label={site.categoryLabel ?? primaryType(site, tourismSites)} /><ItemAction item={item} /></div>;
  return <article className="signature-card">
    <div className="signature-card-media">
      <Photo photo={signaturePhoto(item.photo)} collectionImage={collection.theme === "tree"} />
      <CardLabels label={item.label} />
    </div>
    <div className="signature-card-body">
      <h3>{item.title}</h3>
      <p className="signature-location"><MapPin aria-hidden />{item.location}</p>
      <p>{item.description}</p>
      <ItemAction item={item} />
    </div>
  </article>;
}

function CollectionMap({ collection }: { collection: SignatureCollection }) {
  const mappable = collection.items.filter(item => item.mapQuery);
  const [selectedId, setSelectedId] = useState(mappable[0]?.id ?? "");
  const selected = mappable.find(item => item.id === selectedId) ?? mappable[0];
  if (!selected?.mapQuery) return null;
  const query = selected.mapQuery;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  return <section id={collection.map.id} className="signature-map-section">
    <div className="signature-section-heading">
      <p className="signature-eyebrow">{collection.map.eyebrow}</p>
      <h2>{collection.map.title}</h2>
      <p>{collection.map.intro}</p>
    </div>
    <div className="signature-map-layout">
      <div className="signature-map-choices" role="group" aria-label={`Choose a place for ${collection.map.title}`}>
        {mappable.map((item, index) => <button key={item.id} type="button" aria-pressed={selected.id === item.id} onClick={() => setSelectedId(item.id)}>
          <span>{String(index + 1).padStart(2, "0")}</span><span><strong>{item.title}</strong><small>{item.location}</small></span><MapPin aria-hidden />
        </button>)}
      </div>
      <div className="signature-map-frame">
        <iframe key={selected.id} title={`Map search for ${selected.title}`} src={`https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=13&output=embed`} width="100%" height="430" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
        <div><strong>{selected.title}</strong><a href={mapsUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps <ExternalLink aria-hidden /></a></div>
      </div>
    </div>
    <p className="signature-map-note"><Navigation aria-hidden />{collection.map.note}</p>
  </section>;
}

export function SignatureHeritagePage({ collection }: { collection: SignatureCollection }) {
  const hero = signaturePhoto(collection.heroPhoto);
  const other = signatureCollections.find(item => item.slug !== collection.slug);
  const Icon = collection.theme === "tree" ? TreePine : Landmark;
  const parent = collection.theme === "tree"
    ? { path: "/tourism-sites" as const, label: "Explore The Gambia" }
    : { path: "/culture-heritage" as const, label: "Culture & Heritage" };
  const navigation = [collection.opening, ...collection.preItems, { id: collection.itemsId, nav: collection.itemsTitle }, ...collection.postItems, collection.map, collection.trail, collection.preservation];
  return <div className={`signature-page signature-${collection.theme}`}>
    <SiteHeader />
    <main>
      <section className="signature-hero">
        <div className="signature-hero-copy">
          <p className="signature-crumb"><Link to={parent.path}>{parent.label}</Link> / {collection.title}</p>
          <p className="signature-eyebrow">{collection.eyebrow}</p>
          <Icon className="signature-hero-icon" aria-hidden />
          <h1>{collection.title}</h1>
          <p className="signature-subtitle">{collection.subtitle}</p>
          <p className="signature-tagline">{collection.tagline}</p>
          <a href={`#${collection.opening.id}`} className="signature-cta">Begin the journey <ChevronDown aria-hidden /></a>
        </div>
        <Photo photo={hero} eager />
      </section>

      <nav className="signature-jump" aria-label={`${collection.title} chapters`}>
        {navigation.map(item => <a key={item.id} href={`#${item.id}`}>{item.nav}</a>)}
      </nav>

      <section id={collection.opening.id} className="signature-opening">
        <p className="signature-eyebrow">{collection.opening.eyebrow}</p>
        <h2>{collection.opening.title}</h2>
        <div>{collection.opening.paragraphs.map((paragraph, index) => <p key={paragraph} className={index === 0 ? "signature-lead" : ""}>{paragraph}</p>)}</div>
      </section>

      {collection.preItems.map((chapter, index) => <Chapter key={chapter.id} chapter={chapter} flip={index % 2 === 1} />)}

      <section id={collection.itemsId} className="signature-collection">
        <div className="signature-section-heading">
          <p className="signature-eyebrow">{collection.itemsEyebrow}</p>
          <h2>{collection.itemsTitle}</h2>
          {collection.itemsIntro.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <aside className="signature-inventory-note"><BookOpen aria-hidden /><p>{collection.itemsNote}</p></aside>
        <div className="signature-card-grid">{collection.items.map(item => <ItemCard key={item.id} item={item} collection={collection} />)}</div>
      </section>

      {collection.postItems.map((chapter, index) => <Chapter key={chapter.id} chapter={chapter} flip={index % 2 === 0} />)}

      <CollectionMap collection={collection} />

      <section id={collection.trail.id} className="signature-trail">
        <div className="signature-section-heading">
          <p className="signature-eyebrow">{collection.trail.eyebrow}</p>
          <h2>{collection.trail.title}</h2>
          <p>{collection.trail.intro}</p>
        </div>
        <ol>{collection.trail.steps.map((step, index) => <li key={step.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
        <Link to="/trip-planner" className="signature-cta">Open your Trip Planner <ArrowRight aria-hidden /></Link>
      </section>

      <section id={collection.preservation.id} className="signature-preservation">
        <div>
          <p className="signature-eyebrow">{collection.preservation.eyebrow}</p>
          <h2>{collection.preservation.title}</h2>
          {collection.preservation.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div><ShieldCheck aria-hidden /><ul>{collection.preservation.points.map(point => <li key={point}>{point}</li>)}</ul></div>
      </section>

      <section className="signature-sources" aria-labelledby={`${collection.slug}-sources`}>
        <p className="signature-eyebrow">Research & further reading</p>
        <h2 id={`${collection.slug}-sources`}>Sources and photographic collections</h2>
        <ul>{collection.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.name}<ExternalLink aria-hidden /></a></li>)}</ul>
      </section>

      <section className="signature-closing">
        <Icon aria-hidden />
        <p>{collection.closing}</p>
        <span>Come. Experience. Belong.</span>
      </section>

      {other && <Link to={other.path} className="signature-next">
        <span><small>Another NaTAA signature collection</small><strong>{other.title}</strong><em>{other.subtitle}</em></span><ArrowRight aria-hidden />
      </Link>}
    </main>
  </div>;
}
