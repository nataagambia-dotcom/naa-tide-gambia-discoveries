import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import heroes from "@/data/town-heroes.json";

type Pic = { src: string; credit: string; source?: string; alt: string };
const towns = heroes as Record<string, Pic>;

// Openly licensed photos from Wikimedia Commons, checked to show The Gambia.
const P = {
  stMary: { src: "https://upload.wikimedia.org/wikipedia/commons/0/09/Saint_Mary%27s_Anglican_Cathedral_%28Banjul%29_2007.jpg", alt: "St Mary's Anglican Cathedral, Banjul", credit: "Photo: Radosław Botev / Wikimedia Commons (CC BY 3.0 PL)", source: "https://commons.wikimedia.org/wiki/File:Saint_Mary%27s_Anglican_Cathedral_(Banjul)_2007.jpg" },
  wesley: { src: "https://upload.wikimedia.org/wikipedia/commons/2/27/Wesley_church%2C_Bathurst_%28Banjul%29%2C_Gambia_1904.jpg", alt: "Wesley Methodist Church, Bathurst (Banjul), in 1904", credit: "Photo: Unknown author, 1904 / Wikimedia Commons (Public domain)", source: "https://commons.wikimedia.org/wiki/File:Wesley_church,_Bathurst_(Banjul),_Gambia_1904.jpg" },
  basse: { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Catholic_Church_in_Basse%2C_The_Gambia_%284321172501%29.jpg/1920px-Catholic_Church_in_Basse%2C_The_Gambia_%284321172501%29.jpg", alt: "Catholic church in Basse, The Gambia", credit: "Photo: Barry Pousman / Wikimedia Commons (CC BY 2.0)", source: "https://commons.wikimedia.org/wiki/File:Catholic_Church_in_Basse,_The_Gambia_(4321172501).jpg" },
  georgetown: { src: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Stamp_of_Gambia_-_1971_-_Colnect_367141_-_Church_Georgetown.jpeg", alt: "1971 Gambian stamp showing the Methodist church at Georgetown (Janjanbureh)", credit: "Stamp: Gampost, 1971 / Wikimedia Commons (Public domain)", source: "https://commons.wikimedia.org/wiki/File:Stamp_of_Gambia_-_1971_-_Colnect_367141_-_Church_Georgetown.jpeg" },
} satisfies Record<string, Pic>;

function areaPhoto(town: string): Pic {
  const t = towns[town]!;
  return { ...t, credit: `Area photo · ${t.credit}` };
}

function Photo({ p, eager }: { p: Pic; eager?: boolean }) {
  return <figure className="ht-photo"><img src={p.src} alt={p.alt} width={1200} height={800} loading={eager ? "eager" : "lazy"} /><figcaption>{p.source ? <a href={p.source} target="_blank" rel="noopener noreferrer">{p.credit}</a> : p.credit}</figcaption></figure>;
}

type Church = { name: string; place: string; note: string; photo: Pic; siteKey?: string; id?: string };
type Denomination = { id: string; name: string; body: string; intro: string; tone: string; churches: Church[] };

const denominations: Denomination[] = [
  { id: "catholic", name: "Roman Catholic", body: "Diocese of Banjul", tone: "ch-catholic", intro: "The largest Christian community in The Gambia, with parishes from the capital to the upper river, and a long tradition of schools, clinics and pastoral care.", churches: [
    { name: "Cathedral of Our Lady of the Assumption", place: "Banjul", note: "Built 1913–1916 and seat of the Diocese of Banjul. Pope John Paul II visited on 23 February 1992.", photo: areaPhoto("banjul"), siteKey: "NATAA-ID-P013", id: "NATAA-P013" },
    { name: "Star of the Sea Parish", place: "Bakau", note: "A coastal parish close to Cape Point and the Bakau hotels.", photo: areaPhoto("bakau") },
    { name: "St Therese's Parish & Gambia Pastoral Institute", place: "Kanifing", note: "A major parish hub with diocesan offices and a retreat and formation centre.", photo: areaPhoto("kanifing") },
    { name: "St Anthony's Parish", place: "Kololi", note: "The nearest Catholic parish to the Senegambia hotel strip — handy for coastal visitors.", photo: areaPhoto("kololi") },
    { name: "St Peter's Parish & Junior Seminary", place: "Lamin", note: "A historic mission complex with a seminary and technical school near Abuko.", photo: areaPhoto("lamin") },
    { name: "Parish of the Resurrection", place: "Brikama", note: "A leading West Coast Region parish with active youth and choir ministries.", photo: areaPhoto("brikama") },
    { name: "Sacred Heart Parish", place: "Bansang", note: "An upcountry river parish on the Central River Region faith trail.", photo: areaPhoto("bansang") },
    { name: "Catholic Church, Basse", place: "Basse", note: "The Catholic community of the Upper River Region's busy market town.", photo: P.basse },
  ] },
  { id: "anglican", name: "Anglican", body: "Diocese of The Gambia", tone: "ch-anglican", intro: "Anglican worship in The Gambia reaches back to the colonial founding of Bathurst, today's Banjul.", churches: [
    { name: "St Mary's Anglican Cathedral", place: "Banjul", note: "The historic colonial-era cathedral in central Banjul and mother church of the Anglican Diocese of The Gambia.", photo: P.stMary, siteKey: "NATAA-ID-P011", id: "NATAA-P011" },
    { name: "Kristikunda Anglican Mission", place: "Near Basse, Upper River Region", note: "A historic upcountry Anglican mission station and community.", photo: areaPhoto("basse") },
  ] },
  { id: "methodist", name: "Methodist", body: "Methodist Church The Gambia", tone: "ch-methodist", intro: "Methodist missionaries arrived in the early 1820s and shaped education in Banjul and up the river.", churches: [
    { name: "Wesley Methodist Church (Banjul Methodist Church)", place: "Banjul", note: "A cornerstone of early Methodist mission history and education in Banjul.", photo: P.wesley, siteKey: "NATAA-ID-P014", id: "NATAA-P014" },
    { name: "Bethel Methodist Church", place: "Banjul", note: "A long-established Banjul congregation in the historic city centre.", photo: areaPhoto("banjul") },
    { name: "Bakau Methodist Church", place: "Bakau", note: "A coastal Methodist congregation near Cape Point.", photo: areaPhoto("bakau") },
    { name: "Brikama Methodist Church", place: "Brikama", note: "An active West Coast Region congregation known for youth and choir life.", photo: areaPhoto("brikama") },
    { name: "Janjanbureh Methodist Church", place: "Janjanbureh", note: "A river-island landmark of the upcountry Methodist mission, pictured on a 1971 Gambian stamp.", photo: P.georgetown },
  ] },
  { id: "evangelical", name: "Evangelical, Baptist & Pentecostal", body: "Fellowships across the country", tone: "ch-evangelical", intro: "Lively evangelical, Baptist and Pentecostal fellowships meet across the Kombos and upcountry, many with gospel music and English-language worship.", churches: [
    { name: "Evangelical & Pentecostal fellowships", place: "Greater Banjul & the Kombos", note: "Many congregations meet in Serrekunda, Kanifing, Brusubi and beyond. A verified list is being prepared with the churches themselves.", photo: areaPhoto("serrekunda") },
  ] },
];

const pillars = [
  ["Historic Churches & Cathedrals", "Christian landmarks, architecture, missionary history and religious heritage."],
  ["Meet Religious Leaders", "Arrange meaningful encounters with bishops, pastors, priests and church leaders."],
  ["Worship & Fellowship", "Attend Sunday services, Mass, prayer gatherings and fellowship programmes."],
  ["Missionary Heritage", "The history of Christian missions in education, healthcare and community development."],
  ["Pilgrimage & Spiritual Retreats", "Reflection, prayer, spiritual renewal and organised faith journeys."],
  ["Faith-Based Volunteerism", "Connect with Christian charities and community development initiatives."],
  ["Christian Festivals", "Christmas, Easter, church anniversaries, gospel concerts and special events."],
  ["Faith & Peaceful Coexistence", "How Christian and Muslim communities live side by side in The Gambia."],
];

const trails = [
  { t: "Banjul Historic Cathedrals Walk", d: "Half day", r: "Our Lady of the Assumption Cathedral → St Mary's Anglican Cathedral → Wesley Methodist Church, with Arch 22 and Banjul's heritage quarter." },
  { t: "Coastal Parish & Mission School Trail", d: "Full day", r: "Kololi (St Anthony's) → Bakau (Star of the Sea) → Kanifing (St Therese's & GPI) → Lamin (St Peter's)." },
  { t: "River Mission & Reconciliation Trail", d: "Multi-day", r: "Albreda/Juffureh → Farafenni → Janjanbureh Methodist Church → Bansang → Basse." },
];

export const Route = createFileRoute("/christian-heritage")({ staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Christian Heritage & Faith Tourism | NaTAA Gambia" },
    { name: "description", content: "Historic cathedrals, living congregations and peaceful coexistence. Discover The Gambia's Christian heritage and churches of every denomination." },
    { property: "og:title", content: "Christian Heritage & Faith Tourism — NaTAA Gambia" },
    { property: "og:description", content: "Come in Faith. Connect in Fellowship. Leave Inspired." },
    { property: "og:image", content: P.stMary.src },
    { name: "twitter:image", content: P.stMary.src },
  ] }),
  component: ChristianPage,
});

function ChristianPage() {
  return <div className="min-h-screen bg-background"><SiteHeader />
    <main className="ht-main">
      <section className="ht-hero">
        <div className="ht-hero-copy">
          <p className="ht-crumb"><Link to="/themes/$theme" params={{ theme: "religious-spiritual-travel" }}>Religious &amp; Spiritual Travel</Link> / Christian Heritage</p>
          <p className="ht-eyebrow">NaTAA Gambia · Spiritual Journeys</p>
          <h1>Christian Heritage &amp; Faith Tourism</h1>
          <p className="ht-lede">Come in Faith. Connect in Fellowship. Leave Inspired.</p>
          <p>Beyond its golden beaches, vibrant markets and remarkable landscapes, The Gambia offers another journey — a journey of faith. Step inside historic churches, discover the legacy of Christian missions and worship alongside local congregations.</p>
          <a href="#together" className="ht-cta">Your journey of faith begins here <ChevronDown /></a>
        </div>
        <Photo p={P.stMary} eager />
      </section>

      <nav className="ht-nav" aria-label="Page chapters">
        {[["together", "Faiths side by side"], ["welcome", "A church that welcomes"], ["explore", "Ways to explore"], ["churches", "Churches by denomination"], ["trails", "Faith trails"], ["encounter", "Faith encounter"]].map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}
      </nav>

      <section id="together" className="ht-why">
        <p className="ht-eyebrow">A Secular Nation, A Shared Home</p>
        <h2>Different faiths. One Smiling Coast.</h2>
        <p className="ht-why-intro"><strong>The Gambia is a secular state</strong>, and Christians and Muslims have lived side by side here for as long as the nation has existed. Families often include members of both faiths; neighbours share Christmas meals and Tobaski feasts; and greetings of peace cross every street.</p>
        <p className="ht-why-intro">For the Christian traveller, that means freedom to worship, warm hospitality and a rare chance to see interfaith harmony lived out every day — from Banjul's cathedrals to small parishes far up the river.</p>
      </section>

      <section id="welcome" className="ht-chapter">
        <Photo p={P.wesley} />
        <div className="ht-chapter-copy">
          <p className="ht-eyebrow">The Church &amp; Tourism</p>
          <h2>A church that opens its doors to travellers</h2>
          <p>As Fr. Edu Gomez of the Parish of the Resurrection, Brikama, wrote in The Point, the church's pastoral role in tourism is first of all to <em>welcome</em> — like the pilgrims who were received and heard the good news in their own languages at Pentecost (Acts 2:5–12).</p>
          <p>Each tourist season, visitors seek out the Catholic and Anglican cathedrals in Banjul to admire their architecture and history, and many join Sunday worship, enjoying its distinctive music. The church encourages respectful cultural exchange, so that meeting through tourism enriches both visitor and host.</p>
          <aside className="ht-tip"><strong>Source</strong><a href="https://thepoint.gm/africa/gambia/article/the-pastoral-role-of-the-church-in-the-tourism-industry" target="_blank" rel="noopener noreferrer">“The pastoral role of the Church in the Tourism industry”, The Point, 5 Oct 2011</a></aside>
        </div>
      </section>

      <section id="explore" className="ht-why">
        <p className="ht-eyebrow">Discover Faith Beyond Borders</p>
        <h2>Ways to experience Christian Gambia</h2>
        <div className="ch-pillars">{pillars.map(([t, d], i) => <article key={t}><span>{String(i + 1).padStart(2, "0")}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
      </section>

      <section id="churches" className="ht-why">
        <p className="ht-eyebrow">Christian Churches &amp; Worship Directory</p>
        <h2>Churches by denomination</h2>
        <nav className="ch-denoms" aria-label="Denominations">{denominations.map(d => <a key={d.id} href={`#${d.id}`} className={d.tone}>{d.name} <small>({d.churches.length})</small></a>)}</nav>
        {denominations.map(d => <div key={d.id} id={d.id} className={`ch-group ${d.tone}`}>
          <header><h3>{d.name}</h3><p className="ch-body">{d.body}</p><p>{d.intro}</p></header>
          <div className="ch-grid">{d.churches.map(c => <article key={c.name} className="ch-card">
            <Photo p={c.photo} />
            <div>
              {c.id ? <p className="ch-id">{c.id}</p> : null}
              <h4>{c.name}</h4>
              <p className="ch-place"><MapPin aria-hidden /> {c.place}</p>
              <p>{c.note}</p>
              {c.siteKey ? <Link to="/sites/$siteId" params={{ siteId: c.siteKey }} className="ch-link">Open heritage profile <ArrowRight /></Link>
                : <a className="ch-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${c.name}, ${c.place}, The Gambia`)}`} target="_blank" rel="noopener noreferrer">Find on Google Maps <ArrowRight /></a>}
            </div>
          </article>)}</div>
        </div>)}
        <aside className="ht-tip"><strong>Please note</strong>Service times, clergy contacts and visit arrangements are being verified directly with each church before they are published. Photos marked “Area photo” show the town, not the church itself.</aside>
        <p className="ch-more">Also in the heritage register: <Link to="/sites/$siteId" params={{ siteId: "NATAA-ID-P010" }}>Banjul Cathedral Quarter (NATAA-P010)</Link> · <Link to="/sites/$siteId" params={{ siteId: "NATAA-ID-P016" }}>Banjul Christian Cemetery &amp; Memorial Ground (NATAA-P016)</Link></p>
      </section>

      <section id="trails" className="ht-why">
        <p className="ht-eyebrow">Faith &amp; Heritage Trails</p>
        <h2>Follow the footsteps of the missions</h2>
        <div className="ch-trails">{trails.map(t => <article key={t.t}><p className="ch-body">{t.d}</p><h3>{t.t}</h3><p>{t.r}</p></article>)}</div>
      </section>

      <section id="encounter" className="ht-chapter ht-flip">
        <Photo p={P.basse} />
        <div className="ht-chapter-copy">
          <p className="ht-eyebrow">Connect Through Faith</p>
          <h2>Different nations. Shared faith. Meaningful encounters.</h2>
          <p>Visiting pastors, bishops, church delegations, choirs and mission teams can ask NaTAA Gambia to help arrange courtesy visits, Sunday fellowship, retreats and joint community outreach — with the Catholic Diocese of Banjul, the Anglican Diocese, the Methodist Church and the Gambia Christian Council.</p>
          <p>Whether you travel alone, with family, as a church group or on a spiritual retreat, add the churches and trails to your trip and our verified guides will take you there.</p>
          <aside className="ht-tip"><strong>Good to know</strong>All meetings and special visits are subject to confirmation by the relevant church or institution.</aside>
          <Link to="/trip-planner" className="ht-cta">Plan your faith journey <ArrowRight /></Link>
        </div>
      </section>
    </main>
  </div>;
}
