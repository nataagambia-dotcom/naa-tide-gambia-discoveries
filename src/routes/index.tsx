import { createFileRoute } from "@tanstack/react-router";
import { Compass } from "lucide-react";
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
import { HomeExperienceCollage } from "@/components/home/HomeExperienceCollage";
import { HomeNewsletter, HomeSocialGallery, HomeSupport } from "@/components/home/HomeClosingSections";
import { HomeFooter } from "@/components/home/HomeFooter";
import { HomeBirdParadise, HomeWildEncounters } from "@/components/home/HomeWildDiscovery";
import { HomeDomesticTourism } from "@/components/home/HomeDomesticTourism";
import { HomeSenegambia } from "@/components/home/HomeSenegambia";
import { HomeWestAfrica } from "@/components/home/HomeWestAfrica";
import { HomeDock } from "@/components/home/HomeDock";

export const Route = createFileRoute("/")({ staticData: { sitemap: true },
  validateSearch: (raw: Record<string, unknown>): { month?: number } => {
    const month = Number(raw["month"]);
    return Number.isInteger(month) && month >= 1 && month <= 12 ? { month } : {};
  },
  head: () => ({
    meta: [
      { title: "Your Digital Gateway to Explore The Smiling Coast of Africa" },
      { name: "description", content: "NaTAA Gambia is a comprehensive tourism platform dedicated to documenting and showcasing The Gambia’s diverse attractions, rich cultural heritage, iconic landmarks and authentic experiences to the world like never before." },
      { property: "og:title", content: "Your Digital Gateway to Explore The Smiling Coast of Africa" },
      { property: "og:description", content: "NaTAA Gambia is a comprehensive tourism platform dedicated to documenting and showcasing The Gambia’s diverse attractions, rich cultural heritage, iconic landmarks and authentic experiences to the world like never before." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});



function Index() {
  return (
    <div id="top" className="home-page min-h-screen bg-card">
      <SiteHeader />
      <main>
        <ExploreOpening><HomeDock /></ExploreOpening>

        <HomeWelcome />
        <div className="home-pulse"><GambiaWeather /><HomeNewsTicker /></div>
        <HomeExperienceCollage />
        <DiscoverGambia />
        <HomeDomesticTourism />
        <HomeBirdParadise />
        <HomeSenegambia />
        <HomeWildEncounters />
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

      <HomeTicker />
      <HomeFooter />
    </div>
  );
}
