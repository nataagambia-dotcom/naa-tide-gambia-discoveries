import { createFileRoute, Link } from "@tanstack/react-router";
import { tourismSites } from "@/lib/tourism";
import { Button } from "@/components/ui/button";
import { Compass, Landmark, Sparkles, HeartHandshake, Mountain, BookOpen, Plane } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { DiscoverGambia } from "@/components/discover/DiscoverGambia";
import { RiverOpening } from "@/components/discover/RiverOpening";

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
            <RiverOpening />
            <div className="home-opening-shade pointer-events-none absolute inset-0" />
            <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-5 sm:px-8">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-gold-light">The Smiling Coast of Africa</p>
              <h1 className="max-w-2xl font-display text-4xl leading-tight text-primary-foreground sm:text-6xl">NaTAA Gambia</h1>
              <p className="mt-2 text-xl font-semibold text-primary-foreground sm:text-2xl">Let's Go2 Gambia</p>
              <p className="mt-4 font-display text-xl italic text-gold-light sm:text-2xl">Come. Experience. Belong.</p>
              <p className="mt-5 max-w-xl text-base text-primary-foreground/90 sm:text-lg">Discover the heritage, landscapes, people and stories of The Gambia — all in one place.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="secondary" size="lg"><Link to="/tourism-sites">Explore {tourismSites.length} places</Link></Button>
                <Button asChild variant="visit" size="lg"><Link to="/visit">Visit The Gambia</Link></Button>
              </div>
            </div>
          </div>
          <figcaption className="px-5 py-1.5 text-right text-[11px] text-muted-foreground"><a href="https://commons.wikimedia.org/wiki/File:Amazing_sunset_on_The_Gambia_River_(23786181802).jpg" target="_blank" rel="noreferrer">Photo: Tjeerd Wiersma / Wikimedia Commons · CC BY 2.0</a></figcaption>
        </figure>

        <DiscoverGambia />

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

      <footer className="bg-brand-navy text-primary-foreground">
        <div className="flag-band h-1.5" aria-hidden />
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm sm:flex-row sm:px-8">
          <p className="font-display text-lg">NaTAA Gambia <span className="italic text-gold-light">— Come. Experience. Belong.</span></p>
          <p className="text-primary-foreground/70">© {new Date().getFullYear()} NaTAA Gambia</p>
        </div>
      </footer>
    </div>
  );
}
