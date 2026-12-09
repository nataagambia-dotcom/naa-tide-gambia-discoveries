import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { Plus, Send, Trash2, ArrowRight, Camera, Check, Copy, Globe2, HeartHandshake, ShieldCheck, Sparkles, UserRound } from 'lucide-react';
import photography from '@/assets/birding/photography-cover.webp.asset.json';
import { ambassadorChapters, applicationErrors, collaborationBrief, participationModes, socialPlatforms, type CreatorApplication, creatorDisciplines, creatorSupport, type ChallengeProgramme } from '@/lib/challenge-programmes';

export function ChallengeProgrammes({ programme }: { programme: Exclude<ChallengeProgramme, 'passport'> }) {
  return programme === 'creators' ? <CreatorsProgramme /> : <AmbassadorProgramme />;
}
function CreatorsProgramme() {
  const [discipline, setDiscipline] = useState('Travel Photographers');
  const [form, setForm] = useState<Omit<CreatorApplication, 'discipline'>>({ name: '', country: '', email: '', whatsapp: '', links: [{ platform: 'Instagram', url: '' }], mode: 'self', partnerName: '', partnerLink: '' , idea: '' });
  const [status, setStatus] = useState(''); const [errors, setErrors] = useState<string[]>([]);
  const app = { ...form, discipline };
  const brief = collaborationBrief(app);
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm(f => ({ ...f, [k]: v }));
  const setLink = (i: number, patch: Partial<{ platform: string; url: string }>) => set('links', form.links.map((l, j) => j === i ? { ...l, ...patch } : l));
  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault(); const e = applicationErrors(app); setErrors(e);
    if (e.length) { setStatus(''); return; }
    try { await navigator.clipboard.writeText(brief); } catch { /* clipboard unavailable */ }
    setStatus('Your application is complete and copied. It has not been sent yet — NaTAA’s creator inbox opens soon, so please keep this copy.');
  };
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
    <section id="creator-brief" className="initiative-brief"><div><p className="initiative-eyebrow">Ready to create with us?</p><h2>Your voice.<br />Your next Gambian story.</h2><p>Prepare a short introduction to your work and the story you want to tell. Listing your accounts takes a minute — add as many as you like.</p><p className="initiative-notice">Application delivery is not open yet. NaTAA’s monitored creator contact is awaiting confirmation.</p></div>
      <form className="initiative-brief-fields" onSubmit={e => void submit(e)} noValidate>
        <label>Your creator name<input value={form.name} onChange={e => set('name', e.target.value)} autoComplete="name" required /></label>
        <label>Your country<input value={form.country} onChange={e => set('country', e.target.value)} autoComplete="country-name" required /></label>
        <div className="initiative-two"><label>Email<input type="email" value={form.email} onChange={e => set('email', e.target.value)} autoComplete="email" required /></label><label>WhatsApp (with country code)<input type="tel" value={form.whatsapp} onChange={e => set('whatsapp', e.target.value)} autoComplete="tel" placeholder="+220 …" /></label></div>
        <fieldset className="initiative-links"><legend>Your social media accounts</legend>
          {form.links.map((l, i) => <div key={i} className="initiative-link-row"><select aria-label={`Platform ${i + 1}`} value={l.platform} onChange={e => setLink(i, { platform: e.target.value })}>{socialPlatforms.map(p => <option key={p}>{p}</option>)}</select><input type="url" aria-label={`${l.platform} link`} value={l.url} onChange={e => setLink(i, { url: e.target.value })} placeholder="https://" />{form.links.length > 1 && <button type="button" aria-label={`Remove ${l.platform} link`} onClick={() => set('links', form.links.filter((_, j) => j !== i))}><Trash2 aria-hidden /></button>}</div>)}
          <button type="button" className="initiative-add" onClick={() => set('links', [...form.links, { platform: socialPlatforms.find(p => !form.links.some(l => l.platform === p)) ?? 'Other', url: '' }])}><Plus aria-hidden />Add another account</button>
        </fieldset>
        <fieldset className="initiative-modes"><legend>How would you like to take part?</legend>{participationModes.map(m => <label key={m.id} className={form.mode === m.id ? 'is-on' : ''}><input type="radio" name="mode" checked={form.mode === m.id} onChange={() => set('mode', m.id)} /><span><strong>{m.label}</strong><small>{m.note}</small></span></label>)}</fieldset>
        {form.mode !== 'self' && <div className="initiative-two"><label>{form.mode === 'nominate' ? 'Creator you are nominating' : 'Creator you are joining'}<input value={form.partnerName} onChange={e => set('partnerName', e.target.value)} /></label><label>Their social link<input type="url" value={form.partnerLink} onChange={e => set('partnerLink', e.target.value)} placeholder="https://" /></label></div>}
        <label>Your story idea<textarea rows={4} value={form.idea} onChange={e => set('idea', e.target.value)} required /></label>
        <details><summary>Preview my application</summary><pre>{brief}</pre></details>
        {errors.length > 0 && <ul className="initiative-errors" role="alert">{errors.map(e => <li key={e}>{e}</li>)}</ul>}
        <button type="submit" className="initiative-action"><Send aria-hidden />Submit</button><p role="status">{status}</p></form>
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
