import { createFileRoute, Link } from "@tanstack/react-router";
import { DiscoverySearch } from "@/components/DiscoverySearch";
import { ChevronDown, Compass, Landmark } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { DiscoverGambia } from "@/components/discover/DiscoverGambia";
import { HomeHappening } from "@/components/happening/HomeHappening";
import { HomeMoreThanMap } from "@/components/home/HomeMoreThanMap";
import { HomeWhenToGo } from "@/components/home/HomeWhenToGo";
import { HomeOffSeason } from "@/components/home/HomeOffSeason";
import { GambiaWeather, HomeWelcome, HomeEssentials, HomeStory, HomeRecommendations, HomeResponsibleTravel, HomeRegenerative, HomeTicker } from "@/components/home/HomeSections";
import { NearMe } from "@/components/home/NearMe";
import { HomeTravelNews } from "@/components/home/HomeTravelNews";
import { HomeNewsTicker } from "@/components/home/HomeNewsTicker";
import { ExploreOpening } from "@/components/home/ExploreOpening";
import { ImageCredits } from "@/components/ImageCredits";
import { HomeExperienceCollage } from "@/components/home/HomeExperienceCollage";
import { HomeNewsletter, HomeSocialGallery, HomeSupport } from "@/components/home/HomeClosingSections";
import { HomeFooter } from "@/components/home/HomeFooter";
import { tourismSites } from "@/lib/tourism";
import { HomeBirdParadise, HomeWildEncounters } from "@/components/home/HomeWildDiscovery";
import { HomeDomesticTourism } from "@/components/home/HomeDomesticTourism";
import { HomeSenegambia } from "@/components/home/HomeSenegambia";
import { HomeWestAfrica } from "@/components/home/HomeWestAfrica";
import { HomeDock } from "@/components/home/HomeDock";
import statSites from "@/assets/menu/culture-historic.jpg.asset.json";
import statExp from "@/assets/menu/exp-cultural.jpg.asset.json";
import statCulture from "@/assets/menu/ttd-culture.jpg.asset.json";

export const Route = createFileRoute("/")({
  validateSearch: (raw: Record<string, unknown>): { month?: number } => {
    const month = Number(raw["month"]);
    return Number.isInteger(month) && month >= 1 && month <= 12 ? { month } : {};
  },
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
  { value: `${Math.floor(tourismSites.length / 10) * 10}+`, label: "Verified Tourism Sites", tone: "heritage", to: "/tourism-sites", photo: statSites.url, alt: "Historic stone fort with cannon", source: "https://commons.wikimedia.org/wiki/File:That%27s_the_Banjul_market_in_the_Gambia.jpg" },
  { value: "130+", label: "Immersive Experiences", tone: "experience", to: "/experience", photo: statExp.url, alt: "Visitor dressed in Gambian attire with local women", source: "https://commons.wikimedia.org/wiki/File:Boat_for_sportfishing_Gambia.jpg" },
  { value: "30+", label: "Living Cultures", tone: "culture", to: "/culture-heritage", photo: statCulture.url, alt: "Gambian drummers and dancers", source: "https://commons.wikimedia.org/wiki/File:Jaliba_Mamadou_in_the_Gambia.jpg" },
  { value: "600+", label: "Bird Species", tone: "nature", to: "/things-to-do", photo: "/things-to-do/birdwatching.jpg", alt: "Yellow-billed shrike", source: "https://commons.wikimedia.org/wiki/File:Yellow-billed_shrike_%28Corvinella_corvina_corvina%29.jpg" },
] as const;


function Index() {
  return (
    <div id="top" className="home-page min-h-screen bg-card">
      <SiteHeader />
      <main>
        <ExploreOpening>
            <div className="home-opening-shade pointer-events-none absolute inset-0" />
            <div className="home-opening-inner hero-v2 relative">
              <div className="hero-v2-copy">
                <h1 className="home-title font-display"><span className="home-kicker">Your Gateway to</span>Explore <em>The Gambia</em></h1>
                <div className="home-discovery-tools">
                  <DiscoverySearch />
                  <section className="nation-highlights" aria-label="Highlights of The Gambia">
                    <p className="nation-highlights-intro">One Nation. Endless Discoveries.</p><span className="nation-highlights-wave" aria-hidden />
                    <div className="nation-highlights-row">
                      {stats.map(s => <figure key={s.value} className="nation-highlight" data-tone={s.tone}>
                        <Link to={s.to} className="nation-highlight-link">
                          <span className="nation-highlight-photo"><img src={s.photo} alt={s.alt} width={38} height={38} /></span>
                          <strong>{s.value}</strong><span>{s.label}</span>
                        </Link>
                      </figure>)}
                      <figure className="nation-highlight" data-tone="unesco"><Link to="/culture-heritage" className="nation-highlight-link"><span className="nation-highlight-photo nation-highlight-symbol"><span className="unesco-mark" aria-hidden><Landmark className="unesco-circle" /><b>UNESCO</b></span></span><strong>3</strong><span>UNESCO<br />Designations</span></Link></figure>
                    </div>
                  </section>
                </div>
              </div>

            </div>
            <HomeDock />
            <a href="#welcome" className="home-scroll-cue" aria-label="Scroll to welcome"><span>Scroll</span><ChevronDown className="size-7" aria-hidden /></a>
        </ExploreOpening>

        <HomeWelcome />
        <div className="home-pulse"><GambiaWeather /><HomeNewsTicker /></div>
        <HomeExperienceCollage />
        <DiscoverGambia />
        <HomeDomesticTourism />
        <HomeBirdParadise />
        <HomeWildEncounters />
        <HomeSenegambia />
        <HomeOffSeason />
        <HomeWestAfrica />
        <HomeHappening />
        <HomeStory />
        <HomeRecommendations />
        <section className="home-impact" aria-label="Travel with purpose in The Gambia">
          <HomeResponsibleTravel />
          <HomeRegenerative />
        </section>
        <HomeWhenToGo />
        <HomeEssentials />
        <section className="home-nearby" aria-label="Explore nearby">
          <div><Compass aria-hidden /><h2>Explore nearby</h2></div>
          <NearMe />
        </section>
        <HomeTravelNews />
        <HomeNewsletter />
        <HomeMoreThanMap />
        <HomeSocialGallery />
        <HomeSupport />
      </main>

      <ImageCredits entries={stats.map(s => ({ label: s.alt, source: s.source, credit: "Original photograph and licence details at source" }))} />
      <HomeTicker />
      <HomeFooter />
    </div>
  );
}
