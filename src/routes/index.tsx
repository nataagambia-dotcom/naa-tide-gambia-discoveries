import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, Compass, Landmark, Sparkles, HeartHandshake, Mountain, BookOpen, Plane } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { DiscoverGambia } from "@/components/discover/DiscoverGambia";
import riverVideo from "@/assets/home/river-gambia-aerial.mp4.asset.json";
import { HomeHappening } from "@/components/happening/HomeHappening";
import { HomeMoreThanMap } from "@/components/home/HomeMoreThanMap";
import { HomeWhenToGo } from "@/components/home/HomeWhenToGo";
import { GambiaWeather, HomeWelcome, HomeEssentials, HomeStory, HomeRecommendations, HomeResponsibleTravel, HomeRegenerative, HomeTicker, HomeFooter } from "@/components/home/HomeSections";
import { NearMe } from "@/components/home/NearMe";
import { HomeNewsTicker } from "@/components/home/HomeNewsTicker";
import { RiverOpening } from "@/components/discover/RiverOpening";
import { HomeSignatureHeritage } from "@/components/home/HomeSignatureHeritage";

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
  { top: "200+ Sites", label: "Verified", tone: "is-gold", to: "/tourism-sites", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Gambia_banjul_arch22.JPG/1280px-Gambia_banjul_arch22.JPG", alt: "Arch 22, Banjul" },
  { top: "600+ Birds", label: "Species", tone: "is-green", to: "/things-to-do", img: "/things-to-do/birdwatching.jpg", alt: "Gambian bird" },
  { top: "130+", label: "Immersive Experiences", tone: "is-red", to: "/experience", img: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Domoda.jpg", alt: "Domoda, Gambian food" },
  { top: "30+", label: "Living Culture", tone: "is-blue", to: "/culture-heritage", img: "https://upload.wikimedia.org/wikipedia/commons/3/38/Kankurang_Masquerade_from_Gambia.jpg", alt: "Kankurang masquerade" },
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
        <figure className="relative">
          <div className="home-opening relative overflow-hidden">
            <RiverOpening video={{ url: riverVideo.url }} />
            <div className="home-opening-shade pointer-events-none absolute inset-0" />
            <div className="home-opening-inner relative">
              <h1 className="home-title font-display"><span className="home-kicker">Your Gateway to</span>Explore <em>The Gambia</em></h1>
              <HomeSearch />
              <NearMe />
              <div className="home-stats">
                {stats.map(s => <Link key={s.top} to={s.to} className={`home-stat ${s.tone}`}><img src={s.img} alt={s.alt} loading="lazy" /><span><small>{s.top}</small><strong>{s.label}</strong></span></Link>)}
              </div>
            </div>
            <a href="#welcome" className="home-scroll-cue" aria-label="Scroll to welcome"><span>Scroll</span><ChevronDown className="size-7" aria-hidden /></a>
          </div>
          <figcaption className="px-5 py-1.5 text-right text-[11px] text-muted-foreground">Video: Aerial view of a river in The Gambia by K via Pexels (Pexels licence) · Small photos: Arch 22 by Atamari, Domoda and Kankurang via Wikimedia Commons (CC BY-SA)</figcaption>
        </figure>

        <HomeWelcome />
        <GambiaWeather />
        <HomeStory />
        <HomeSignatureHeritage />
        <DiscoverGambia />
        <HomeEssentials />
        <HomeRecommendations />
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

      <HomeNewsTicker />
      <HomeTicker />
      <HomeFooter />
    </div>
  );
}
