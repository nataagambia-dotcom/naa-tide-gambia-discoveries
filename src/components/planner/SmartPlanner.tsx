import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  MapPin,
  Clock,
  Sparkles,
  RotateCcw,
  Printer,
  Download,
  Share2,
  Minus,
  Plus,
  Trash2,
  Navigation,
  Bookmark,
  CheckCheck,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { ImageCredits } from "@/components/ImageCredits";
import { allThemes, themeLook } from "@/lib/themes";
import { towns } from "@/lib/discover";
import collections from "@/data/things-to-do.json";
import { tourismSites, mapsUrl } from "@/lib/tourism";
import { toggleTrip, useTripPlanner } from "@/lib/trip-planner";
import qPlaces from "@/assets/quick/places.jpg.asset.json";
import qGuides from "@/assets/quick/guides.jpg.asset.json";
import qDrivers from "@/assets/quick/drivers.jpg.asset.json";
import qStay from "@/assets/quick/stay.jpg.asset.json";
import qPartners from "@/assets/quick/partners.jpg.asset.json";

const QUICK: { title: string; sub: string; img: string; href?: string; search?: Record<string, string> }[] = [
  { title: "Where to go", sub: "Let's help you choose the places and experiences", img: qPlaces.url, href: "#planner" },
  { title: "Eat. Stay. Shop. Relax.", sub: "Hotels, Lodges & Guesthouses", img: qStay.url, search: { section: "featured", cat: "Hotels & Accommodation" } },
  { title: "Experienced Guides & Tour Operators", sub: "To take you there", img: qGuides.url, search: { section: "essentials", cat: "Tour Guides & Tour Operators" } },
  { title: "Getting around", sub: "Reliable drivers all round the clock", img: qDrivers.url, search: { section: "essentials", cat: "Transport & Mobility" } },
  { title: "NaTAA Partner Services", sub: "Tourism services for all your needs while you explore our beautiful country", img: qPartners.url, search: { section: "partners" } },
];
import { buildItinerary, clock, durations, type PlannerPreferences } from "@/lib/smart-planner";

const questions = [
  "Where are you right now?",
  "Who are you exploring with?",
  "How much time do you have?",
  "What's your mood today?",
  "What would you love to discover?",
  "Where shall we begin?",
  "Make it yours",
];
const labels = ["You", "Company", "Time", "Mood", "Discover", "Start", "Style"];
const options = [
  [
    "I live in The Gambia",
    "Already visiting The Gambia",
    "Planning from abroad",
    "In Senegal / neighbouring country",
    "Returning home / diaspora",
  ],
  [
    "Just Me",
    "My Partner",
    "My Kids",
    "My Friends",
    "My Parents",
    "Girls' Trip",
    "Guys' Trip",
    "School Trip",
    "Corporate / Work Colleagues",
    "Group Trip",
    "Family Trip",
    "Domestic Traveler",
    "Faith Group",
    "Cross-country Traveler",
    "Surprise Me",
  ],
  durations,
  [
    "Relax & recharge",
    "Adventure",
    "Learn & discover",
    "Connect with locals",
    "Romance",
    "Family fun",
    "Explore hidden gems",
    "Faith & reflection",
    "Team bonding",
    "Surprise me",
  ],
];
const photoSlugs = [
  "beaches-and-coastal-leisure",
  "cruises-and-boat-trips",
  "neighbourhood-and-town-walks",
  "music,-performing-arts-and-live-shows",
  "wildlife-watching",
  "shopping,-markets-and-handicrafts",
];
const defaults: PlannerPreferences = {
  status: "",
  company: "",
  duration: "Full day",
  mood: "",
  themes: [],
  origin: [13.4404292, -16.7155661],
  startPlace: "Kololi",
  transport: "Private car / taxi",
  pace: "Balanced",
  time: "09:00",
  date: "",
  budget: "Flexible",
  needs: [],
  country: "",
};
export function SmartPlanner() {
  const [step, setStep] = useState(0);
  const [p, setP] = useState<PlannerPreferences>(defaults);
  const [seed, setSeed] = useState(0);
  const [removed, setRemoved] = useState<string[]>([]);
  const [overrides, setOverrides] = useState<Record<string, number>>({});
  const [notice, setNotice] = useState("");
  const saved = useTripPlanner();
  const days = useMemo(
    () => buildItinerary(p, seed, removed, overrides),
    [p, seed, removed, overrides],
  );
  const stops = days.flatMap((d) => d.stops);
  const cover = collections.find((c) => c.slug === "cruises-and-boat-trips");
  const update = <K extends keyof PlannerPreferences>(key: K, value: PlannerPreferences[K]) =>
    setP((old) => ({ ...old, [key]: value }));
  const advance = () => {
    setStep((s) => Math.min(7, s + 1));
    setNotice("");
  };
  const select = (value: string) => {
    const key = (["status", "company", "duration", "mood"] as const)[step];
    if (key) {
      update(key, value);
      advance();
    }
  };
  const choice = (value: string, selected: boolean, action: () => void) => (
    <Button
      key={value}
      variant="outline"
      className="sp-choice"
      aria-pressed={selected}
      onClick={action}
    >
      {selected ? <Check /> : <Compass />}
      <span>{value}</span>
    </Button>
  );
  const summary = () =>
    [
      "NaTAA Gambia — Your Gambia, Your Way",
      `${p.date || "Date to be decided"} · ${p.company || "Your journey"} · ${p.duration}`,
      `Start: ${p.startPlace} at ${p.time} · ${p.transport}`,
      ...days.flatMap((d) => [
        `\nDay ${d.day}`,
        ...d.stops.flatMap((s) => [
          `${s.breakBefore ? "45-minute refreshment / rest break before transfer\n" : ""}${s.travel} min estimated transfer · ${s.km.toFixed(1)} km`,
          `${clock(s.arrive)}–${clock(s.leave)} ${s.site.title} (${s.minutes} minutes)`,
          mapsUrl(s.site),
        ]),
      ]),
      "\nTimes, distances and visit lengths are estimates. Confirm opening hours, admission, transport, accessibility and any crossings before travel.",
      `Budget preference: ${p.budget}. Requirements to confirm: ${p.needs.join(", ") || "None specified"}.`,
    ].join("\n");
  const download = () => {
    const url = URL.createObjectURL(new Blob([summary()], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "NaTAA-my-journey.txt";
    a.click();
    URL.revokeObjectURL(url);
  };
  const share = async () => {
    try {
      if (navigator.share)
        await navigator.share({ title: "My NaTAA Gambia journey", text: summary() });
      else {
        await navigator.clipboard.writeText(summary());
        setNotice("Your itinerary has been copied — ready to share.");
      }
    } catch {
      setNotice("Sharing wasn't completed. You can download your journey instead.");
    }
  };
  const locate = () => {
    if (!navigator.geolocation) {
      setNotice("Location is unavailable. Choose your starting town.");
      return;
    }
    setNotice("Finding your location…");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setP((old) => ({
          ...old,
          origin: [pos.coords.latitude, pos.coords.longitude],
          startPlace: "My current location",
        }));
        setNotice("Your journey will begin at your current location.");
      },
      () => setNotice("We couldn't get your location. Choose your starting town instead."),
      { timeout: 10000 },
    );
  };
  return (
    <div className="sp-page">
      <SiteHeader />
      <main>
        <section className="sp-cover">
          <img src={cover?.image} alt="A boat journey on the River Gambia" />
          <div className="sp-cover-shade" />
          <div className="sp-cover-copy">
            <Link to="/" className="sp-back">
              <ArrowLeft />
              Home
            </Link>
            <p className="sp-kicker">NaTAA Gambia · Smart Travel Planner</p>
            <h1 className="font-display">
              Let Us Choose
              <br />
              <em>For You</em>
            </h1>
            <p>Your time. Your interests. Your Gambia.</p>
          </div>
        </section>
        <nav className="sp-quick" aria-label="In a hurry? Find it fast">
          <p className="sp-quick-title">In a hurry? Find it fast</p>
          <div className="sp-quick-grid">
            {QUICK.map((q) => {
              const body = (<><img src={q.img} alt="" loading="lazy" /><span className="sp-q-text"><strong>{q.title}</strong><em>{q.sub}</em></span></>);
              return q.href ? <a key={q.title} href={q.href}>{body}</a> : <Link key={q.title} to="/top-picks" search={q.search as never}>{body}</Link>;
            })}
          </div>
        </nav>
        <div className="sp-main" id="planner">
          <nav className="sp-progress" aria-label="Planner stages">
            {labels.map((label, i) => (
              <Button
                key={label}
                variant="ghost"
                aria-current={step === i ? "step" : undefined}
                disabled={i > step}
                onClick={() => setStep(i)}
              >
                <span>{i < step ? <Check /> : i + 1}</span>
                <b>{label}</b>
              </Button>
            ))}
          </nav>
          {step < 7 ? (
            <section className="sp-stage" aria-labelledby="sp-question">
              <p className="sp-kicker">Step {step + 1} of 7</p>
              <h2 id="sp-question" className="font-display">
                {questions[step]}
              </h2>
              {step === 4 && <p className="sp-sub">Your interests, in any combination.</p>}
              {step < 4 && (
                <div className={`sp-options ${step === 1 || step === 3 ? "sp-photo-options" : ""}`}>
                  {(options[step] ?? []).map((value, i) => {
                    const key = (["status", "company", "duration", "mood"] as const)[step];
                    const photo = collections.find(
                      (c) => c.slug === photoSlugs[i % photoSlugs.length],
                    );
                    return step === 1 || step === 3 ? (
                      <figure key={value}>
                        <Button
                          className="sp-photo-choice"
                          variant="ghost"
                          aria-label={value}
                          aria-pressed={key ? p[key] === value : false}
                          onClick={() => select(value)}
                        >
                          <img src={photo?.image} alt={photo?.title} />
                          <span>
                            {value}
                            <ArrowRight />
                          </span>
                        </Button>
                      </figure>
                    ) : (
                      choice(value, key ? p[key] === value : false, () => select(value))
                    );
                  })}
                </div>
              )}
              {step === 4 && (
                <div className="sp-theme-options">
                  {allThemes.map((t) => {
                    const Icon = themeLook(t).icon;
                    const selected = p.themes.includes(t.slug);
                    return (
                      <Button
                        key={t.slug}
                        variant="outline"
                        className="sp-choice"
                        aria-pressed={selected}
                        onClick={() =>
                          update(
                            "themes",
                            selected ? p.themes.filter((s) => s !== t.slug) : [...p.themes, t.slug],
                          )
                        }
                      >
                        <Icon />
                        <span>{t.name}</span>
                        {selected && <Check />}
                      </Button>
                    );
                  })}
                </div>
              )}
              {step === 5 && (
                <div className="sp-fields">
                  <label>
                    Starting town
                    <select
                      value={towns.find((t) => t.name === p.startPlace)?.slug ?? ""}
                      onChange={(e) => {
                        const town = towns.find((t) => t.slug === e.target.value);
                        if (town)
                          setP((old) => ({
                            ...old,
                            startPlace: town.name,
                            origin: [town.lat, town.lng],
                          }));
                      }}
                    >
                      <option value="" disabled>
                        Current location
                      </option>
                      {towns.map((t) => (
                        <option value={t.slug} key={t.slug}>
                          {t.name} · {t.region}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Transport
                    <select
                      value={p.transport}
                      onChange={(e) => update("transport", e.target.value)}
                    >
                      {[
                        "Private car / taxi",
                        "Public transport",
                        "Walking",
                        "Cycling",
                        "Organised coach",
                      ].map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Country of departure (optional)
                    <input
                      value={p.country}
                      onChange={(e) => update("country", e.target.value)}
                      placeholder="e.g. Senegal, United Kingdom"
                    />
                  </label>
                  <Button variant="outline" onClick={locate}>
                    <Navigation />
                    Use my current location
                  </Button>
                  <p className="sp-sub">
                    For a hotel or arrival point, use your location there or select its nearest
                    town. International travel is not included.
                  </p>
                </div>
              )}
              {step === 6 && (
                <>
                  <div className="sp-options">
                    {["Easy-going", "Balanced", "Packed with discoveries"].map((v) =>
                      choice(v, p.pace === v, () => update("pace", v)),
                    )}
                  </div>
                  <div className="sp-fields">
                    <label>
                      Travel date
                      <input
                        type="date"
                        value={p.date}
                        onChange={(e) => update("date", e.target.value)}
                      />
                    </label>
                    <label>
                      Start time
                      <input
                        type="time"
                        required
                        value={p.time}
                        onChange={(e) => update("time", e.target.value || "09:00")}
                      />
                    </label>
                    <label>
                      Budget preference
                      <select value={p.budget} onChange={(e) => update("budget", e.target.value)}>
                        {["Flexible", "Low cost", "Mid-range", "Premium"].map((v) => (
                          <option key={v}>{v}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <fieldset className="sp-needs">
                    <legend>Requirements to confirm</legend>
                    {[
                      "Halal meals / prayer breaks",
                      "Step-free access",
                      "Child-friendly",
                      "Senior-friendly",
                    ].map((v) => (
                      <label key={v}>
                        <input
                          type="checkbox"
                          checked={p.needs.includes(v)}
                          onChange={(e) =>
                            update(
                              "needs",
                              e.target.checked ? [...p.needs, v] : p.needs.filter((n) => n !== v),
                            )
                          }
                        />
                        {v}
                      </label>
                    ))}
                  </fieldset>
                  <p className="sp-sub">
                    Fees and facilities aren't fully confirmed, so budget and special requirements
                    are notes to check with your guide — not guarantees.
                  </p>
                </>
              )}
              <div className="sp-controls">
                {step > 0 && (
                  <Button variant="ghost" onClick={() => setStep((s) => s - 1)}>
                    <ArrowLeft />
                    Back
                  </Button>
                )}
                <Button variant={step < 4 ? "ghost" : "default"} onClick={advance}>
                  {step === 6 ? "Build my itinerary" : step < 4 ? "Skip this question" : "Continue"}
                  <ArrowRight />
                </Button>
              </div>
            </section>
          ) : (
            <section className="sp-results" aria-labelledby="sp-result-title">
              <p className="sp-kicker">Made for your next discovery</p>
              <h2 id="sp-result-title" className="font-display">
                Your Gambia, Your Way
              </h2>
              <p className="sp-result-meta">
                <MapPin />
                {p.startPlace}
                <span>·</span>
                <Clock />
                {p.duration}
                <span>·</span>
                {p.company || "Your journey"} · {p.pace}
              </p>
              <div className="sp-actions">
                <Button
                  variant="outline"
                  onClick={() => {
                    setSeed((s) => s + 1);
                    setRemoved([]);
                    setOverrides({});
                  }}
                >
                  <Sparkles />
                  Surprise me again
                </Button>
                <Button variant="outline" onClick={() => setStep(0)}>
                  <RotateCcw />
                  Edit preferences
                </Button>
                <Button variant="outline" onClick={() => window.print()}>
                  <Printer />
                  Print
                </Button>
                <Button variant="outline" onClick={download}>
                  <Download />
                  Download
                </Button>
                <Button variant="outline" onClick={() => void share()}>
                  <Share2 />
                  Share
                </Button>
              </div>
              <p className="sp-disclaimer">
                Provisional journey · Transfers use approximate road distances, not live routing.
                Crossings, road conditions, opening hours and admission need confirmation. Visit
                lengths are planning estimates. Multi-day journeys continue from the previous day's
                last stop; arrange overnight stays and onward transport separately. Your route does
                not include a return trip.
              </p>
              {(p.needs.length > 0 || p.budget !== "Flexible") && (
                <p className="sp-preferences">
                  To confirm with your guide: {p.budget} budget
                  {p.needs.length ? ` · ${p.needs.join(" · ")}` : ""}
                  {p.needs.includes("Halal meals / prayer breaks") && (
                    <>
                      {" "}
                      · <Link to="/halal-travel">Halal travel guide</Link>
                    </>
                  )}
                </p>
              )}
              <div className="sp-journey">
                {days.map((day) => (
                  <section key={day.day} className="sp-day">
                    <h3 className="font-display">
                      Day {day.day}
                      {p.date &&
                        ` · ${new Date(`${p.date}T12:00:00Z`).getTime() ? new Date(new Date(`${p.date}T12:00:00Z`).getTime() + (day.day - 1) * 86400000).toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "short" }) : p.date}`}
                    </h3>
                    <p className="sp-depart">
                      {p.time} ·{" "}
                      {day.day === 1
                        ? `Depart from ${p.startPlace}`
                        : "Continue from yesterday's final stop"}
                    </p>
                    {day.stops.length === 0 && (
                      <p className="sp-empty">
                        No suitable stops fit this day's remaining time and interests. Try more
                        time, another starting town or broader themes.
                      </p>
                    )}
                    {day.stops.map((s, i) => {
                      const photo = s.site.photos[0];
                      return (
                        <div key={s.site.key} className="sp-stop-group">
                          {s.breakBefore > 0 && (
                            <p className="sp-transfer">45 min · Refreshment & rest break</p>
                          )}
                          <p className="sp-transfer">
                            {s.travel} min estimated transfer · approximately {s.km.toFixed(1)} road
                            km
                          </p>
                          <article className="sp-stop">
                            <figure>
                              {photo && <img src={photo.url} alt={photo.alt} loading="lazy" />}
                              {!photo && <figcaption className="sp-credit">Individual photo not available</figcaption>}
                            </figure>
                            <div className="sp-stop-copy">
                              <p className="sp-arrival">
                                {clock(s.arrive)} arrive <ArrowRight />
                                {clock(s.leave)} leave
                              </p>
                              <Link to="/sites/$siteId" params={{ siteId: s.site.key }}>
                                <h4>
                                  {i + 1}. {s.site.title}
                                </h4>
                              </Link>
                              <p>{s.site.description}</p>
                              <p className="sp-sub">
                                Hours: {s.site.hours || "Not confirmed yet"} · Fees: Not confirmed
                                yet
                              </p>
                              <div className="sp-stop-tools">
                                <Button
                                  variant="outline"
                                  size="icon"
                                  title="Reduce visit by 15 minutes"
                                  aria-label={`Reduce time at ${s.site.title}`}
                                  disabled={s.minutes <= 15}
                                  onClick={() =>
                                    setOverrides((old) => ({
                                      ...old,
                                      [s.site.key]: s.minutes - 15,
                                    }))
                                  }
                                >
                                  <Minus />
                                </Button>
                                <strong>{s.minutes} min</strong>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  title="Stay 15 minutes longer"
                                  aria-label={`Stay longer at ${s.site.title}`}
                                  disabled={s.minutes >= 240}
                                  onClick={() =>
                                    setOverrides((old) => ({
                                      ...old,
                                      [s.site.key]: s.minutes + 15,
                                    }))
                                  }
                                >
                                  <Plus />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  title="Skip this place"
                                  aria-label={`Remove ${s.site.title}`}
                                  onClick={() => setRemoved((old) => [...old, s.site.key])}
                                >
                                  <Trash2 />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  title="Save or remove from My Trip Planner"
                                  aria-label={
                                    saved.includes(s.site.key)
                                      ? `Unsave ${s.site.title}`
                                      : `Save ${s.site.title}`
                                  }
                                  onClick={() => toggleTrip(s.site.key)}
                                >
                                  {saved.includes(s.site.key) ? <CheckCheck /> : <Bookmark />}
                                </Button>
                                <Button asChild variant="ghost" size="icon">
                                  <a
                                    href={mapsUrl(s.site)}
                                    target="_blank"
                                    rel="noreferrer"
                                    title="Open directions"
                                    aria-label={`Directions to ${s.site.title}`}
                                  >
                                    <Navigation />
                                  </a>
                                </Button>
                              </div>
                            </div>
                          </article>
                        </div>
                      );
                    })}
                    <p className="sp-day-end">{clock(day.end)} · End of planned day</p>
                  </section>
                ))}
              </div>
              <p className="sp-sub">
                {stops.length} stops from {tourismSites.length} NaTAA tourism sites ·{" "}
                {allThemes.length} discovery themes
              </p>
              <Button asChild variant="outline">
                <Link to="/trip-planner">
                  <Bookmark />
                  My saved places
                </Link>
              </Button>
            </section>
          )}
          {notice && (
            <p className="sp-notice" role="status">
              {notice}
            </p>
          )}
          <ImageCredits entries={[
            ...collections.filter(c => photoSlugs.includes(c.slug)).map(c => ({ label: c.title, source: c.source, credit: "Original photograph and licence details at source" })),
            ...stops.flatMap(s => s.site.photos.slice(0, 1).map(photo => ({ label: s.site.title, source: photo.source, credit: photo.credit, licenseUrl: photo.licenseUrl }))),
          ]} />
          <p className="sp-signoff font-display">Come. Experience. Belong.</p>
        </div>
      </main>
    </div>
  );
}
