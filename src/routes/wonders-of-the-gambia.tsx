import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, Bird, Compass, Landmark, Leaf, Users, Waves } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteCard } from "@/components/tourism/SiteCard";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { riverSignificance, wonders, wondersHeroPhoto } from "@/lib/wonders";
import { wonderPlaces, wonderProgress, wonderQuestions, wonderQuizScore } from "@/lib/wonders-discovery";
import { canonicalSiteKey, matchesSiteQuery } from "@/lib/tourism";
import { levelFor, toggleChallenge, useChallenge } from "@/lib/challenge";

export const Route = createFileRoute("/wonders-of-the-gambia")({ staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): { collection?: string; q?: string } => ({
    ...(typeof search["collection"] === "string" ? { collection: search["collection"] } : {}),
    ...(typeof search["q"] === "string" ? { q: search["q"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Wonders of The Gambia | NaTAA Gambia" },
      { name: "description", content: "Extraordinary discoveries. Timeless treasures. Explore six Gambian wonders, their real places, your Wonders Passport and discovery challenge." },
      { property: "og:title", content: "Wonders of The Gambia | NaTAA Gambia" },
      { property: "og:description", content: "Explore the river that named a nation, megalithic wonders and nature’s living giants." },
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Inter:wght@400;500;600;700&display=swap" }],
  }), component: WondersPage,
});

function WondersPage() {
  const { collection, q = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const selected = wonders.find(item => item.id === collection);
  const visited = useChallenge();
  const progress = wonderProgress(visited);
  const complete = progress.filter(item => item.complete).length;
  const level = levelFor(visited.length);
  const [checklist, setChecklist] = useState<string | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const question = wonderQuestions[questionIndex];
  const answered = answers[questionIndex] !== undefined;
  const score = wonderQuizScore(answers);
  const icons = [Waves, Landmark, Leaf, Bird, Compass, Waves];
  const open = (id: string) => void navigate({ to: ".", search: { collection: id }, resetScroll: true });
  const chosenPlaces = selected ? wonderPlaces(selected.id).filter(site => matchesSiteQuery(site, q)) : [];
  const checked = new Set(visited.map(canonicalSiteKey));
  const toggle = (key: string) => toggleChallenge(visited.find(saved => canonicalSiteKey(saved) === key) ?? key);
  const activeChecklist = wonders.find(item => item.id === checklist);
  const currentIndex = selected ? wonders.findIndex(item => item.id === selected.id) : 0;

  return <div className="nw-page"><SiteHeader /><main>
    {selected && <div className="nw-container nw-switch"><Link to="/wonders-of-the-gambia" search={{}} hash="wonders"><ArrowLeft size={18} />All six wonders</Link><label>Explore another wonder<select value={selected.id} onChange={event => open(event.target.value)}>{wonders.map((item, index) => <option key={item.id} value={item.id}>0{index + 1} · {item.title}</option>)}</select></label></div>}
    <figure className={`nw-cover ${selected ? "nw-cover-collection" : ""}`}>
      <img src={selected?.photo.url ?? wondersHeroPhoto.url} alt={selected?.photo.alt ?? wondersHeroPhoto.alt} width={1792} height={1008} fetchPriority="high" />
      <div className="nw-overlay" /><div className="nw-container nw-cover-copy"><p className="nw-eyebrow">{selected ? `Wonder 0${currentIndex + 1} · ${selected.label}` : "Discover the extraordinary"}</p><h1>{selected ? selected.title : <>Wonders of<br />The Gambia</>}</h1><p>{selected?.subtitle ?? "Extraordinary discoveries. Timeless treasures."}</p><a className="nw-button" href={selected ? "#places" : "#wonders"}>{selected ? "Discover the places" : "Explore the wonders"}<ArrowDown size={17} /></a></div>
    </figure>
    <details className="nw-credits"><summary>Image acknowledgements</summary><p>Cover: Representative Gambian landscape illustration, not a verified site photograph.</p>{wonders.map(item => <p key={item.id}>{item.title}: {item.photo.source ? <a href={item.photo.source} target="_blank" rel="noopener noreferrer">{item.photo.credit}</a> : item.photo.credit}</p>)}</details>
    <section className="nw-container nw-intro"><div><p className="nw-eyebrow">Beyond the familiar</p><h2>{selected ? "A story worth discovering." : <>Extraordinary discoveries.<br /><em>Timeless treasures.</em></>}</h2></div><div>{selected ? <><p>{selected.description}</p><p>{selected.subtitle}</p></> : <><p>Beyond the familiar lies a country filled with extraordinary wonders. From ancient monuments that hold the secrets of past civilisations to majestic trees that have stood through generations — discover the remarkable treasures that make The Gambia truly distinctive.</p><p>Uncover their mysteries, explore their stories and experience a side of The Gambia that few travellers have discovered.</p></>}</div></section>
    {selected ? <>
      <section id="places" className="nw-white"><div className="nw-container"><p className="nw-eyebrow">Explore the collection</p><h2>Places to discover</h2><label className="nw-search">Find a place in this collection<input value={q} placeholder="Search name, NaTAA ID or list number" onChange={event => void navigate({ to: ".", search: { collection: selected.id, q: event.target.value }, replace: true, resetScroll: false })} /></label><p className="nw-result-count" aria-live="polite">{chosenPlaces.length} matching places</p><div className="nw-place-grid">{chosenPlaces.map(site => <SiteCard key={site.key} site={site} label={site.categoryLabel} />)}</div>{!chosenPlaces.length && <p>No matching places. Try another name or clear the search.</p>}
      <div className="nw-original"><h3>Explore the complete story</h3><CollectionLink wonder={selected} /></div></div></section>
      <section className="nw-container nw-section"><div className="nw-passport"><p className="nw-eyebrow">Your discovery achievement</p><h2>{selected.title}</h2><p>Record the places you have visited using your existing NaTAA passport.</p><button className="nw-button" onClick={() => setChecklist(selected.id)}>Update my collection checklist<ArrowRight size={17} /></button></div><div className="nw-next"><button onClick={() => open(wonders[(currentIndex + wonders.length - 1) % wonders.length]!.id)}>← Previous wonder</button><button onClick={() => open(wonders[(currentIndex + 1) % wonders.length]!.id)}>Next wonder →</button></div></section>
    </> : <>
      <section id="wonders" className="nw-white"><div className="nw-container"><p className="nw-eyebrow">Wonders of The Gambia</p><h2>Small country.<br />Extraordinary discoveries.</h2><div className="nw-grid">{wonders.map((wonder, index) => <button key={wonder.id} className="nw-card" aria-label={`Explore ${wonder.title}`} onClick={() => open(wonder.id)}><span className="nw-card-image"><img src={wonder.photo.url} alt={wonder.photo.alt} width={1280} height={720} loading="lazy" /><span className="nw-number">0{index + 1}</span></span><span className="nw-card-body"><strong>{wonder.title}</strong><span>{wonder.subtitle} {wonder.description}</span><b>Explore the collection →</b></span></button>)}</div></div></section>
      <section className="nw-river"><div className="nw-container"><p className="nw-eyebrow">The River That Named a Nation</p><h2>More than a river.<br /><em>The heart of The Gambia.</em></h2><p className="nw-river-lead">It is the country’s defining natural landmark, a source of national identity, a historical gateway and a lifeline for communities.</p><div className="nw-river-grid">{riverSignificance.map((item, index) => { const Icon = [Landmark, Leaf, Compass, Users, Bird, Waves][index] ?? Waves; return <article key={item.title}><span className="nw-icon"><Icon size={20} /></span><h3>{item.title}</h3><p>{item.text}</p></article>; })}</div><button className="nw-button" onClick={() => open("river")}>Discover the Majestic River Gambia<ArrowRight size={18} /></button></div></section>
      <section id="passport" className="nw-container nw-section"><p className="nw-eyebrow">Your personal adventure</p><h2>The Wonders Passport</h2><p className="nw-section-lead">Six wonders. Six stamps. One extraordinary journey. Tick the individual places you have visited. Complete every registered place in a collection to earn its discovery stamp.</p><div className="nw-passport"><div className="nw-passport-top"><div><p className="nw-eyebrow">NaTAA • Discovery passport</p><h3 aria-live="polite">{complete} of 6 wonders discovered</h3></div><button className="nw-button" onClick={() => setChecklist(progress.find(item => !item.complete)?.id ?? "river")}>Continue discovery →</button></div><div className="nw-track"><span style={{ width: `${complete / 6 * 100}%` }} /></div><div className="nw-stamps">{progress.map((item, index) => { const Icon = icons[index] ?? Waves; return <button key={item.id} className={`nw-stamp ${item.complete ? "nw-earned" : ""}`} onClick={() => setChecklist(item.id)} aria-label={`Update ${wonders[index]!.title} checklist`}><Icon /><small>WONDER 0{index + 1}</small><strong>{["River", "Stone circles", "Baobabs", "Niumi", "Hills", "Islands"][index]}</strong><small>{item.complete ? "✓ Collected" : `${item.count} / ${item.total} places`}</small><span className="nw-track"><span style={{ width: `${item.total ? item.count / item.total * 100 : 0}%` }} /></span></button>; })}</div><p>{complete === 6 ? "Congratulations! You have explored all six collections." : "Every stamp brings you closer to discovering the whole collection."}</p></div><p className="nw-note">Uses your existing NaTAA Challenge visits saved on this browser. No second passport or duplicate points.</p></section>
      <section id="challenge" className="nw-white"><div className="nw-container nw-quiz-layout"><div><p className="nw-eyebrow">The discovery challenge</p><h2>How well do you know The Gambia?</h2><p>Travel through six extraordinary stories and put your knowledge to the test. Every answer reveals something new.</p><a href="#wonders">Explore the wonders →</a></div><div className="nw-quiz" aria-live="polite">{question ? <><div className="nw-quiz-top"><span>Question {questionIndex + 1} of 6</span><span>Score: {score}</span></div><div className="nw-quiz-track">{wonderQuestions.map((_, index) => <span key={index} data-active={index <= questionIndex} />)}</div><h3>{question.question}</h3>{question.options.map((option, index) => <button key={option} disabled={answered} className={`nw-quiz-option ${answered && index === question.answer ? "correct" : answered && answers[questionIndex] === index ? "wrong" : ""}`} onClick={() => setAnswers(prev => [...prev, index])}>{String.fromCharCode(65 + index)}. {option}</button>)}{answered && <><p>{answers[questionIndex] === question.answer ? "Correct! " : "Not quite. "}{question.explanation}</p><button className="nw-dark-button" onClick={() => setQuestionIndex(prev => prev + 1)}>{questionIndex === 5 ? "See my results" : "Next challenge →"}</button></>}</> : <><p className="nw-eyebrow">Challenge complete</p><h3>{score} / 6</h3><p>{score === 6 ? "Excellent! You know all six wonders." : "Every discovery adds to your knowledge. Explore the collections and try again."}</p><button className="nw-dark-button" onClick={() => { setAnswers([]); setQuestionIndex(0); }}>Play again ↻</button><p className="nw-note">Quiz results last for this visit; your passport points remain unchanged.</p></>}</div></div></section>
      <section className="nw-container nw-section"><div className="nw-passport"><p className="nw-eyebrow">Your NaTAA explorer journey</p><h2>{level.title}</h2><p className="nw-points">{level.xp} discovery points</p><p>{complete} / 6 collections • {visited.length} recorded discoveries</p><p>Your existing NaTAA Challenge awards 10 points per recorded discovery.</p><Link className="nw-button" to="/challenge">Open my NaTAA Challenge<ArrowRight size={18} /></Link></div></section>
    </>}
    <Dialog open={!!activeChecklist} onOpenChange={value => { if (!value) setChecklist(null); }}><DialogContent className="nw-checklist"><DialogHeader><p className="nw-eyebrow">Your collection checklist</p><DialogTitle>{activeChecklist?.title}</DialogTitle></DialogHeader><p>Which places have you visited? Tick all that apply. These are the same records used in your NaTAA Challenge.</p>{activeChecklist && wonderPlaces(activeChecklist.id).map(site => <label key={site.key}><input type="checkbox" checked={checked.has(site.key)} onChange={() => toggle(site.key)} /><span>{site.title}<small>{site.registryId} · #{site.number}</small></span></label>)}<button className="nw-button" onClick={() => setChecklist(null)}>Return to passport →</button></DialogContent></Dialog>
  </main></div>;
}
function CollectionLink({ wonder }: { wonder: typeof wonders[number] }) {
  return wonder.path === "/sites/$siteId" ? <Link className="nw-text-link" to={wonder.path} params={{ siteId: wonder.siteKey }}>Full profile & sources →</Link>
    : wonder.path === "/wonders/hidden-islands" ? <Link className="nw-text-link" to={wonder.path} search={{ q: "", interest: "All", page: 1, videoQ: "" }}>Full island collection & sources →</Link>
    : <Link className="nw-text-link" to={wonder.path}>Full collection & sources →</Link>;
}
