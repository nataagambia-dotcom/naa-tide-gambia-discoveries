import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, CloudSun, Sun, Cloud, CloudRain, CloudLightning, FileCheck2, HelpCircle, Plane, Route as RouteIcon, User, Heart, Users, PartyPopper, UsersRound, Leaf, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BanjulClock } from "@/components/SiteHeader";
import experience from "@/data/experience.json";
import logo from "@/assets/nataa-logo.png.asset.json";
import { CardLabels } from "@/components/tourism/CardLabels";

/* ---------- Welcome + Banjul weather + travel essentials ---------- */
type Day = { date: string; max: number; min: number; code: number };
type Forecast = { temp: number; code: number; days: Day[] };
function describe(code: number) {
  if (code === 0) return "Clear skies";
  if (code <= 3) return "Partly cloudy";
  if (code <= 48) return "Hazy";
  if (code <= 67 || (code >= 80 && code <= 82)) return "Rain showers";
  if (code >= 95) return "Thunderstorms";
  return "Mild";
}
function WIcon({ code, className }: { code: number; className?: string }) {
  const I = code === 0 ? Sun : code <= 3 ? CloudSun : code <= 48 ? Cloud : code >= 95 ? CloudLightning : code <= 82 ? CloudRain : Cloud;
  return <I className={className} aria-hidden />;
}
export function GambiaWeather() {
  const [f, setF] = useState<Forecast | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    fetch("https://api.open-meteo.com/v1/forecast?latitude=13.4549&longitude=-16.579&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=8&timezone=GMT")
      .then(r => r.json())
      .then(d => setF({ temp: Math.round(d.current.temperature_2m), code: d.current.weather_code,
        days: (d.daily.time as string[]).slice(1, 8).map((t, i) => ({ date: t, code: d.daily.weather_code[i + 1], max: Math.round(d.daily.temperature_2m_max[i + 1]), min: Math.round(d.daily.temperature_2m_min[i + 1]) })) }))
      .catch(() => setFailed(true));
  }, []);
  return <section className="gw" aria-label="Gambia weather" aria-live="polite">
    <div className="gw-now">
      <p className="gw-place">Banjul<br /><span>Weather</span></p>
      <WIcon code={f?.code ?? 1} className="gw-now-icon" />
      <p className="gw-temp"><strong>{f ? `${f.temp}°C` : failed ? "24–32°C" : "…"}</strong><span>{f ? describe(f.code) : failed ? "Warm & sunny" : "Loading"}</span></p>
    </div>
    <ul className="gw-days">
      {(f?.days ?? []).map(d => <li key={d.date}>
        <span className="gw-day">{new Date(d.date + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "long", timeZone: "UTC" })}</span>
        <WIcon code={d.code} className="size-6" />
        <span className="gw-range"><b>{d.max}°C</b> <i>{d.min}°C</i></span>
      </li>)}
    </ul>
  </section>;
}

const essentials = [
  { icon: FileCheck2, title: "Customs & Visas", text: "Entry requirements, what to declare and the etiquette that opens every door.", hash: "s2", img: "/things-to-do/guided-tours,-routes-and-excursions.jpg" },
  { icon: Plane, title: "Getting Here", text: "Flights into Banjul International Airport, cruise calls and overland routes from Senegal.", hash: "s3", img: "/things-to-do/cruise-visitors-and-shore-excursions.jpg" },
  { icon: RouteIcon, title: "Getting Around Gambia", text: "Taxis, ferries, guides and SIM cards — move between coast, river and village with ease.", hash: "s4", img: "/things-to-do/road-trips-and-scenic-routes.jpg" },
  { icon: HelpCircle, title: "FAQ", text: "Currency, tipping, safety, health and the time zone — quick answers before you go.", hash: "s1", img: "/things-to-do/neighbourhood-and-town-walks.jpg" },
];

export function HomeWelcome() {
  return <section id="welcome" className="hw">
    <div className="hw-inner hw-inner-solo">
      <div className="hw-intro">
        <div className="hw-welcome-row"><p className="hw-kicker">Welcome to the Smiling Coast of Africa</p><div className="hw-clock"><BanjulClock /></div></div>
        <h2 className="font-display">Discover The Gambia</h2>
        <p className="hw-lead">Africa's smallest mainland country, with one of its biggest hearts and smiles. A ribbon of land along one of West Africa's great rivers.</p>
        <p>Whether you are looking to experience our tourism products, explore our history and heritage, discover Gambian culture and identity, or experience living traditions, NaTAA brings the diversity of The Gambia's tourism assets together in one place. Find it all here.</p>
        <p className="hw-slogan font-display">Come. Experience. Belong.</p>
      </div>
    </div>
  </section>;
}

export function HomeEssentials() {
  return <section className="hw hw-essentials" aria-labelledby="planning-title">
    <div className="hw-planning-head">
      <p className="hw-kicker">Your journey starts here</p>
      <h2 id="planning-title" className="font-display">Planning a trip to The Gambia?</h2>
      <p>Start with these essentials, then explore the complete <Link to="/visit">Visit The Gambia guide <ArrowRight className="size-4" aria-hidden /></Link> for visas, transport, health, money, accommodation and practical travel advice.</p>
    </div>
    <div className="hw-cards">
      {essentials.map(({ icon: Icon, ...e }) => <Link key={e.title} to="/visit" hash={e.hash} className="hw-card">
        <div className="labelled-media"><img src={e.img} alt="" loading="lazy" /><CardLabels label={e.title} /></div>
        <div className="hw-card-body"><span className="hw-icon"><Icon aria-hidden /></span><h3 className="font-display">{e.title}</h3><p>{e.text}</p><span className="hw-more">Read more <ArrowRight className="size-4" /></span></div>
      </Link>)}
    </div>
    <p className="hw-credit">Photos: Wikimedia Commons contributors, credited on each Things to Do page</p>
  </section>;
}

/* ---------- Come · Taste · Wear · Experience · Belong ---------- */
const story = [
  { word: "Come", caption: "Pass beneath Arch 22 into Banjul — an open-armed welcome on the Smiling Coast.", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Gambia_banjul_arch22.JPG/1280px-Gambia_banjul_arch22.JPG" },
  { word: "Taste", caption: "Benachin, domoda and fresh-grilled fish — eaten together, from one bowl.", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/JOLLOF_RICE_WITH_CHICKEN.jpg/1280px-JOLLOF_RICE_WITH_CHICKEN.jpg" },
  { word: "Wear", caption: "Bold Gambian prints and tailored kaftans — colour you can carry home.", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Jaliba_Mamadou_in_the_Gambia.jpg/1280px-Jaliba_Mamadou_in_the_Gambia.jpg" },
  { word: "Experience", caption: "Drums, chants and sand — watch Gambian wrestling come alive on the beach.", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Gambian_wrestlers_on_the_beach_%2811135266145%29.jpg/1280px-Gambian_wrestlers_on_the_beach_%2811135266145%29.jpg" },
  { word: "Belong", caption: "Sun setting over the Atlantic — and the feeling you've come home.", img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Sunset_on_the_beach_in_The_Gambia_%2823848454151%29.jpg/1280px-Sunset_on_the_beach_in_The_Gambia_%2823848454151%29.jpg" },
];
export function HomeStory() {
  const [active, setActive] = useState(0);
  return <section className="hs" aria-labelledby="hs-title">
    <div className="hs-head">
      <h2 id="hs-title" className="hs-hello font-display">Come and say <em>Nataa Gambia</em></h2>
      <p className="hs-means font-display">“Let's Go to The Gambia”</p>
      <p>Five words. One journey. This is what your days on the Smiling Coast will feel like.</p>
    </div>
    <div className="hs-strip">
      {story.map((s, i) => <button key={s.word} type="button" className={`hs-panel ${active === i ? "is-active" : ""}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} aria-pressed={active === i}>
        <img src={s.img} alt="" loading="lazy" />
        <span className="hs-word font-display">{s.word}</span>
        <span className="hs-caption">{s.caption}</span>
      </button>)}
    </div>
    <p className="hw-credit">Photos via Wikimedia Commons: Arch 22 by Atamari (CC BY-SA 3.0) · Jollof rice by DromoTetteh (CC BY-SA 4.0) · Jaliba Mamadou by Nadielle (CC BY-SA 3.0) · Gambian wrestlers by Gisela Gerson Lohman-Braun (CC BY-SA 2.0) · Beach sunset by Tjeerd Wiersma (CC BY 2.0)</p>
  </section>;
}

/* ---------- Get recommendations ---------- */
const recs = [
  { id: "solo", label: "Solo Traveller", icon: User, intro: "Freedom to wander, and a warm welcome everywhere you go.", picks: ["backpacking", "neighbourhood-and-town-walks", "birdwatching", "hands-on-local-experiences"] },
  { id: "couple", label: "Couple", icon: Heart, intro: "Sunsets on the river, quiet lodges and candlelit beach dinners.", picks: ["romantic-escapes-and-getaways", "cruises-and-boat-trips", "wellness,-spa-and-relaxation", "local-dining-experiences"] },
  { id: "family", label: "Family", icon: Users, intro: "Safe beaches, friendly wildlife and stories children remember.", picks: ["family-friendly-activities", "wildlife-watching", "beaches-and-coastal-leisure", "horse-riding-and-equestrian-activities"] },
  { id: "friends", label: "Friends", icon: PartyPopper, intro: "Live music, water sports and road trips to tell stories about.", picks: ["nightlife-and-after-dark", "water-sports-and-marine-activities", "music,-performing-arts-and-live-shows", "road-trips-and-scenic-routes"] },
  { id: "group", label: "Organised Group", icon: UsersRound, intro: "Guided heritage routes and shared experiences, organised for you.", picks: ["guided-tours,-routes-and-excursions", "spiritual-journey", "shopping,-markets-and-handicrafts", "mice-and-business"] },
];
const pretty = (s: string) => s.replace(/,/g, "").split("-").map(w => w === "and" ? "&" : w.charAt(0).toUpperCase() + w.slice(1)).join(" ").replace("Mice", "MICE");
export function HomeRecommendations() {
  const [tab, setTab] = useState("solo");
  const r = recs.find(x => x.id === tab) ?? recs[0]!;
  return <section className="hr" aria-labelledby="hr-title">
    <p className="hw-kicker">Get recommendations</p>
    <h2 id="hr-title" className="font-display">Who's coming to The Gambia?</h2>
    <div className="hr-tabs" role="tablist">
      {recs.map(({ icon: Icon, ...x }) => <button key={x.id} role="tab" aria-selected={tab === x.id} className={tab === x.id ? "is-active" : ""} onClick={() => setTab(x.id)}><Icon className="size-4" aria-hidden />{x.label}</button>)}
    </div>
    <p className="hr-intro">{r.intro}</p>
    <div className="hr-grid" role="tabpanel">
      {r.picks.map(p => <Link key={p} to="/things-to-do/$collection" params={{ collection: p }} className="hr-card">
        <img src={`/things-to-do/${p}.jpg`} alt="" loading="lazy" /><CardLabels label={pretty(p)} /><span>{pretty(p)}</span>
      </Link>)}
    </div>
    <Link to="/trip-planner" className="hr-cta">Build your trip <ArrowRight className="size-4" /></Link>
  </section>;
}

/* ---------- Ecotourism, sustainable tourism and regenerative travel ---------- */
export function HomeResponsibleTravel() {
  return <section className="hrt" aria-labelledby="hrt-title">
    <div className="hrt-copy">
      <p className="hw-kicker">Nature, care & positive impact</p>
      <h2 id="hrt-title" className="font-display">Discover The Gambia <span>in a new light</span></h2>
      <p className="hrt-intro">Choose the kind of difference you want your journey to make.</p>
      <div className="hrt-links">
        <Link to="/things-to-do/$collection" params={{ collection: "wildlife-watching" }}>
          <span><strong>Ecotourism</strong><small>Activities that connect you to nature</small></span><ArrowRight aria-hidden />
        </Link>
        <Link to="/things-to-do/$collection" params={{ collection: "sustainable-travel" }}>
          <span><strong>Sustainable Tourism</strong><small>Travel lightly and support local communities</small></span><ArrowRight aria-hidden />
        </Link>
        <a href="#regenerative-travel">
          <span><strong>Regenerative Travel</strong><small>Travel that gives back — restore nature and strengthen livelihoods</small></span><ArrowRight aria-hidden />
        </a>
      </div>
    </div>
    <figure className="hrt-photo">
      <img src={experience.regenerative[1]!.photo.url} alt="Gambian women harvesting oysters from the mangroves" loading="lazy" />
      <figcaption>Gambian women oyster harvesters · Photo: Fajola / Wikimedia Commons (CC BY-SA 4.0)</figcaption>
    </figure>
  </section>;
}

/* ---------- Regenerative impact ---------- */
export function HomeRegenerative() {
  const items = experience.regenerative;
  return <section id="regenerative-travel" className="hg" aria-labelledby="hg-title">
    <div className="hg-head">
      <p className="hw-kicker"><Leaf className="inline size-4" aria-hidden /> Regenerative Travel · Travel that gives back</p>
      <h2 id="hg-title" className="font-display">Your visit can make a difference</h2>
      <p>Go beyond reducing your impact. Leave The Gambia better than you found it — plant mangroves, cook with village women, learn from cultural custodians and help create lasting benefits for nature and communities.</p>
    </div>
    <div className="hg-scroll">
      {items.map(c => <Link key={c.slug} to="/experience/regenerative/$category" params={{ category: c.slug }} className="hg-card">
        <div className="labelled-media"><img src={c.photo.url} alt="" loading="lazy" /><CardLabels label="Regenerative Travel" /></div>
        <div><h3 className="font-display">{c.title}</h3><p>{c.tagline}</p><span className="hw-more">Get involved <ArrowRight className="size-4" /></span></div>
      </Link>)}
    </div>
    <p className="hw-credit">Photos: Wikimedia Commons contributors (CC licences), credited on each regenerative page</p>
  </section>;
}

/* ---------- Ticker + footer ---------- */
export function HomeTicker() {
  const [paused, setPaused] = useState(false);
  const words = [
    { label: "#NaTAAGambia", to: "/", style: "ht-brand" },
    { label: "Let's GO2 Gambia", to: "/visit", style: "ht-invite" },
    { label: "Come", to: "/tourism-sites", style: "ht-come" },
    { label: "Taste", to: "/themes/$theme", params: { theme: "food-gastronomy" }, style: "ht-taste" },
    { label: "Wear", to: "/culture-heritage", style: "ht-wear" },
    { label: "Experience", to: "/experience", style: "ht-experience" },
    { label: "Belong", to: "/challenge", style: "ht-belong" },
    { label: "#SmilingCoastOfAfrica", to: "/experience/smiling-coast", style: "ht-coast" },
  ] as const;
  return <section className={`ht ${paused ? "is-paused" : ""}`} aria-label="NaTAA Gambia · Smiling Coast of Africa">
    <div className="ht-track">
      {[0, 1].map(copy => <div className="ht-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
        {words.map(w => <Link key={w.label} to={w.to} {...("params" in w ? { params: w.params } : {})} tabIndex={copy === 1 ? -1 : 0} className={`ht-word ${w.style}`}>{w.label}<span className="ht-divider" aria-hidden>✦</span></Link>)}
      </div>)}
    </div>
    <Button variant="ghost" size="icon" className="ht-control" onClick={() => setPaused(p => !p)} aria-label={paused ? "Play scroller" : "Pause scroller"} title={paused ? "Play scroller" : "Pause scroller"} aria-pressed={paused}>
      {paused ? <Play /> : <Pause />}
    </Button>
  </section>;
}

export function HomeFooter() {
  return <footer className="hf">
    <div className="flag-band h-1.5" aria-hidden />
    <div className="hf-inner">
      <div className="hf-brand">
        <img src={logo.url} alt="NaTAA — Let's Go2 Gambia" width={96} height={96} loading="lazy" />
        <p>Your Digital Gateway to Explore The Smiling Coast of Africa</p>
        <p className="hf-about">NaTAA Gambia is an independent tourism platform dedicated to documenting, classifying and showcasing The Gambia&apos;s tourism assets, cultural heritage, stories and experiences to a global audience.</p>
      </div>
      <nav className="hf-links" aria-label="Footer">
        <Link to="/tourism-sites">Tourism Sites</Link><Link to="/things-to-do">Things to Do</Link><Link to="/experience">Experience</Link>
        <Link to="/visit">Visit The Gambia</Link><Link to="/trip-planner">Trip Planner</Link><Link to="/challenge">NaTAA Challenge</Link>
      </nav>
      <p className="hf-copy"><span className="font-display">Come. Experience. Belong.</span><br />© {new Date().getFullYear()} NaTAA Gambia</p>
    </div>
    <div className="hf-collab">
      <p className="hf-collab-label">In Collaboration With</p>
      <div className="hf-collab-logos">
        <figure className="hf-logo">
          <img src="/partners/ncac.png" alt="National Centre for Arts and Culture" width={120} height={118} loading="lazy" />
          <figcaption>National Centre for Arts &amp; Culture</figcaption>
        </figure>
        <figure className="hf-logo">
          <img src="/partners/gambia-tourism-board.png" alt="Gambia Tourism Board" width={150} height={96} loading="lazy" />
          <figcaption>Gambia Tourism Board</figcaption>
        </figure>
      </div>
      <p className="hf-collab-note">Official institutional logos from ncac.gm and visitthegambia.com</p>
    </div>
  </footer>;
}
