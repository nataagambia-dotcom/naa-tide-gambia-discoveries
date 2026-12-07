import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeFooter } from "@/components/home/HomeFooter";
import { SeasonCarousel } from "@/components/home/HomeOffSeason";
import { ImageCredits } from "@/components/ImageCredits";
import { seasons, whyGreen, offSeasonFaq, offSeasonCredit } from "@/lib/off-season";
import canoe from "@/assets/home/marakissa-canoe.webp.asset.json";

export const Route = createFileRoute("/off-season")({
  head: () => ({ meta: [
    { title: "Off Season in The Gambia — The Green Season | NaTAA Gambia" },
    { name: "description", content: "Two seasons, one extraordinary destination. Discover The Gambia's Green Season (June–October): lush landscapes, fewer visitors and better value." },
    { property: "og:title", content: "Off Season in The Gambia | NaTAA Gambia" },
    { property: "og:description", content: "The seasons change. The magic remains." },
  ] }),
  component: OffSeasonPage,
});

function OffSeasonPage() {
  return <div className="min-h-screen bg-card">
    <SiteHeader />
    <main className="offs-page">
      <header className="offs-hero" style={{ backgroundImage: `url(${canoe.url})` }}>
        <div>
          <p className="offs-eyebrow">NaTAA Gambia · All Year Round</p>
          <h1 className="font-display">The Seasons Change.<br /><em>The Magic Remains.</em></h1>
          <p>Come for the winter sunshine. Fall in love with the summer greenery. Return for the experiences you have yet to discover.</p>
          <a href="#seasons" className="offs-hero-btn">Explore the seasons <ArrowRight aria-hidden /></a>
        </div>
      </header>

      <section id="seasons" className="offs-block">
        <p className="hw-kicker">A destination for every season</p>
        <h2 className="font-display">Two seasons. One extraordinary destination.</h2>
        <p className="offs-lead">The Gambia has two tropical seasons, not four. Discover how they fit your holiday calendar.</p>
        <div className="offs-compare">
          {seasons.slice().reverse().map(s => <article key={s.id} data-season={s.id}>
            <small>{s.tag}</small><h3 className="font-display">{s.name}</h3><b>{s.months}</b>
            <p>{s.summary}</p>
            <ul>{s.points.map(p => <li key={p}><Check aria-hidden />{p}</li>)}</ul>
          </article>)}
        </div>
        <p className="offs-note"><strong>Good to know:</strong> the traditional tourism season generally runs October–April; May–September is the quieter period. The climatic dry season is November–May and the rainy Green Season is June–October.</p>
      </section>

      <section className="offs-block offs-tint">
        <p className="hw-kicker">The Green Season · A reason to return</p>
        <h2 className="font-display">Why the Green Season might be the best time to visit</h2>
        <p className="offs-lead">For years, many believed tourism in The Gambia stopped when the rains arrived. NaTAA Gambia is here to change that story.</p>
        <ol className="offs-why">{whyGreen.map((w, i) => <li key={w.title}><span>{String(i + 1).padStart(2, "0")}</span><h3 className="font-display">{w.title}</h3><p>{w.text}</p></li>)}</ol>
      </section>

      <section className="offs-block">
        <p className="hw-kicker">What you can experience</p>
        <h2 className="font-display">The rains do not stop discovery. They change it.</h2>
        <SeasonCarousel />
      </section>

      <section className="offs-diaspora">
        <p className="offs-eyebrow">For Gambians at home and abroad</p>
        <h2 className="font-display">Your summer. Your homeland. Your next adventure.</h2>
        <p>Gather your friends, take your children on an adventure, plan a corporate retreat or journey from Banjul to Koina. Rediscover the country you love, one extraordinary experience at a time.</p>
        <strong>Be a tourist in your own country.</strong>
      </section>

      <section className="offs-block">
        <h2 className="font-display">Good to know before you go</h2>
        <div className="offs-faq">{offSeasonFaq.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
        <div className="offs-final">
          <p className="font-display">365 days. Endless possibilities.<br />There is no off-season for discovery.</p>
          <Link to="/let-us-choose" className="offs-hero-btn">Start exploring with NaTAA <ArrowRight aria-hidden /></Link>
        </div>
        <p className="offs-sources">Climate reference: Government of The Gambia · Tourism season: Policy Framework Diagnostic Report 2024. Confirm seasonal access and operating arrangements before travelling.</p>
      </section>
      <ImageCredits entries={[{ label: "Off-season imagery", credit: offSeasonCredit }]} />
    </main>
    <HomeFooter />
  </div>;
}
