import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, Compass, Landmark, Sparkles, HeartHandshake, Mountain, BookOpen, Plane } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { DiscoverGambia } from "@/components/discover/DiscoverGambia";
import { HomeHappening } from "@/components/happening/HomeHappening";
import { HomeMoreThanMap } from "@/components/home/HomeMoreThanMap";
import { HomeWhenToGo } from "@/components/home/HomeWhenToGo";
import { GambiaWeather, HomeWelcome, HomeEssentials, HomeStory, HomeRecommendations, HomeResponsibleTravel, HomeRegenerative, HomeTicker, HomeFooter } from "@/components/home/HomeSections";
import { NearMe } from "@/components/home/NearMe";
import { HomeNewsTicker } from "@/components/home/HomeNewsTicker";
import { ExploreOpening } from "@/components/home/ExploreOpening";
import { HomeSignatureHeritage } from "@/components/home/HomeSignatureHeritage";
import { Button } from "@/components/ui/button";
import { ImageCredits } from "@/components/ImageCredits";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NaTAA Gambia — Let's Go2 Gambia | Come. Experience. Belong." },
      { name: "description", content: "Discover, understand and experience The Gambia — heritage, culture, nature, stories and travel planning in one place." },
      { property: "og:title", content: "NaTAA Gambia — Let's Go2 Gambia" },
      { property: "og:description", content: "Come. Experience. Belong. The complete guide to The Gambia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const stats = [
  { value: "200+", label: "Tourism sites", tone: "heritage", to: "/tourism-sites", photo: "/things-to-do/neighbourhood-and-town-walks.jpg", alt: "Banjul market", source: "https://commons.wikimedia.org/wiki/File:That%27s_the_Banjul_market_in_the_Gambia.jpg" },
  { value: "130+", label: "Immersive experiences", tone: "experience", to: "/experience", photo: "/things-to-do/water-sports-and-marine-activities.jpg", alt: "Boat excursion in The Gambia", source: "https://commons.wikimedia.org/wiki/File:Boat_for_sportfishing_Gambia.jpg" },
  { value: "30+", label: "Living cultures", tone: "culture", to: "/culture-heritage", photo: "/things-to-do/music,-performing-arts-and-live-shows.jpg", alt: "Gambian musician Jaliba Mamadou", source: "https://commons.wikimedia.org/wiki/File:Jaliba_Mamadou_in_the_Gambia.jpg" },
  { value: "600+", label: "Bird species", tone: "nature", to: "/things-to-do", photo: "/things-to-do/birdwatching.jpg", alt: "Yellow-billed shrike", source: "https://commons.wikimedia.org/wiki/File:Yellow-billed_shrike_%28Corvinella_corvina_corvina%29.jpg" },
] as const;


function HomeSearch() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  return <form role="search" className="home-search" onSubmit={e => { e.preventDefault(); void navigate({ to: "/tourism-sites", search: q.trim() ? { q: q.trim() } : {} }); }}>
    <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search Banjul, birding, UNESCO sites, pirogues..." aria-label="Search The Gambia" />
    <button type="submit">Search</button>
  </form>;
}

const pillars = [
  { icon: Compass, title: "Explore The Gambia", text: "Sites, regions, themes and the tourism map." },
  { icon: Landmark, title: "Culture and Heritage", text: "Eleven ways into Gambian heritage." },
  { icon: Sparkles, title: "Things to Do", text: "From the Atlantic coast to the River Gambia." },
  { icon: HeartHandshake, title: "Experience The Gambia", text: "Traditional, regenerative and Smiling Coast journeys." },
  { icon: Mountain, title: "Gambia Beyond", text: "Hidden gems, green season and nearby escapes." },
  { icon: BookOpen, title: "Stories of The Gambia", text: "Legends, folktales, archives and news." },
  { icon: Plane, title: "Visit The Gambia", text: "Plan your trip — practical travel essentials." },
];

function Index() {
  return (
    <div className="home-page min-h-screen bg-card">
      <SiteHeader />
      <main>
        <ExploreOpening>
            <div className="home-opening-shade pointer-events-none absolute inset-0" />
            <div className="home-opening-inner relative">
              <h1 className="home-title font-display"><span className="home-kicker">Your Gateway to</span>Explore <em>The Gambia</em></h1>
              <div className="home-discovery-tools">
              <Button asChild className="home-recommendations-cta"><Link to="/let-us-choose"><Sparkles />Get recommendations</Link></Button>
              <HomeSearch />
              <section className="nation-highlights" aria-label="Highlights of The Gambia">
                <p className="nation-highlights-intro">One nation. Endless discoveries.</p>
                <div className="nation-highlights-row">
                  {stats.map(s => <figure key={s.value} className="nation-highlight" data-tone={s.tone}>
                    <Link to={s.to} className="nation-highlight-link">
                      <img src={s.photo} alt={s.alt} width={38} height={38} />
                      <strong>{s.value}</strong><span>{s.label}</span>
                    </Link>
                  </figure>)}
                </div>
              </section>
              </div>
            </div>
            <a href="#welcome" className="home-scroll-cue" aria-label="Scroll to welcome"><span>Scroll</span><ChevronDown className="size-7" aria-hidden /></a>
        </ExploreOpening>

        <HomeWelcome />
        <section className="home-nearby" aria-label="Explore nearby">
          <div><Compass aria-hidden /><h2>Explore nearby</h2></div>
          <NearMe />
        </section>
        <HomeRecommendations />
        <GambiaWeather />
        <HomeStory />
        <HomeSignatureHeritage />
        <DiscoverGambia />
        <HomeEssentials />
        <HomeResponsibleTravel />
        <HomeRegenerative />
        <HomeMoreThanMap />
        <HomeWhenToGo />
        <HomeHappening />

        <section id="discover" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-red">Seven ways in</p>
            <h2 className="mt-3 font-display text-3xl text-brand-navy sm:text-4xl">Your gateway to The Gambia</h2>
            <div className="mt-4 h-0.5 w-20 bg-gold" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ icon: Icon, title, text }, i) => (
              <a key={title} href="#" className={`group rounded-xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-elegant ${i === 6 ? "border-brand-red/40" : ""}`}>
                <Icon className={`size-8 ${i < 3 ? "text-brand-blue" : i < 6 ? "text-brand-green" : "text-brand-red"}`} />
                <h3 className="mt-4 font-display text-lg text-brand-navy">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              </a>
            ))}
          </div>
        </section>
      </main>

      <ImageCredits entries={stats.map(s => ({ label: s.alt, source: s.source, credit: "Original photograph and licence details at source" }))} />
      <HomeNewsTicker />
      <HomeTicker />
      <HomeFooter />
    </div>
  );
}
