import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Compass, BookOpen, MapPin, Landmark, Sparkles, Route, ArrowRight } from "lucide-react";

const photo = {
  url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Kunta_Kinteh_Island_seen_from_Albadar_beach.jpg/1280px-Kunta_Kinteh_Island_seen_from_Albadar_beach.jpg",
  credit: "Photo: Kenneth Aitchison / Wikimedia Commons (CC BY-SA 4.0)",
  source: "https://commons.wikimedia.org/wiki/File:Kunta_Kinteh_Island_seen_from_Albadar_beach.jpg",
};

const pillars = [
  { icon: Compass, title: "Discover", text: "Places across every region, from celebrated landmarks to quiet local treasures.", to: "/tourism-sites" },
  { icon: BookOpen, title: "Uncover the story", text: "The history, people and heritage behind each place, told with care and verified sources.", to: "/stories" },
  { icon: MapPin, title: "Easily Locate & Explore", text: "Exact positions, maps and directions to guide you from one place to the next.", to: "/map" },
  { icon: Landmark, title: "Understand Significance", text: "Why a place matters — culturally, historically and to the communities who keep it alive.", to: "/culture-heritage" },
  { icon: Sparkles, title: "Experience it", text: "Living traditions, flavours and encounters that turn a visit into a memory.", to: "/experience" },
  { icon: Route, title: "Journey Beyond the Familiar", text: "Hidden gems, uncharted corners and journeys far from the familiar tourist trail.", to: "/beyond" },
] as const;

export function HomeMoreThanMap() {
  const [active, setActive] = useState(0);
  const p = pillars[active] ?? pillars[0];
  return (
    <section className="relative isolate overflow-hidden py-20 text-primary-foreground" aria-labelledby="more-than-map">
      <img src={photo.url} alt="Kunta Kinteh Island seen from Albadar beach" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-foreground/95 via-foreground/80 to-foreground/50" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "var(--gold)" }}>THE NaTAA EXPERIENCE</p>
          <h2 id="more-than-map" className="mt-3 font-display text-4xl italic md:text-6xl">Discover The Gambia in All Its Dimensions.</h2>
          <p className="mt-5 text-lg opacity-90">Every place has an identity, a story and a significance. NaTAA brings these together through the structured documentation, classification and presentation of The Gambia's heritage, landmarks, natural treasures and authentic experiences.</p>
          <div className="mt-8 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-6 backdrop-blur-md transition" aria-live="polite">
            <p.icon className="h-8 w-8" />
            <h3 className="mt-3 font-display text-2xl">{p.title}</h3>
            <p className="mt-2 opacity-90">{p.text}</p>
            <Link to={p.to} className="mt-4 inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline">Explore <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
        <ul className="grid content-center gap-3 sm:grid-cols-2">
          {pillars.map((it, i) => (
            <li key={it.title}>
              <button type="button" onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} aria-pressed={i === active}
                style={i === active ? { backgroundColor: "var(--gold)", color: "var(--brand-navy)", borderColor: "var(--gold)" } : undefined}
                className={`flex w-full items-center gap-4 rounded-xl border px-5 py-4 text-left transition duration-300 ${i === active ? "border-accent bg-accent text-primary shadow-xl" : "border-primary-foreground/20 bg-primary-foreground/5 hover:bg-primary-foreground/15"}`}>
                <span className="text-xs font-bold opacity-60">0{i + 1}</span>
                <it.icon className="h-5 w-5 shrink-0" />
                <span className="font-semibold">{it.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <a href={photo.source} target="_blank" rel="noreferrer" className="absolute bottom-2 right-4 text-[10px] opacity-70 hover:underline">{photo.credit}</a>
    </section>
  );
}
