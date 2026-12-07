import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, Compass, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { DiscoverGambia } from "@/components/discover/DiscoverGambia";
import { HomeHappening } from "@/components/happening/HomeHappening";
import { HomeMoreThanMap } from "@/components/home/HomeMoreThanMap";
import { HomeWhenToGo } from "@/components/home/HomeWhenToGo";
import { HomeOffSeason } from "@/components/home/HomeOffSeason";
import { HomeSustainableChefs } from "@/components/home/HomeSustainableChefs";
import { GambiaWeather, HomeWelcome, HomeEssentials, HomeStory, HomeRecommendations, HomeResponsibleTravel, HomeRegenerative, HomeTicker } from "@/components/home/HomeSections";
import { NearMe } from "@/components/home/NearMe";
import { HomeTravelNews } from "@/components/home/HomeTravelNews";
import { ExploreOpening } from "@/components/home/ExploreOpening";
import { Button } from "@/components/ui/button";
import { ImageCredits } from "@/components/ImageCredits";
import { HomeExperienceCollage } from "@/components/home/HomeExperienceCollage";
import { HomeNewsletter, HomeSocialGallery, HomeSupport } from "@/components/home/HomeClosingSections";
import { HomeFooter } from "@/components/home/HomeFooter";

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

function Index() {
  return (
    <div id="top" className="home-page min-h-screen bg-card">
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
        <HomeExperienceCollage />
        <HomeMoreThanMap />
        <DiscoverGambia />
        <HomeRecommendations />
        <HomeStory />
        <HomeResponsibleTravel />
        <HomeSustainableChefs />
        <HomeRegenerative />
        <HomeWhenToGo />
        <HomeOffSeason />
        <HomeHappening />
        <HomeEssentials />
        <section className="home-nearby" aria-label="Explore nearby">
          <div><Compass aria-hidden /><h2>Explore nearby</h2></div>
          <NearMe />
        </section>
        <GambiaWeather />
        <HomeTravelNews />
        <HomeNewsletter />
        <HomeSocialGallery />
        <HomeSupport />
      </main>

      <ImageCredits entries={stats.map(s => ({ label: s.alt, source: s.source, credit: "Original photograph and licence details at source" }))} />
      <HomeTicker />
      <HomeFooter />
    </div>
  );
}
