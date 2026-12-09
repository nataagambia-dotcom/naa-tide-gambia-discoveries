import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { ArrowRight, Camera, Check, Copy, Globe2, HeartHandshake, ShieldCheck, Sparkles, UserRound } from 'lucide-react';
import photography from '@/assets/birding/photography-cover.webp.asset.json';
import { ambassadorChapters, collaborationBrief, creatorDisciplines, creatorSupport, type ChallengeProgramme } from '@/lib/challenge-programmes';

export function ChallengeProgrammes({ programme }: { programme: Exclude<ChallengeProgramme, 'passport'> }) {
  return programme === 'creators' ? <CreatorsProgramme /> : <AmbassadorProgramme />;
}
function CreatorsProgramme() {
  const [discipline, setDiscipline] = useState('Travel Photographers');
  const [name, setName] = useState(''); const [portfolio, setPortfolio] = useState(''); const [idea, setIdea] = useState('');
  const [status, setStatus] = useState('');
  const brief = collaborationBrief(name, portfolio, discipline, idea);
  const copy = async () => {
    try { await navigator.clipboard.writeText(brief); setStatus('Brief copied. Nothing has been sent to NaTAA.'); }
    catch { setStatus('Copy is unavailable here. Select and copy the preview text instead.'); }
  };
  return <div className="initiative-content">
    <section className="initiative-hero">
      <div><p className="initiative-eyebrow">Open call for creators</p><h1>Tell the story of<br /><em>The Smiling Coast.</em></h1><p>Calling all creators. The Gambia awaits. Bring your lens, your curiosity and your voice to a country filled with places, people, culture and quiet wonders.</p><a className="initiative-action" href="#creator-brief">Prepare your collaboration brief <ArrowRight aria-hidden /></a><span className="initiative-small">Photographers · Filmmakers · Storytellers · Global & diaspora voices</span></div>
      <figure><img src={photography.url} alt="Illustration of a traveller and local guide photographing birds beside a Gambian mangrove creek" width={1536} height={1024} fetchPriority="high" /><figcaption>NaTAA Gambia · AI illustration, not an appointed creator or programme member.</figcaption></figure>
    </section>
    <section className="initiative-section"><p className="initiative-eyebrow">Why The Gambia?</p><h2>One nation.<br />A world of perspectives.</h2><p className="initiative-lead">Discover a destination beyond the familiar frame. From ancient stone circles and riverside villages to living mangroves and the beauty of the Green Season, there are stories waiting to be told with care.</p>
      <div className="initiative-values">{[[Globe2, 'Authentic Access', 'Move beyond the usual tourist trail, guided by local knowledge and community permissions.'], [Camera, 'Fresh Stories', 'Find new perspectives in heritage, food, nature and everyday Gambian life.'], [HeartHandshake, 'Meaningful Collaboration', 'Respectful storytelling and cultural accuracy matter just as much as a beautiful image.']].map(([Icon, title, text]) => {
        const ValueIcon = Icon as typeof Globe2; return <article key={String(title)}><ValueIcon aria-hidden /><h3>{String(title)}</h3><p>{String(text)}</p></article>;
      })}</div>
    </section>
    <section className="initiative-support"><p className="initiative-eyebrow">What you can expect</p><h2>Create with context.<br />Collaborate with purpose.</h2><p>Opportunities depend on availability and mutual agreement. Travel, hosting, payments and access are not guaranteed.</p><div>{creatorSupport.map(([title, text], i) => <article key={title}><span>{String(i + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="initiative-section"><p className="initiative-eyebrow">Who we’re looking for</p><h2>Many talents. One shared curiosity.</h2><p>Emerging voices and established professionals are welcome. Choose your creative focus to personalise your brief.</p><div className="initiative-chips" aria-label="Your creative focus">{creatorDisciplines.map(d => <button type="button" key={d} aria-pressed={discipline === d} onClick={() => setDiscipline(d)}>{discipline === d && <Check aria-hidden />}{d}</button>)}</div></section>
    <section className="initiative-story-paths"><h2>Find the story only you can tell.</h2><div><Link to="/birding-hotspots">Nature through your lens <ArrowRight aria-hidden /></Link><Link to="/off-season">The Green Season, reimagined <ArrowRight aria-hidden /></Link><Link to="/stories">People, memory & living heritage <ArrowRight aria-hidden /></Link></div></section>
    <section id="creator-brief" className="initiative-brief"><div><p className="initiative-eyebrow">Ready to create with us?</p><h2>Your voice.<br />Your next Gambian story.</h2><p>Prepare a short introduction to your work and the story you want to tell. This is a local draft, not an application submission. Your details are not stored or sent.</p><p className="initiative-notice">Application delivery is not open yet. NaTAA’s monitored creator contact is awaiting confirmation.</p></div>
      <div className="initiative-brief-fields"><label>Your creator name<input value={name} onChange={e => setName(e.target.value)} autoComplete="name" /></label><label>Portfolio or social profile<input type="url" value={portfolio} onChange={e => setPortfolio(e.target.value)} placeholder="https://" /></label><label>Your story idea<textarea rows={4} value={idea} onChange={e => setIdea(e.target.value)} /></label><details><summary>Preview my collaboration brief</summary><pre>{brief}</pre></details><button type="button" className="initiative-action" onClick={() => void copy()}><Copy aria-hidden />Copy my brief</button><p role="status">{status}</p></div>
    </section>
    <ProgrammeCare />
  </div>;
}
function AmbassadorProgramme() {
  return <div className="initiative-content">
    <section className="ambassador-hero"><div><p className="initiative-eyebrow">NaTAA Gambia Ambassador Programme</p><h1>A voice for The Gambia.<br /><em>A connection to the world.</em></h1><p>Celebrating the voices that champion Gambian tourism, culture, heritage and national identity. Meet the personality, discover the journey and follow the stories behind the role.</p><a className="initiative-action" href="#ambassador-story">Explore the programme <ArrowRight aria-hidden /></a></div><aside><UserRound aria-hidden /><span>Official ambassador</span><h2>The next chapter<br />starts here.</h2><p>Our ambassador will be announced here.</p><b>Announcement pending</b></aside></section>
    <section className="initiative-section"><p className="initiative-eyebrow">More than a title</p><h2>Representation with purpose.</h2><p className="initiative-lead">A meaningful connection between the nation and the world — grounded in real places, living culture and the communities who keep Gambian heritage alive.</p><div className="initiative-values"><article><Globe2 aria-hidden /><h3>Celebrate identity</h3><p>Share the country’s heritage, creativity and diversity with context and pride.</p></article><article><HeartHandshake aria-hidden /><h3>Champion community</h3><p>Listen to local voices and recognise the people behind each experience.</p></article><article><ShieldCheck aria-hidden /><h3>Inspire responsible travel</h3><p>Encourage care for culture, wildlife and the places visitors come to discover.</p></article></div></section>
    <section id="ambassador-story" className="ambassador-chapters"><div><p className="initiative-eyebrow">The journey behind the name</p><h2>Discover every<br />chapter.</h2><p>Open a chapter to see how the ambassador’s story will be presented. Personal profiles, messages and honours await an official announcement.</p><Sparkles aria-hidden /></div><div>{ambassadorChapters.map(([title, text], i) => <details key={title}><summary><span>{String(i + 1).padStart(2, '0')}</span>{title}</summary><p>{text}</p></details>)}</div></section>
    <section className="initiative-story-paths"><h2>While the story unfolds, begin your own.</h2><p>You don’t need an appointment to discover The Gambia with care.</p><div><Link to="/challenge" search={{ programme: 'passport' }}>Open my Explorer Passport <ArrowRight aria-hidden /></Link><Link to="/tourism-sites">Discover the places behind the stories <ArrowRight aria-hidden /></Link><Link to="/challenge" search={{ programme: 'creators' }}>Explore the Creator Network <ArrowRight aria-hidden /></Link></div></section><ProgrammeCare />
  </div>;
}
function ProgrammeCare() {
  return <aside className="initiative-care"><ShieldCheck aria-hidden /><div><strong>Good stories begin with respect.</strong><p>Seek permission before photographing people or ceremonies. Follow local guidance, credit your sources, respect wildlife and agree on access and collaboration terms in advance.</p></div></aside>;
}
