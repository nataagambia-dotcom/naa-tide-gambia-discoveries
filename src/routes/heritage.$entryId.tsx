import { createFileRoute, Link, notFound, useLocation } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, MapPin, Quote, ScrollText, Share2 } from "lucide-react";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { HeritagePhoto } from "@/components/culture/HeritagePhoto";
import {
  collectionColour, experienceHeading, findCollection, findRecord, recordNeighbours,
} from "@/lib/culture";

export const Route = createFileRoute("/heritage/$entryId")({ staticData: { sitemap: true },
  head: ({ params }) => {
    const record = findRecord(params.entryId);
    const collection = record ? findCollection(record.collection) : undefined;
    const title = record ? `${record.title} | NaTAA Gambia` : "Heritage record unavailable | NaTAA Gambia";
    const description = record?.description ?? "This heritage record could not be found in the NaTAA Gambia collection.";
    const photo = record?.photos[0]?.url;
    return { meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(photo?.startsWith("https://") ? [{ property: "og:image", content: photo }, { name: "twitter:image", content: photo }] : []),
    ] };
  },
  component: HeritageDossier,
});

function Section({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section className="dossier-section">
      <p className="section-number">{eyebrow}</p>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function HeritageDossier() {
  const { state } = useLocation();
  const { entryId } = Route.useParams();
  const record = findRecord(entryId);
  const [shareStatus, setShareStatus] = useState("");
  if (!record) throw notFound();
  const collection = findCollection(record.collection);
  if (!collection) throw notFound();
  const { previous, next } = recordNeighbours(record.collection, record.entryId);

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: record.title, url: window.location.href });
      else { await navigator.clipboard.writeText(window.location.href); setShareStatus("Link copied"); }
    } catch { setShareStatus("Use your browser’s address bar to copy this page’s link."); }
  };

  return (
    <div className="min-h-screen dossier-page culture-dossier" style={{ borderTopColor: collectionColour(collection.slug) }}>
      <SiteHeader />
      <main className="tourism-main dossier-main">
        <Link to="/culture-heritage/$collection" params={{ collection: collection.slug }} search={state.cultureCollectionReturn ?? {}} state={state} className="editorial-back"><ArrowLeft />Back to {collection.name}</Link>

        <header className="dossier-heading">
          <p className="section-number">{collection.name}</p>
          <div className="dossier-registry">
            <span className="heritage-id">{record.entryId}</span>
            {record.reference && <span>National register {record.reference}</span>}
          </div>
          <h1>{record.title}</h1>
          {record.subtitle && <p className="dossier-subtitle">{record.subtitle}</p>}
          {record.location && <p className="dossier-location"><MapPin />{record.location}</p>}
          <div className="dossier-actions">
            <Button variant="ghost" onClick={() => void share()}><Share2 />Share this record</Button>
            <span role="status">{shareStatus}</span>
          </div>
        </header>

        <div className="dossier-gallery">
          {(record.photos.length ? record.photos.slice(0, 3) : [undefined, undefined, undefined]).map((photo, index) => (
            <HeritagePhoto key={index} photo={photo} title={record.title} priority={index === 0} />
          ))}
        </div>
        {record.photos.length > 0 && <p className="editorial-note">Photographs are researched documentary candidates. Check the file page for identity, photographer, licence and consent before reuse.</p>}

        <div className="dossier-layout">
          <div className="dossier-editorial">
            <Section eyebrow="Every Place Has a Story" title="Discover the story">
              <p className="editorial-narrative">{record.description}</p>
            </Section>

            {record.historyAndContext && (
              <Section eyebrow="Background" title="History, origins &amp; context">
                <p className="editorial-narrative">{record.historyAndContext}</p>
              </Section>
            )}

            {record.livingHeritage && (
              <Section eyebrow="Living heritage" title="Living traditions &amp; cultural detail">
                <p className="editorial-narrative">{record.livingHeritage}</p>
              </Section>
            )}

            {record.visitorExperience && (
              <Section eyebrow="For visitors" title={experienceHeading(collection.slug)}>
                <div className="visitor-experience"><Quote /><p>{record.visitorExperience}</p></div>
              </Section>
            )}

            <section className="dossier-section story-close">
              <div className="closer-look"><BookOpen /><h3>{record.title} — a closer look</h3><p>{record.description}</p></div>
            </section>

            <section className="dossier-section sources-section">
              <p className="section-number">Learn more</p>
              <h2>Sources &amp; further reading</h2>
              {record.sources.length ? (
                <ul className="source-list">{record.sources.map(source => (
                  <li key={source}><a href={source} target="_blank" rel="noopener noreferrer">{source}<ArrowRight /></a></li>
                ))}</ul>
              ) : <p className="editorial-note">No record-specific published source has yet been verified.</p>}
              <p className="editorial-note"><ScrollText />Record: {record.entryId} · Research status: {record.researchStatus} · Photography: {record.photos.length ? "Check the source page and licence before reuse." : "No verified subject photograph attached."}</p>
            </section>
          </div>

          <aside className="dossier-sidebar">
            <section className="plan-visit">
              <p className="section-number">At a glance</p>
              <h2>Record information</h2>
              <dl>
                <div><dt>Permanent NaTAA ID</dt><dd>{record.entryId}</dd></div>
                <div><dt>Collection</dt><dd>{collection.name}</dd></div>
                <div><dt>Documented location</dt><dd>{record.location || "Awaiting confirmation"}</dd></div>
                <div><dt>Topic pathway</dt><dd>{record.topic || "Awaiting assignment"}</dd></div>
                {record.reference && <div><dt>National register</dt><dd>{record.reference}</dd></div>}
                <div><dt>Research status</dt><dd>{record.researchStatus}</dd></div>
              </dl>
            </section>
            <section className="dossier-section">
              <h2>Explore this collection</h2>
              <p><Link to="/culture-heritage/$collection" params={{ collection: collection.slug }}>{collection.name} · {collection.subtitle}</Link></p>
            </section>
          </aside>
        </div>

        <nav className="dossier-neighbours" aria-label="Explore more heritage records">
          {previous ? <Button asChild variant="outline"><Link to="/heritage/$entryId" params={{ entryId: previous.entryId }} state={state}><ArrowLeft />{previous.title}</Link></Button> : <span />}
          {next && <Button asChild variant="outline"><Link to="/heritage/$entryId" params={{ entryId: next.entryId }} state={state}>{next.title}<ArrowRight /></Link></Button>}
        </nav>

        <p className="collection-signoff">Come. Experience. Belong.</p>
      </main>
    </div>
  );
}
