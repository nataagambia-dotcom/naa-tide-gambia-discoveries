import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, Mountain, Ruler, ScanLine } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { CardLabels } from "@/components/tourism/CardLabels";
import { SitePhoto } from "@/components/tourism/SitePhoto";
import { FurtherReadingSection } from "@/components/tourism/FurtherReading";
import { findSite, type TourismSite } from "@/lib/tourism";
import { highpointReadings, redRockReading } from "@/lib/further-reading";

const roofKeys = ["NATAA-ID-D016", "NATAA-ID-G114", "NATAA-ID-G115", "NATAA-ID-G116", "NATAA-ID-G117"];
export const roofSites = roofKeys.map(key => findSite(key)).filter((site): site is TourismSite => !!site);
const heroSite = findSite("NATAA-ID-D016");
const heroPhoto = heroSite?.photos[0];

export const Route = createFileRoute("/wonders/roofs-of-the-gambia")({
  head: () => ({
    meta: [
      { title: "The Roofs of The Gambia — Hills & National Highpoint | NaTAA Gambia" },
      { name: "description", content: "Discover Sare Firasu, Sare Doulde, Sare Bala, Sare Bissou and the mystery of Red Rock: the low hills that shape The Gambia’s geographical story." },
      { property: "og:title", content: "The Roofs of The Gambia | NaTAA Gambia" },
      { property: "og:description", content: "No soaring mountain ranges—just low hills, big skies and a remarkable national highpoint story." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(heroPhoto?.url.startsWith("https://") ? [{ property: "og:image", content: heroPhoto.url }, { name: "twitter:image", content: heroPhoto.url }] : []),
    ],
  }),
  component: RoofsPage,
});

function RoofsPage() {
  return <div className="signature-page roofs-page"><SiteHeader /><main>
    {heroPhoto && <figure className="wonders-cover roofs-cover">
      <div className="wonders-hero roofs-hero"><img src={heroPhoto.url} alt={heroPhoto.alt} width={1280} height={853} fetchPriority="high" className="wonders-hero-image" />
        <header className="wonders-hero-copy"><Link to="/wonders-of-the-gambia" className="wonders-breadcrumb"><ArrowLeft />Wonders of The Gambia</Link><p className="wonders-kicker">Low hills. Big skies. Extraordinary stories.</p><h1>The Roofs of<br />The Gambia</h1><p className="wonders-tagline">From the nation’s measured highpoint to the enduring mystery of Red Rock.</p><Button asChild className="signature-cta"><a href="#hill-profiles">Meet the hills <ArrowRight /></a></Button></header>
      </div><figcaption><a href={heroPhoto.source} target="_blank" rel="noopener noreferrer">{heroPhoto.credit}</a></figcaption>
    </figure>}

    <section className="wonders-intro roofs-intro" aria-labelledby="roofs-intro-title"><div><p className="signature-eyebrow">A different kind of summit</p><h2 id="roofs-intro-title">No towering ranges.<br />A landscape all its own.</h2></div><div><p>The Gambia does not have soaring mountain ranges. Its river floodplain is flanked by low laterite hills and gentle sandstone uplands—subtle rises that reward curiosity rather than mountaineering.</p><p>With a national highpoint of just 50.905 metres, The Gambia has one of Africa’s lowest national summits. It is <strong>not</strong> the world’s flattest country: island nations including the Maldives and Tuvalu have lower elevation ranges. Here, the wonder lies in what patient surveying can reveal in an apparently level landscape.</p><p className="wonders-intro-signoff">Come for the view. Leave with a new understanding of the land.</p></div></section>

    <section className="roof-facts" aria-label="The science behind the national highpoint"><article><Ruler aria-hidden="true" /><strong>50.905 m</strong><span>Highest measured natural point</span></article><article><ScanLine aria-hidden="true" /><strong>18 Dec 2021</strong><span>Ground survey at Sare Firasu</span></article><article><CheckCircle2 aria-hidden="true" /><strong>2025</strong><span>Peer-reviewed findings published</span></article></section>

    <section id="hill-profiles" className="signature-collection roof-collection mx-auto max-w-7xl" aria-labelledby="hill-profiles-title"><div className="signature-section-heading"><p className="signature-eyebrow">Five geographical landmarks</p><h2 id="hill-profiles-title">Meet The Gambia’s hills</h2><p>Each profile distinguishes documented measurements from working references, historical reports and questions still open to research.</p></div><div className="roof-grid">{roofSites.map((site, index) => <article className="roof-card" key={site.key}>
      <Link to="/sites/$siteId" params={{ siteId: site.key }} className="roof-card-media" aria-label={`Discover ${site.title}`}><SitePhoto title={site.title} creditLinked={false} {...(site.photos[0] ? { photo: site.photos[0] } : {})} /><CardLabels site={site} {...(site.categoryLabel ? { label: site.categoryLabel } : {})} /></Link>
      <div className="roof-card-body"><p className="wonders-number">{String(index + 1).padStart(2, "0")} · {site.registryId}</p><h3>{site.title}</h3><p className="roof-kind"><Mountain aria-hidden="true" />{site.categoryLabel}</p><p>{site.description}</p><Button asChild variant="ghost" className="signature-text-link"><Link to="/sites/$siteId" params={{ siteId: site.key }}>Open full profile <ArrowRight /></Link></Button></div>
    </article>)}</div></section>

    <section className="roof-research-note"><div><p className="signature-eyebrow">Read the landscape carefully</p><h2>A highpoint is a measurement.<br />A place is a story.</h2></div><div><p>Sare Firasu’s elevation and coordinates are supported by modern survey research. The working elevations and exact survey references for Sare Doulde, Sare Bala and Sare Bissou are not presented as confirmed figures.</p><p>Red Rock’s reported 53 metres belongs to an older geographical account. Its suspected location near Nyakoi Madina remains a historical and journalistic investigation—not a replacement for the measured national highpoint.</p></div></section>

    <div className="roof-reading"><FurtherReadingSection readings={[highpointReadings[0]!, highpointReadings[1]!, redRockReading]} sources={["Gilbertson & Gilbertson (2025), peer-reviewed national-highpoint research", "Country Highpoints (2022; updated 2026), original expedition report", "The Alkamba Times (2022), Red Rock newspaper investigation"]} /></div>
    <div className="roof-back"><Button asChild variant="outline"><Link to="/wonders-of-the-gambia"><ArrowLeft />Back to all Wonders</Link></Button></div>
  </main></div>;
}
