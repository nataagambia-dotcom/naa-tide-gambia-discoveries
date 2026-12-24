import { createFileRoute, Link } from "@tanstack/react-router";
import { expSlug, traditional } from "@/lib/experience";
import { tourismSites } from "@/lib/tourism";
import { useState } from "react";
import { ArrowLeft, MapPinned, ShieldCheck, Navigation, ListChecks, Trash2, Compass } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { toggleTrip, useTripPlanner } from "@/lib/trip-planner";
import { findSite } from "@/lib/tourism";
import { findTtd } from "@/lib/things-to-do";
import { CardLabels } from "@/components/tourism/CardLabels";

export const Route = createFileRoute("/trip-planner")({ staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "My Trip Planner | NaTAA Gambia" },
    { name: "description", content: "Mark the sites and experiences you want to explore on the Smiling Coast, travel with a verified guide and follow your route on the map." },
    { property: "og:title", content: "My Trip Planner — NaTAA Gambia" },
    { property: "og:description", content: "Choose your places. Travel with a verified guide. Follow your route with GPS." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: TripPlannerPage,
});

type Stop = { key: string; title: string; sub: string; image?: string | undefined; query: string; to: "site" | "ttd" | "exp"; slug: string };

function TripPlannerPage() {
  const keys = useTripPlanner();
  const [gps, setGps] = useState<string | null>(null);
  const [gpsMsg, setGpsMsg] = useState("");
  const stops: Stop[] = keys.flatMap((k): Stop[] => {
    if (k.startsWith("ttd:")) { const c = findTtd(k.slice(4)); return c ? [{ key: k, title: c.title, sub: "Experience · Things to Do", image: c.image, query: `${c.title}, The Gambia`, to: "ttd", slug: c.slug }] : []; }
    if (k.startsWith("exp:")) { const e = traditional.find(x => x.id === k.slice(4)); return e ? [{ key: k, title: e.title, sub: "Cultural immersive experience", image: e.photo?.url, query: `${e.title}, The Gambia`, to: "exp", slug: expSlug(e.id) }] : []; }
    const s = findSite(k); return s ? [{ key: k, title: s.title, sub: `${s.classification} · ${s.location}`, image: s.photos[0]?.url, query: s.mapQuery ?? `${s.title}, ${s.location}`, to: "site", slug: s.key }] : [];
  });
  const places = stops.filter(s => s.to === "site");
  const routeUrl = (() => {
    if (!places.length) return null;
    const dest = places[places.length - 1]!.query;
    const way = places.slice(0, -1).slice(0, 9).map(p => p.query).join("|");
    return `https://www.google.com/maps/dir/?api=1${gps ? `&origin=${encodeURIComponent(gps)}` : ""}&destination=${encodeURIComponent(dest)}${way ? `&waypoints=${encodeURIComponent(way)}` : ""}&travelmode=driving`;
  })();
  const locate = () => {
    if (!("geolocation" in navigator)) { setGpsMsg("Your device does not support location."); return; }
    setGpsMsg("Finding your location…");
    navigator.geolocation.getCurrentPosition(
      p => { setGps(`${p.coords.latitude},${p.coords.longitude}`); setGpsMsg("Location on — your route starts where you are."); },
      () => setGpsMsg("Location is off. Allow location access to start the route from where you are."),
    );
  };
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main">
    <Link to="/" className="editorial-back"><ArrowLeft />Home</Link>
    <section className="trip-hero">
      <p className="section-number">Visit The Gambia / Plan Your Trip</p>
      <h1>Your Trip Planner</h1>
      <p>Choose from our list of sites and experiences you want to explore while on the Smiling Coast. Just mark the places — we take care of the rest.</p>
    </section>
    <div className="trip-perks">
      <div className="trip-perk"><ListChecks /><h3>Just mark the places</h3><p>Tap “Add to trip planner” on any site or experience and it appears here.</p></div>
      <div className="trip-perk"><ShieldCheck /><h3>Verified tour guides</h3><p>Our team of experienced, verified tour guides can take you to every place you choose, for a hassle-free trip to The Gambia.</p></div>
      <div className="trip-perk"><Navigation /><h3>GPS made easy</h3><p>Turn on your location and follow the map from one site to the next, with verified geolocation.</p></div>
    </div>
    <h2 className="ttd-h2">Your chosen sites & experiences ({stops.length})</h2>
    {stops.length === 0 ? <div className="trip-perk"><Compass /><h3>Nothing marked yet</h3><p>Start with the <Link to="/tourism-sites" className="underline">{tourismSites.length} tourism sites</Link> or <Link to="/things-to-do" className="underline">Things to Do & See</Link>.</p></div>
      : <>
        <div className="trip-list">{stops.map((s, i) => { const site = s.to === "site" ? findSite(s.slug) : undefined; return <div key={s.key} className="trip-item">
          {s.image ? <img src={s.image} alt={s.title} loading="lazy" width={88} height={66} /> : <div />}
          <div className="min-w-0"><div className="inline-card-labels"><CardLabels {...(site ? { site } : { label: s.title })} /></div>{s.to === "site" ? <Link to="/sites/$siteId" params={{ siteId: s.slug }}><strong>{i + 1}. {s.title}</strong></Link> : s.to === "exp" ? <Link to="/experience/$id" params={{ id: s.slug }}><strong>{i + 1}. {s.title}</strong></Link> : <Link to="/things-to-do/$collection" params={{ collection: s.slug }}><strong>{i + 1}. {s.title}</strong></Link>}<span>{s.sub}</span></div>
          <Button variant="ghost" size="icon" aria-label={`Remove ${s.title}`} onClick={() => toggleTrip(s.key)}><Trash2 /></Button>
        </div>; })}</div>
        <div className="trip-actions">
          <Button type="button" variant="outline" onClick={locate}><Navigation />Turn on my GPS</Button>
          {routeUrl && <Button asChild><a href={routeUrl} target="_blank" rel="noreferrer"><MapPinned />Open my route on the map</a></Button>}
        </div>
        {gpsMsg && <p role="status" className="text-sm text-muted-foreground">{gpsMsg}</p>}
        {places.length > 10 && <p className="text-sm text-muted-foreground">The map shows your first 10 places in one route.</p>}
      </>}
    <p className="collection-signoff">Come. Experience. Belong.</p>
  </main></div>;
}
