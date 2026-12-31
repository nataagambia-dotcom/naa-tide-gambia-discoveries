import { useMemo, useRef, useState } from "react";
import { Link, useHydrated } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteCard } from "@/components/tourism/SiteCard";
import { NearMe } from "@/components/home/NearMe";
import { findSite, mapsUrl, tourismSites } from "@/lib/tourism";
import { primaryType } from "@/lib/site-types";
import { toggleTrip, useTripPlanner } from "@/lib/trip-planner";
import { buildItinerary, plannerAreas, resolvePlannerLocation, cruiseStart, faithInterestOptions, isCruiseVisitor, moodThemeSlugs, plannerExperienceGroups, plannerExperienceKey, selectedPlannerExperiences, type FaithPreference, type PlannerPreferences } from "@/lib/smart-planner";
import { expSlug, photoCredit, traditional } from "@/lib/experience";
import { companionPhotos, quickPhotos } from "./planner-photos";
import { LocationSearch } from "./LocationSearch";
import { locationStepState, requestCurrentLocation } from "@/lib/planner-location";
import { plannerStepReady } from "@/lib/planner-step";

const groups = [
  ["Just Me", "My Partner", "My Kids", "My Friends", "My Parents", "Girls’ Trip", "Guys’ Trip", "School Trip", "Corporate / Work Colleagues", "Group Trip", "Family Trip", "Domestic Traveller", "Faith Group", "Cross-country Traveller", "Surprise Me", "Cruise Visitor"],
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
const base: PlannerPreferences = { status: "", company: "", duration: "Full day", mood: "", faith: "", faithInterests: [], themes: [], origin: [13.4404292, -16.7155661], startPlace: "Kololi", transport: "Private car / taxi", pace: "Balanced", time: "09:00", date: "", budget: "Flexible", needs: [], country: "" };

const cruiseTile = (groups[0] ?? []).indexOf("Cruise Visitor");
const cruisePhoto = findSite("NATAA-ID-G002")?.photos[0];

export function SmartPlanner({ cruise = false }: { cruise?: boolean }) {
  const hydrated = useHydrated();
  const locationRequest = useRef(0);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[][]>(() => [cruise ? [cruiseTile] : [], [], [], []]);
  const [faith, setFaith] = useState<FaithPreference>("");
  const [faithInterests, setFaithInterests] = useState<string[]>([]);
  const [town, setTown] = useState("");
  const [exploration, setExploration] = useState<"nearby" | "nationwide" | "area">("nearby");
  const [area, setArea] = useState("coastal");
  const [locationMode, setLocationMode] = useState<"location" | "random">("location");
  const [seed, setSeed] = useState(0);
  const [scopeChosen, setScopeChosen] = useState(false);
  const [gpsOrigin, setGpsOrigin] = useState<[number, number] | null>(null);
  const [gpsStatus, setGpsStatus] = useState("");
  const [locationPrompt, setLocationPrompt] = useState(false);
  const locations = resolvePlannerLocation(town);
  const resolvedLocation = locations.length === 1 ? locations[0] : undefined;
  const randomize = () => { locationRequest.current++; setGpsStatus(""); setLocationMode("random"); setExploration("nationwide"); setScopeChosen(true); setLocationPrompt(false); setVisited([]); };
  const locate = () => { const request = ++locationRequest.current; setLocationMode("location"); requestCurrentLocation(origin => { if (request !== locationRequest.current) return; setGpsOrigin(origin); setTown(""); setVisited([]); }, message => { if (request === locationRequest.current) setGpsStatus(message); }); };
  const changeTown = (value: string) => { locationRequest.current++; setTown(value); setGpsOrigin(null); setGpsStatus(""); setLocationMode("location"); setVisited([]); };
  const [custom, setCustom] = useState("");
  const [overrides, setOverrides] = useState<Record<string, number>>({});
  const [visited, setVisited] = useState<string[]>([]);
  const [near, setNear] = useState(false);
  const [experienceChoices, setExperienceChoices] = useState<string[]>([]);
  const [experienceQuery, setExperienceQuery] = useState("");
  const experienceGroups = plannerExperienceGroups(experienceQuery);
  const saved = useTripPlanner();
  const experiences = selectedPlannerExperiences(experienceChoices);

  const prefs = useMemo<PlannerPreferences>(() => {
    const location = resolvedLocation;
    const time = answers[2]?.[0];
    const moods = answers[3] ?? [];
    const selectedMoods = moods
      .map((m) => groups[3]?.[m])
      .filter((mood): mood is string => Boolean(mood));
    const customHours = Number.parseFloat(custom);
    let duration = time === undefined ? "Full day" : durationFor[time] ?? "Full day";
    if (time === 8 && customHours) duration = customHours <= 2 ? "2 hours" : customHours <= 5 ? "Half a day" : "Full day";
    const company = groups[0]?.[answers[0]?.[0] ?? -1] ?? "";
    const status = groups[1]?.[answers[1]?.[0] ?? -1] ?? "";
    return {
      ...base,
      exploration: scopeChosen ? exploration : location || gpsOrigin || isCruiseVisitor({ company, status }) ? "nearby" : "nationwide", area,
      locationMode: locationMode === "random" ? "random" : location || gpsOrigin || isCruiseVisitor({ company, status }) ? "location" : "suggested",
      ...(isCruiseVisitor({ company, status }) ? cruiseStart : {}),
      company,
      status,
      duration,
      mood: selectedMoods.join("|"),
      faith,
      faithInterests,
      themes: [...new Set(selectedMoods.flatMap((mood) => moodThemeSlugs[mood] ?? []))],
      ...(locationMode !== "random" && location ? { origin: location.origin, startPlace: location.label } : {}),
      ...(locationMode !== "random" && gpsOrigin ? { origin: gpsOrigin, startPlace: "Your current location" } : {}),
    };
  }, [answers, resolvedLocation, custom, faith, faithInterests, exploration, area, locationMode, scopeChosen, gpsOrigin]);
  const cruiseTrip = isCruiseVisitor(prefs);
  const locationState = locationStepState({ scopeChosen, scope: exploration, hasOrigin: !!resolvedLocation || !!gpsOrigin, random: locationMode === "random", statusChosen: !!answers[1]?.length, cruise: cruiseTrip && !town.trim() });
  const locationReady = locationState !== "empty" && !(locationPrompt && locationState === "needs-origin");

  const stops = useMemo(() => (step === 4 ? buildItinerary(prefs, seed, [], overrides).flatMap((d) => d.stops) : []), [step, prefs, seed, overrides]);
  const suggestedJourney = prefs.locationMode === "random" || prefs.locationMode === "suggested";
  const startingLabel = suggestedJourney ? stops[0]?.site.title ?? "a suggested place" : gpsOrigin ? "Your current location" : resolvedLocation?.label ?? "the Port of Banjul";
  const explorationLabel = locationMode === "random" ? "Randomized nationwide journey" : prefs.exploration === "area" ? plannerAreas.find(a => a.id === area)?.label ?? "Selected area" : prefs.exploration === "nationwide" ? "Places across The Gambia" : "Places near me";
  const pending = stops.filter((s) => !visited.includes(s.site.key));
  const done = stops.filter((s) => visited.includes(s.site.key));
  const remaining = pending.reduce((a, s) => a + s.minutes, 0);
  const faithRequired = answers[3]?.includes(8) ?? false;
  const nextReady = plannerStepReady({ step, selectedAnswers: answers[step]?.length ?? 0, locationReady, selectedExperiences: experienceChoices.length, faithRequired, hasFaith: !!faith });
  const nextDisabled = !hydrated || !nextReady;

  const choose = (i: number) => {
    if (step === 3 && i === 8 && (answers[3]?.includes(i) ?? false)) {
      setFaith("");
      setFaithInterests([]);
    }
    setAnswers((old) => old.map((a, n) => (n !== step ? a : step === 3 ? (a.includes(i) ? a.filter((x) => x !== i) : [...a, i]) : [i])));
  };
  const selectFaith = (option: FaithPreference) => {
    setFaith(option);
    setFaithInterests([]);
  };
  const toggleFaithInterest = (id: string) => {
    setFaithInterests((selected) => selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id]);
  };
  const next = () => {
    if (nextDisabled) return;
    if (step === 1 && locationState === "needs-origin") { setLocationPrompt(true); return; }
    setLocationPrompt(false);
    setStep((s) => s + 1);
    if (step === 3) requestAnimationFrame(() => document.getElementById("smart-travel-planner")?.scrollIntoView({ behavior: "smooth" }));
  };
  const skip = () => {
    if (step === 1) randomize();
    setAnswers((old) => old.map((a, n) => (n === step ? [] : a)));
    if (step === 3) {
      setFaith("");
      setFaithInterests([]);
      requestAnimationFrame(() => document.getElementById("smart-travel-planner")?.scrollIntoView({ behavior: "smooth" }));
    }
    setStep((s) => s + 1);
  };
  const reset = () => { locationRequest.current++; setStep(0); setAnswers([[], [], [], []]); setFaith(""); setFaithInterests([]); setTown(""); setExploration("nearby"); setArea("coastal"); setLocationMode("location"); setScopeChosen(false); setGpsOrigin(null); setGpsStatus(""); setLocationPrompt(false); setSeed(0); setCustom(""); setOverrides({}); setVisited([]); setExperienceChoices([]); setExperienceQuery(""); };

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
            <div className="np-question-top">
              <div><small>STEP {step + 1} OF 4</small><h1 className="np-title">{locationPrompt ? "Choose your nearby starting point" : titles[step]}</h1></div>
              {nextReady && <button className="np-btn primary" onClick={next} disabled={nextDisabled}>{step === 3 ? "Discover my adventure" : "Continue"}</button>}
            </div>
            <p>{locationPrompt ? "Use GPS or enter your location so we can show places nearest to you. No other selection is needed." : subtitles[step]}</p>
            {!locationPrompt && <div className="np-grid">
              {(groups[step] ?? []).map((x, i) => {
                const sel = answers[step]?.includes(i) ?? false;
                const photo = step !== 0 ? undefined : i === cruiseTile ? cruisePhoto?.url : companionPhotos[i];
                return <button key={x} className={`np-tile ${sel ? "selected" : ""}`} aria-pressed={sel} onClick={() => choose(i)}>{photo && <img src={photo} alt="" />}<strong>{x}</strong></button>;
              })}
            </div>}
            {step === 0 && cruisePhoto && <p className="np-credit">Cruise Visitor photo: <a href={cruisePhoto.source} target="_blank" rel="noopener noreferrer">{cruisePhoto.credit}</a></p>}
            {step === 3 && (
              <fieldset className="np-faith">
                <legend>Add cultural immersive experiences to your adventure</legend>
                <p>Would you love to experience our culture? Choose from {traditional.length} cultural immersive experiences. Your selected experiences appear alongside your recommended places, and you can save both to your trip.</p>
                <label className="np-exp-search"><span>Search cultural experiences</span><input type="search" value={experienceQuery} onChange={(event) => setExperienceQuery(event.target.value)} placeholder="Try cooking, kora, wedding, wrestling…" /></label>
                <div className="np-exp-groups">
                  {experienceGroups.map((group) => {
                    const chosen = group.items.filter((item) => experienceChoices.includes(item.id)).length;
                    return <details key={group.code} className="np-exp-group" {...(experienceQuery.trim() ? { open: true } : {})}>
                      <summary><strong>{group.name}</strong><span>{group.items.length} {group.items.length === 1 ? "experience" : "experiences"}{chosen ? ` · ${chosen} selected` : ""}</span></summary>
                      <div className="np-faith-interest-grid">
                        {group.items.map((experience) => {
                          const selected = experienceChoices.includes(experience.id);
                          return <button key={experience.id} type="button" className={`np-faith-interest ${selected ? "selected" : ""}`} aria-pressed={selected} onClick={() => setExperienceChoices((choices) => selected ? choices.filter((id) => id !== experience.id) : [...choices, experience.id])}><strong>{experience.title}</strong>{experience.subtitle && <span>{experience.subtitle}</span>}</button>;
                        })}
                      </div>
                    </details>;
                  })}
                  {experienceGroups.length === 0 && <p>No cultural experience matches that search. Try another word.</p>}
                </div>
                <p role="status">{experiences.length} cultural immersive {experiences.length === 1 ? "experience" : "experiences"} selected · Optional</p>
              </fieldset>
            )}
            {step === 3 && faithRequired && (
              <>
                <fieldset className="np-faith">
                  <legend>Which religion do you practice?</legend>
                  <p>Choose one so we can match your faith recommendations.</p>
                  <div className="np-faith-options">
                    {(["Muslim", "Christian"] as const).map((option) => (
                      <button key={option} type="button" className={`np-faith-option ${faith === option ? "selected" : ""}`} aria-pressed={faith === option} onClick={() => selectFaith(option)}>{option}</button>
                    ))}
                  </div>
                  {!faith && <p role="status">Select Muslim or Christian to continue.</p>}
                </fieldset>
                {faith && (
                  <fieldset className="np-faith np-faith-interests">
                    <legend>What would you like to explore?</legend>
                    <p>Choose one or more, or leave blank for a varied mix of {faith} faith places.</p>
                    <div className="np-faith-interest-grid">
                      {faithInterestOptions[faith].map((option) => {
                        const selected = faithInterests.includes(option.id);
                        return (
                          <button key={option.id} type="button" className={`np-faith-interest ${selected ? "selected" : ""}`} aria-pressed={selected} onClick={() => toggleFaithInterest(option.id)}>
                            <strong>{option.label}</strong>
                            <span>{option.description}</span>
                          </button>
                        );
                      })}
                    </div>
                    {faith === "Muslim" && <p className="np-faith-note">Food, craft and coast suggestions are halal-travel inspiration, not certification. Confirm ingredients, preparation and facilities directly with each provider.</p>}
                  </fieldset>
                )}
              </>
            )}
            {step === 1 && <div className="np-location-choices">
              {!locationPrompt && <fieldset className="np-faith">
                <legend>Where would you like to explore?</legend>
                <div className="np-scope-options">
                  {([ ["nearby", "Places near me"], ["nationwide", "Places across The Gambia"], ["area", "A specific area"] ] as const).map(([id, label]) => <button key={id} type="button" className={`np-faith-option ${scopeChosen && exploration === id ? "selected" : ""}`} aria-pressed={scopeChosen && exploration === id} onClick={() => { setExploration(id); setScopeChosen(true); setLocationMode("location"); setVisited([]); }}>{label}</button>)}
                </div>
                <p>{exploration === "nearby" ? "Start with suitable places near your starting location, then explore farther as time allows." : exploration === "nationwide" ? "Discover interest-matched places in different parts of The Gambia, arranged in visiting order." : "Choose an area to explore. Your starting location can be somewhere else."}</p>
                {exploration === "area" && <label className="np-field">Choose your exploration area<select value={area} onChange={e => { setArea(e.target.value); setScopeChosen(true); }}>{plannerAreas.map(a => <option key={a.id} value={a.id}>{a.label}</option>)}</select></label>}
              </fieldset>}
              <fieldset className="np-faith">
                <legend>Which city, town or village are you starting from?{!locationPrompt && (!scopeChosen || exploration !== "nearby") ? " · Optional" : ""}</legend>
                <button type="button" className="np-btn" onClick={locate}>Use my current location</button>
                <p>Allow location access when your browser asks. GPS is optional; you can type your location instead.</p>
                {gpsStatus && <p role="status">{gpsStatus}</p>}
                <LocationSearch value={town} onChange={changeTown} optional={!locationPrompt && (!scopeChosen || exploration !== "nearby")} />
                {locationMode === "location" && resolvedLocation && <p role="status">Starting from {resolvedLocation.label}</p>}
                {locationMode === "location" && gpsOrigin && <p role="status">Starting from your current location.</p>}
                {!locationPrompt && (scopeChosen && exploration !== "nearby" || !!answers[1]?.length) && !resolvedLocation && !gpsOrigin && locationMode !== "random" && <p role="status">You can continue without entering a town. We’ll show a suggested starting place{exploration === "area" && scopeChosen ? " inside your chosen area" : " for your journey"}.</p>}
                {cruiseTrip && !town.trim() && !gpsOrigin && locationMode === "location" && <p role="status">Starting from the Port of Banjul for your cruise visit.</p>}
                <button type="button" className={`np-faith-option np-random-choice ${locationMode === "random" ? "selected" : ""}`} aria-pressed={locationMode === "random"} onClick={randomize}>Randomize my journey</button>
                <p>I’m outside The Gambia or prefer a suggested start. This chooses interest-matched places nationwide, then arranges them into a coherent journey.</p>
                {locationMode === "random" && <p role="status">Nationwide journey selected. No current location is required; we’ll show a suggested starting place.</p>}
                {!locationReady && <p role="status">{locationPrompt ? "Use GPS, enter your starting location, or choose Randomize my journey instead." : "Choose an option above, enter a starting location, or randomize your journey."}</p>}
              </fieldset>
            </div>}

            {step === 2 && answers[2]?.includes(8) && <label className="np-field">Your available time<input type="text" placeholder="e.g. 5 hours" value={custom} onChange={(e) => setCustom(e.target.value)} /></label>}
            <div className="np-nav">
              {step > 0 && <button className="np-btn" onClick={() => locationPrompt ? setLocationPrompt(false) : setStep((s) => s - 1)}>Back</button>}
              <button className="np-btn" onClick={skip}>Skip this question</button>
              {nextReady && <button className="np-btn primary" onClick={next} disabled={nextDisabled}>{step === 3 ? "Discover my adventure" : "Continue"}</button>}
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
            <p>{answers.map((a, i) => a.map((j) => groups[i]?.[j]).join(", ")).filter(Boolean).join(" · ")}{prefs.faith && ` · ${prefs.faith} faith travel`}{prefs.faith && prefs.faithInterests.length > 0 && ` · ${faithInterestOptions[prefs.faith].filter((option) => prefs.faithInterests.includes(option.id)).map((option) => option.label).join(", ")}`}</p>
            <p className="np-journey-summary"><b>{explorationLabel}</b> · {suggestedJourney ? "Suggested starting place" : "Starting from"}: <b>{startingLabel}</b>. Follow the numbered stops from one place to the next.</p>
            {(prefs.exploration === "nationwide" || locationMode === "random") && <p className="note">Nationwide selection depends on your interests and available time. Short trips may cover fewer areas; travel between distant places takes time.</p>}
            <p><b>{done.length} of {stops.length} places explored</b></p>
            <progress className="np-bar" max={stops.length || 1} value={done.length} />
            {prefs.faith && (
              <aside className="np-faith-guides" aria-label="Faith travel guides">
                <div>
                  <h2>Continue your {prefs.faith} journey</h2>
                  <p>Explore the complete NaTAA guides for more places, practical advice and faith-travel inspiration.</p>
                </div>
                <div className="np-faith-guide-links">
                  <Link className="np-btn" to="/themes/$theme" params={{ theme: "religious-spiritual-travel" }}>Religious &amp; Spiritual Travel</Link>
                  {prefs.faith === "Muslim" ? (
                    <><Link className="np-btn" to="/halal-travel">Halal Travel</Link><Link className="np-btn" to="/halal-gastronomy">Halal Gastronomy</Link></>
                  ) : <Link className="np-btn" to="/christian-heritage">Christian Heritage &amp; Churches</Link>}
                </div>
              </aside>
            )}
            {cruiseTrip && !suggestedJourney && !resolvedLocation && !gpsOrigin && (
              <aside className="np-faith-guides" aria-label="Cruise visitor guides">
                <div>
                  <h2>Your time ashore starts in Banjul</h2>
                  <p>These suggestions begin at the port and stay closest to your ship first. Follow ship time and confirm your all-aboard deadline with your cruise operator.</p>
                </div>
                <div className="np-faith-guide-links">
                  <Link className="np-btn" to="/things-to-do/cruise-visitors">Cruise Visitors</Link>
                  <Link className="np-btn" to="/things-to-do/cruise-visitor-guide">Cruise Visitor Guide</Link>
                </div>
              </aside>
            )}
            {stops.length === 0 && <p>No NaTAA places fit these choices and travel times. Try another starting location, exploration area, interest or more time.</p>}
            {stops.length > 0 && pending.length === 0 && <><h2>Adventure complete!</h2><p>You have explored every place on this itinerary.</p></>}
            {pending.map((s, j) => {
              const inTrip = saved.includes(s.site.key);
              const sequence = stops.indexOf(s);
              const previous = stops[sequence - 1];
              return (
                <article key={s.site.key} className={`np-result ${j === 0 ? "next-stop" : ""}`}>
                  {j === 0 && <div className="status">YOUR NEXT STOP</div>}
                  <div className="np-result-body">
                    <div className="np-result-card"><SiteCard site={s.site} label={primaryType(s.site, tourismSites)} /></div>
                    <div>
                      <p className="note"><b>Stop {sequence + 1}</b> · From {previous ? previous.site.title : startingLabel}: ≈ {s.travel} min transfer · {s.km.toFixed(1)} km</p>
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
            <p className="note">Distances and travel times are estimates, not live road navigation. Roads, ferries and access can affect your journey. Confirm opening hours and transport before you go.</p>
            {done.length > 0 && <h2>Places you’ve explored</h2>}
            {done.map((s) => <article key={s.site.key} className="np-result completed"><div className="status">✓ Already visited</div><h3>Stop {stops.indexOf(s) + 1} · {s.site.title}</h3><p>{s.site.location}</p></article>)}
            {experiences.length > 0 && (
              <section aria-label="Your selected experiences">
                <h2>Your selected cultural immersive experiences ({experiences.length})</h2>
                <p>Enjoy these alongside your place visits. They are not included in the timed route: confirm locations, availability, duration and arrangements with your chosen host.</p>
                {experiences.map((experience) => {
                  const key = plannerExperienceKey(experience.id);
                  const inTrip = saved.includes(key);
                  return <article key={key} className="np-result">
                    <div className="np-result-body">
                      {experience.photo && <div className="np-result-card"><img src={experience.photo.url} alt={experience.title} width={400} height={260} loading="lazy" style={{ width: "100%", height: "auto", borderRadius: 12 }} /><p className="np-credit">{experience.photo.page ? <a href={experience.photo.page} target="_blank" rel="noopener noreferrer">{photoCredit(experience.photo)}</a> : photoCredit(experience.photo)}</p></div>}
                      <div><p className="note">Cultural immersive experience · {experience.id}</p><h3>{experience.title}</h3><p>{experience.subtitle || experience.intro}</p><div className="visit-actions"><button className="np-btn" aria-pressed={inTrip} onClick={() => toggleTrip(key)}>{inTrip ? "✓ In my trip" : "+ Add to my trip"}</button><Link className="np-btn" to="/experience/$id" params={{ id: expSlug(experience.id) }}>Explore this experience</Link></div></div>
                    </div>
                  </article>;
                })}
              </section>
            )}
            <div className="np-nav"><button className="np-btn" onClick={() => setStep(3)}>Back</button><button className="np-btn" onClick={() => setStep(1)}>Change location or exploration area</button>{locationMode === "random" && <button className="np-btn" onClick={() => { setSeed(s => s + 1); setVisited([]); }}>Try another journey</button>}<Link className="np-btn primary" to="/trip-planner">Open my trip planner</Link></div>
          </section>
        )}
        <footer className="np-foot">Come. Experience. Belong.</footer>
      </main>
    </div>
  );
}
