import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteCard } from "@/components/tourism/SiteCard";
import { NearMe } from "@/components/home/NearMe";
import { towns } from "@/lib/discover";
import { mapsUrl, tourismSites } from "@/lib/tourism";
import { primaryType } from "@/lib/site-types";
import { toggleTrip, useTripPlanner } from "@/lib/trip-planner";
import { buildItinerary, moodThemeSlugs, type FaithPreference, type PlannerPreferences } from "@/lib/smart-planner";
import { companionPhotos, quickPhotos } from "./planner-photos";

const groups = [
  ["Just Me", "My Partner", "My Kids", "My Friends", "My Parents", "Girls’ Trip", "Guys’ Trip", "School Trip", "Corporate / Work Colleagues", "Group Trip", "Family Trip", "Domestic Traveller", "Faith Group", "Cross-country Traveller", "Surprise Me"],
  ["I live in The Gambia", "Already visiting The Gambia", "Planning from abroad", "Coming from Senegal", "Coming from another African country", "Cruise Visitor"],
  ["Less than 2 hours", "2–4 hours", "Half a day", "A full day", "A weekend", "3–5 days", "One week", "Two weeks or more", "Let me customise"],
  ["Adventure & Discovery", "Relaxation & Escape", "Culture & Heritage", "Nature & Wildlife", "Beach & Coastal Leisure", "Food & Local Flavours", "Romantic Getaway", "Family Fun", "Spiritual Discovery", "Rural & Community Experiences", "Entertainment & Nightlife", "Regenerative Experiences", "Sustainable Travel", "Cross-border Experiences", "Surprise Me"],
];
const titles = ["Who are you exploring with?", "Where are you right now?", "How much time do you have?", "What’s your mood?"];
const subtitles = ["Every adventure is different. Tell us who is coming along.", "Help us find experiences that make sense for your journey.", "Make every moment count, at your own pace.", "Choose the experiences that speak to you."];
const stages = ["Travel Companions", "Location", "Time", "Mood", "Your Adventure Starts!"];
const durationFor = ["2 hours", "2 hours", "Half a day", "Full day", "Weekend", "3 days", "7 days", "10 days", "Full day"];
const QUICK = [
  { title: "Where to Go", sub: "Let us help you discover where to go and what to experience.", href: "#smart-travel-planner" },
  { title: "Experienced Guides & Tour Operators", sub: "Let our local experts take you there.", search: { section: "essentials", cat: "Tour Guides & Tour Operators" } },
  { title: "Eat. Stay. Shop. Relax.", sub: "Discover the best of Gambian hospitality, accommodation and dining.", search: { section: "featured", cat: "Hotels & Accommodation" } },
  { title: "Getting Around", sub: "Reliable drivers all round the clock", search: { section: "essentials", cat: "Transport & Mobility" } },
  { title: "NaTAA Partner Services", sub: "Tourism services for all your travel needs.", search: { section: "partners" } },
];
const base: PlannerPreferences = { status: "", company: "", duration: "Full day", mood: "", faith: "", themes: [], origin: [13.4404292, -16.7155661], startPlace: "Kololi", transport: "Private car / taxi", pace: "Balanced", time: "09:00", date: "", budget: "Flexible", needs: [], country: "" };

export function SmartPlanner() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[][]>([[], [], [], []]);
  const [faith, setFaith] = useState<FaithPreference>("");
  const [town, setTown] = useState("");
  const [custom, setCustom] = useState("");
  const [overrides, setOverrides] = useState<Record<string, number>>({});
  const [visited, setVisited] = useState<string[]>([]);
  const [near, setNear] = useState(false);
  const saved = useTripPlanner();

  const prefs = useMemo<PlannerPreferences>(() => {
    const t = towns.find((x) => x.name.toLowerCase() === town.trim().toLowerCase());
    const time = answers[2]?.[0];
    const moods = answers[3] ?? [];
    const selectedMoods = moods
      .map((m) => groups[3]?.[m])
      .filter((mood): mood is string => Boolean(mood));
    const customHours = Number.parseFloat(custom);
    let duration = time === undefined ? "Full day" : durationFor[time] ?? "Full day";
    if (time === 8 && customHours) duration = customHours <= 2 ? "2 hours" : customHours <= 5 ? "Half a day" : "Full day";
    return {
      ...base,
      company: groups[0]?.[answers[0]?.[0] ?? -1] ?? "",
      status: groups[1]?.[answers[1]?.[0] ?? -1] ?? "",
      duration,
      mood: selectedMoods.join("|"),
      faith,
      themes: [...new Set(selectedMoods.flatMap((mood) => moodThemeSlugs[mood] ?? []))],
      ...(t ? { origin: [t.lat, t.lng] as [number, number], startPlace: t.name } : {}),
    };
  }, [answers, town, custom, faith]);
  const stops = useMemo(() => (step === 4 ? buildItinerary(prefs, 0, [], overrides).flatMap((d) => d.stops) : []), [step, prefs, overrides]);
  const pending = stops.filter((s) => !visited.includes(s.site.key));
  const done = stops.filter((s) => visited.includes(s.site.key));
  const remaining = pending.reduce((a, s) => a + s.minutes, 0);
  const faithRequired = answers[3]?.includes(8) ?? false;

  const choose = (i: number) => {
    if (step === 3 && i === 8 && (answers[3]?.includes(i) ?? false)) setFaith("");
    setAnswers((old) => old.map((a, n) => (n !== step ? a : step === 3 ? (a.includes(i) ? a.filter((x) => x !== i) : [...a, i]) : [i])));
  };
  const next = () => {
    if (step === 3 && faithRequired && !faith) return;
    setStep((s) => s + 1);
    if (step === 3) requestAnimationFrame(() => document.getElementById("smart-travel-planner")?.scrollIntoView({ behavior: "smooth" }));
  };
  const skip = () => {
    setAnswers((old) => old.map((a, n) => (n === step ? [] : a)));
    if (step === 3) {
      setFaith("");
      requestAnimationFrame(() => document.getElementById("smart-travel-planner")?.scrollIntoView({ behavior: "smooth" }));
    }
    setStep((s) => s + 1);
  };
  const reset = () => { setStep(0); setAnswers([[], [], [], []]); setFaith(""); setTown(""); setCustom(""); setOverrides({}); setVisited([]); };

  return (
    <div className="np-page">
      <SiteHeader />
      <main className="np-main">
        <div className="np-top"><span>NaTAA Gambia</span><button className="np-btn" onClick={reset}>Start again</button></div>
        <section aria-labelledby="quick-title" className="np-quick">
          <h2 id="quick-title">In a Hurry? Find It Fast</h2>
          <p className="np-quick-intro">Find places to visit, accommodation, dining, local guides, drivers and tourism services.</p>
          <div className="np-quick-grid">
            {QUICK.map((q, i) => {
              const body = (<><img src={quickPhotos[i]} alt={q.title} /><div><h3>{q.title}</h3><p>{q.sub}</p></div></>);
              return q.href ? <a key={q.title} className="np-quick-card" href={q.href}>{body}</a> : <Link key={q.title} className="np-quick-card" to="/top-picks" search={q.search as never}>{body}</Link>;
            })}
          </div>
        </section>
        <h2 className="np-heading" id="smart-travel-planner" tabIndex={-1}>NaTAA Smart Travel Planner</h2>
        <div className="np-progress">
          {stages.map((x, i) => <span key={x} className={`${i <= step ? "active" : ""} ${i === 4 ? "finish" : ""} ${i === 4 && step === 4 ? "finished" : ""}`}>{i === 4 ? "✦" : `${i + 1}.`} {x}</span>)}
        </div>
        <div className="np-near-toggle"><button className="np-near-btn" aria-expanded={near} onClick={() => setNear((v) => !v)}>⌖ What's Near Me?</button></div>
        {near && <section className="np-near"><div className="np-near-head"><h3>Discover what’s around you</h3><button className="np-btn" onClick={() => setNear(false)}>Close ×</button></div><NearMe /></section>}
        {step < 4 ? (
          <section>
            <small>STEP {step + 1} OF 4</small>
            <h1 className="np-title">{titles[step]}</h1>
            <p>{subtitles[step]}</p>
            <div className="np-grid">
              {(groups[step] ?? []).map((x, i) => {
                const sel = answers[step]?.includes(i) ?? false;
                const photo = step === 0 ? companionPhotos[i] : undefined;
                return <button key={x} className={`np-tile ${sel ? "selected" : ""}`} aria-pressed={sel} onClick={() => choose(i)}>{photo && <img src={photo} alt="" />}<strong>{x}</strong></button>;
              })}
            </div>
            {step === 3 && faithRequired && (
              <fieldset className="np-faith">
                <legend>Which religion do you practice?</legend>
                <p>Choose one so we can match your faith recommendations.</p>
                <div className="np-faith-options">
                  {(["Muslim", "Christian"] as const).map((option) => (
                    <button key={option} type="button" className={`np-faith-option ${faith === option ? "selected" : ""}`} aria-pressed={faith === option} onClick={() => setFaith(option)}>{option}</button>
                  ))}
                </div>
                {!faith && <p role="status">Select Muslim or Christian to continue.</p>}
              </fieldset>
            )}
            {step === 1 && <label className="np-field">Current town or region (optional)<input type="text" list="np-towns" placeholder="e.g. Banjul" value={town} onChange={(e) => setTown(e.target.value)} /><datalist id="np-towns">{towns.map((t) => <option key={t.slug} value={t.name} />)}</datalist></label>}
            {step === 2 && answers[2]?.includes(8) && <label className="np-field">Your available time<input type="text" placeholder="e.g. 5 hours" value={custom} onChange={(e) => setCustom(e.target.value)} /></label>}
            <div className="np-nav">
              {step > 0 && <button className="np-btn" onClick={() => setStep((s) => s - 1)}>Back</button>}
              <button className="np-btn" onClick={skip}>Skip this question</button>
              <button className="np-btn primary" onClick={next} disabled={step === 3 && faithRequired && !faith}>{step === 3 ? "Discover my adventure" : "Continue"}</button>
            </div>
          </section>
        ) : (
          <section>
            <div className="np-celebrate fresh" role="status">
              <span className="spark" style={{ left: "8%", top: "20%", fontSize: 32 }}>✦</span><span className="spark" style={{ right: "10%", top: "16%", fontSize: 25 }}>✧</span><span className="spark" style={{ left: "16%", bottom: "12%", fontSize: 18 }}>✧</span><span className="spark" style={{ right: "6%", bottom: "15%", fontSize: 34 }}>✦</span>
              <div className="kicker">✓ ALL FOUR STEPS COMPLETE</div>
              <h1>Your Adventure Starts Here!</h1>
              <p>Congratulations! You’re ready to discover The Gambia.</p>
              <p>Your time. Your interests. Your Gambia.</p>
            </div>
            <p>{answers.map((a, i) => a.map((j) => groups[i]?.[j]).join(", ")).filter(Boolean).join(" · ")}{prefs.faith && ` · ${prefs.faith} faith sites`}{town && ` · Starting near ${prefs.startPlace}`}</p>
            <p><b>{done.length} of {stops.length} places explored</b></p>
            <progress className="np-bar" max={stops.length || 1} value={done.length} />
            {stops.length === 0 && <p>No NaTAA places fit these choices. Try more time or another mood.</p>}
            {stops.length > 0 && pending.length === 0 && <><h2>Adventure complete!</h2><p>You have explored every place on this itinerary.</p></>}
            {pending.map((s, j) => {
              const inTrip = saved.includes(s.site.key);
              return (
                <article key={s.site.key} className={`np-result ${j === 0 ? "next-stop" : ""}`}>
                  {j === 0 && <div className="status">YOUR NEXT STOP</div>}
                  <div className="np-result-body">
                    <div className="np-result-card"><SiteCard site={s.site} label={primaryType(s.site, tourismSites)} /></div>
                    <div>
                      <p className="note">≈ {s.travel} min transfer · {s.km.toFixed(1)} km</p>
                      <label>Time to spend at this place: <b>{s.minutes} min</b><input type="range" min={15} max={180} step={15} value={s.minutes} onChange={(e) => setOverrides((o) => ({ ...o, [s.site.key]: Number(e.target.value) }))} /></label>
                      <div className="visit-actions">
                        <button className="np-btn primary" onClick={() => setVisited((v) => [...v, s.site.key])}>✓ Already Visited</button>
                        <button className="np-btn" onClick={() => toggleTrip(s.site.key)}>{inTrip ? "✓ In my trip" : "+ Add to my trip"}</button>
                        <Link className="np-btn" to="/sites/$siteId" params={{ siteId: s.site.key }}>Open place page</Link>
                        <a className="np-btn" href={mapsUrl(s.site)} target="_blank" rel="noopener noreferrer">Directions</a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
            <h2>Remaining visit time: {Math.floor(remaining / 60)}h {remaining % 60}m</h2>
            <p className="note">Travel times are estimates. Confirm opening hours and transport before you go.</p>
            {done.length > 0 && <h2>Places you’ve explored</h2>}
            {done.map((s) => <article key={s.site.key} className="np-result completed"><div className="status">✓ Already visited</div><h3>{s.site.title}</h3><p>{s.site.location}</p></article>)}
            <div className="np-nav"><button className="np-btn" onClick={() => setStep(3)}>Back</button><Link className="np-btn primary" to="/trip-planner">Open my trip planner</Link></div>
          </section>
        )}
        <footer className="np-foot">Come. Experience. Belong.</footer>
      </main>
    </div>
  );
}
