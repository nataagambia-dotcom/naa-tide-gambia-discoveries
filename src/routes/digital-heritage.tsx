import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeFooter } from "@/components/home/HomeFooter";

const title = "Digital Heritage & Local Knowledge | NaTAA Gambia";
const description = "How NaTAA Gambia documents, digitises and interprets The Gambia’s heritage and local knowledge with consent, attribution and respect for its knowledge holders.";

export const Route = createFileRoute("/digital-heritage")({ staticData: { sitemap: true },
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title },
    { property: "og:description", content: description }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }] }),
  component: DigitalHeritage,
});

/** The owner's seven strands of NaTAA's broader national vision, in the supplied order. */
const strands = [
  ["Tourism Digitalisation", "Strengthening the digital representation, accessibility and visibility of The Gambia’s tourism assets and experiences."],
  ["National Heritage Documentation", "Establishing a comprehensive digital record of the country’s historical, cultural and natural heritage."],
  ["Indigenous Knowledge Preservation", "Documenting traditional knowledge, oral histories, customs and cultural expressions in collaboration with their knowledge holders."],
  ["Cultural and Digital Sovereignty", "Supporting Gambian participation in shaping how the country’s heritage, identity and knowledge are represented in the digital world."],
  ["Local Language Preservation", "Promoting the documentation and appreciation of Gambian languages as important vehicles of cultural identity and knowledge transmission."],
  ["Responsible AI Innovation", "Encouraging the ethical use of artificial intelligence and digital technologies in ways that respect cultural integrity, intellectual property and community rights."],
  ["Intergenerational Knowledge Transfer", "Connecting the knowledge and wisdom of previous generations with the opportunities and technologies of today and tomorrow."],
] as const;

function DigitalHeritage() {
  return <div className="dh"><SiteHeader />
    <main>
      <section className="dh-hero"><div className="dh-wrap"><p className="dh-eyebrow">Digital Heritage &amp; Local Knowledge</p><h1>Preserving Local Knowledge in the Digital Age</h1><p>Our Heritage. Our Knowledge. Our Future.</p></div></section>
      <div className="dh-wrap dh-body">
        <p className="dh-crumb"><Link to="/">NaTAA Gambia</Link> / Digital Heritage &amp; Local Knowledge</p>
        <section className="dh-intro">
          <p>NaTAA Gambia recognises that The Gambia’s cultural heritage, indigenous knowledge, oral histories, languages and traditional expressions constitute an invaluable part of our national identity.</p>
          <p>Through responsible documentation, digitisation and heritage interpretation, NaTAA seeks to preserve this knowledge for present and future generations while respecting the rights, dignity and contributions of its original knowledge holders.</p>
        </section>
        <section>
          <p className="dh-eyebrow">Our broader national vision</p>
          <h2>Beyond Tourism Discovery</h2>
          <p>NaTAA Gambia goes beyond the conventional tourism website, seeking to contribute to a broader national vision through:</p>
          <div className="dh-grid">{strands.map(([name, text], index) => <article key={name} className="dh-tile"><span>{String(index + 1).padStart(2, "0")}</span><h3>{name}</h3><p>{text}</p></article>)}</div>
        </section>
        <section className="dh-green">
          <h2>Responsible Innovation and Community Rights</h2>
          <p>As artificial intelligence and digital technologies increasingly shape how destinations, cultures and communities are represented, NaTAA advocates for responsible innovation founded on meaningful consent, cultural integrity, proper attribution, community participation and fair benefit-sharing.</p>
          <p>Our vision is to contribute to a digital future in which Gambian knowledge is not merely consumed but accurately represented, responsibly preserved and meaningfully valued.</p>
          <p><strong>Technology should serve our heritage, empower our communities and strengthen our cultural identity — not replace, misrepresent or exploit them.</strong></p>
        </section>
        <section className="dh-commit">
          <h2>Our Commitment</h2>
          <p>NaTAA Gambia is not simply about helping the world discover The Gambia. It is also about ensuring that The Gambia actively participates in shaping how its own story, heritage and knowledge are documented, preserved and presented to the world.</p>
        </section>
      </div>
    </main>
    <HomeFooter /></div>;
}
