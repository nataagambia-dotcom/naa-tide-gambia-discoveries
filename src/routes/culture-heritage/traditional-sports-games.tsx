import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeFooter } from "@/components/home/HomeFooter";

const title = "Traditional Sports & Indigenous Games | NaTAA Gambia";
const description = "Research leads on the traditional sports, indigenous games and community competitions of The Gambia, from wrestling to river-based competitions.";

export const Route = createFileRoute("/culture-heritage/traditional-sports-games")({ staticData: { sitemap: true },
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title },
    { property: "og:description", content: description }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }] }),
  component: TraditionalSportsGames,
});

const source = "https://traditionalsportsgames.org/news/The-Gambia-Traditional-Sports-&-Games-%E2%80%93-ICTSG-Chapter-%7C-Gambia-TSG-Preservation";

/** Research leads from the ICTSG article; none is a registered experience or a confirmed visitor activity. */
const leads: { name: string; text: string; check: string; art: ReactNode }[] = [
  { name: "Traditional Wrestling",
    text: "ICTSG describes N’dato Wrestling as ceremonial mud wrestling associated with harvest celebrations and community festivals. This description and local terminology require verification.",
    check: "Confirm the indigenous terminology, including Borreh, and whether the article’s description of mud wrestling accurately reflects local practice.",
    art: <><circle cx="19" cy="12" r="5" /><circle cx="45" cy="12" r="5" /><path d="M19 18l9 15-12 12-6 13m18-25 8 25M45 18L36 33l12 12 6 13M36 33l-8 25M19 21l13 7 13-7" /></> },
  { name: "Traditional Stick-Fighting",
    text: "The article associates stick-fighting with Kankurang training and Mandinka initiation traditions.",
    check: "Confirm whether this is recognised as a distinct sport. Consult cultural custodians before documenting sensitive practices.",
    art: <><path d="M12 52L50 10M14 10l38 42" /><circle cx="32" cy="32" r="26" strokeDasharray="2 5" /></> },
  { name: "Traditional River Boat Racing",
    text: "The article describes canoe competitions connected with river navigation, fishing heritage and community festivities.",
    check: "Identify local names, locations, historical origins and whether competitions continue today.",
    art: <><path d="M5 38h54L45 49H19ZM8 55q6-5 12 0t12 0 12 0 12 0M22 35l23-26m-3 3 6 5" /><circle cx="30" cy="16" r="5" /><path d="M30 22l-5 13 13-9" /></> },
];

function TraditionalSportsGames() {
  return <div className="tsg"><SiteHeader />
    <main>
      <section className="tsg-hero"><p className="tsg-eyebrow">LIVING CULTURE · SPORTING HERITAGE</p><h1>Traditional Sports &amp; Indigenous Games</h1><p>Where sport meets culture, identity and tradition.</p></section>
      <div className="tsg-body">
        <p className="tsg-crumb"><Link to="/culture-heritage">Culture &amp; Heritage</Link> / Traditional Sports &amp; Indigenous Games</p>
        <p className="tsg-intro">Discover the traditional sports, indigenous games and community competitions that have brought Gambians together across generations. Explore the living sporting heritage of The Gambia, from wrestling to river-based competitions.</p>
        <h2>Explore our sporting heritage</h2>
        <p>The following research leads were identified in an ICTSG article. Their local names, practices and visitor opportunities require further verification.</p>
        <div className="tsg-grid">{leads.map(lead => <article key={lead.name} className="tsg-card">
          <div className="tsg-art"><svg viewBox="0 0 64 64" aria-hidden="true">{lead.art}</svg></div>
          <div><span className="tsg-tag">Research lead</span><h3>{lead.name}</h3><p>{lead.text}</p>
            <details><summary>Research and verification</summary><p>{lead.check}</p></details></div>
        </article>)}</div>
        <section className="tsg-panel"><h2>Keeping our sporting heritage alive</h2>
          <p>Traditional games connect generations, strengthen community identity and encourage physical activity. NaTAA seeks to document their local names, rules, histories and cultural significance with the participation and consent of knowledge holders.</p>
          <p>Documentation does not imply that a practice is open to visitors or individually recognised by UNESCO.</p></section>
        <p><Link to="/contact" className="tsg-btn">Suggest a traditional game</Link></p>
        <section className="tsg-quote"><span aria-hidden="true">“</span>
          <blockquote>When a sport disappears, it is like a language no longer spoken - its stories, values, and lessons risk being lost forever. When we revive a game, we revive a culture.</blockquote>
          <p><strong>Khalil Ahmed Khan</strong><br />President, ICTSG</p></section>
        <section className="tsg-sources"><h2>Research &amp; sources</h2>
          <p>International Council of Traditional Sports and Games (ICTSG): <a href={source} target="_blank" rel="noopener noreferrer">The Gambia Traditional Sports &amp; Games – ICTSG Chapter</a>. Published 15 June 2025, ICTSG Editorial. The article has been consulted directly; its cultural claims still require local verification.</p></section>
      </div>
    </main>
    <HomeFooter /></div>;
}
