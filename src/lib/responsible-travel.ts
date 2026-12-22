import { homeVisuals } from "@/lib/home-visuals";
import { tourismSites } from "@/lib/tourism";
import experience from "@/data/experience.json";

export type RtPhoto = { url: string; alt: string; credit: string; source?: string; licenseUrl?: string };
export const responsibleHeroes = {
  eco: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Mandina_Lodges%2C_The_Gambia_%2816035682540%29.jpg/1920px-Mandina_Lodges%2C_The_Gambia_%2816035682540%29.jpg", alt: "A boat moored beside the mangroves at Mandina Lodges, Makasutu", credit: "Photo: Mark Hodson Photos / Wikimedia Commons (CC BY 2.0)", source: "https://commons.wikimedia.org/wiki/File:Mandina_Lodges,_The_Gambia_(16035682540).jpg", licenseUrl: "https://creativecommons.org/licenses/by/2.0" },
  sustainable: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Man_die_aan_het_batikken_is_en_schildert_in_Banjul_Gambia.JPG/1920px-Man_die_aan_het_batikken_is_en_schildert_in_Banjul_Gambia.JPG", alt: "A batik artist at work in Banjul", credit: "Photo: Peter van der Sluijs / Wikimedia Commons (CC BY-SA 4.0)", source: "https://commons.wikimedia.org/wiki/File:Man_die_aan_het_batikken_is_en_schildert_in_Banjul_Gambia.JPG", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  regenerative: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Gambian_Rice_Fields.jpg/1920px-Gambian_Rice_Fields.jpg", alt: "Women transplanting rice in the Upper River Region", credit: "Photo: Sheena / Wikimedia Commons (Public domain)", source: "https://commons.wikimedia.org/wiki/File:Gambian_Rice_Fields.jpg" },
} satisfies Record<string, RtPhoto>;

/** The three ways in, shown on the homepage and linked between the pages. */
export const responsiblePaths = [
  { id: "eco", to: "/ecotourism", title: "Eco Travel", line: "Activities that connect you to nature", intro: "Paddle silent mangrove creeks, walk gallery forests alive with monkeys and count bee-eaters at dawn — The Gambia packs over 600 bird species and a network of protected parks and wetlands into one river-long country.", photo: responsibleHeroes.eco },
  { id: "sustainable", to: "/sustainable-tourism", title: "Sustainable Travel", line: "Travel lightly and support local communities", intro: "Stay locally, eat what the season brings, buy from the hands that made it. Small choices keep the Smiling Coast smiling for the people who call it home.", photo: responsibleHeroes.sustainable },
  { id: "regenerative", to: "/regenerative-travel", title: "Regenerative Travel", line: "Travel that gives back — restore nature and strengthen livelihoods", intro: "Go beyond leaving no trace. Plant mangroves, cook with village women and learn from cultural custodians — and leave The Gambia better than you found it.", photo: responsibleHeroes.regenerative },
] as const;

const realMangroves = experience.regenerative[4]!.photo;
const overrides: Record<string, RtPhoto> = {
  "NATAA-ID-G064": { ...homeVisuals.canoe, alt: "Representative photo: a canoe journey through a Gambian mangrove creek" },
  "NATAA-ID-G105": { ...responsibleHeroes.eco, alt: "Representative photo: a canoe on a quiet Gambian river creek" },
  "NATAA-ID-G046": { ...homeVisuals.birdlife, alt: "Representative photo: a carmine bee-eater above a Gambian wetland" },
  "NATAA-ID-G006": { url: realMangroves.url, alt: "Representative photo: mangroves in The Gambia", credit: `${realMangroves.artist} (${realMangroves.license})`, source: realMangroves.page },
};

const picks: { key: string; why: string; doing: string; flagship?: string }[] = [
  { key: "NATAA-ID-G012", why: "The Gambia's first protected area — a pocket of gallery forest and crocodile pools minutes from the coast, loud with red colobus, green monkeys and hornbills.", doing: "Protected since 1968, with a rehabilitation centre for orphaned animals.", flagship: "The Gambia's first protected nature reserve, since 1968 — and NaTAA's foundational ecotourism site." },
  { key: "NATAA-ID-G042", why: "Lagoons, dunes and coastal scrub where ospreys, gulls and terns gather — one of West Africa's most rewarding birding walks.", doing: "A protected coastal reserve managed together with the offshore Bijol Islands." },
  { key: "NATAA-ID-G083", why: "Wild riverside savanna and mangrove where bushbuck, warthogs and baboons roam and the river view from Tubabkollon point stops you still.", doing: "A national park safeguarding one of the country's largest remaining wilderness areas." },
  { key: "NATAA-ID-G064", why: "Glide by pirogue through palm-fringed bolongs, then walk sacred forest with local guides who tell its stories.", doing: "A forest restored from degraded land and run with the surrounding communities." },
  { key: "NATAA-ID-G093", why: "Vast creeks and tidal flats sheltering wood storks, pelicans and manatees — the river at its wildest.", doing: "The Gambia's first Ramsar Wetland of International Importance." },
  { key: "NATAA-ID-G105", why: "Watch from the boat as chimpanzees move through the island forests of the River Gambia National Park.", doing: "Islands closed to visitors on foot, protecting rehabilitated chimpanzees." },
  { key: "NATAA-ID-G066", why: "Sunsets over endless mangrove channels, oyster gatherers at work and a stilted lodge over the water.", doing: "Community river tourism that keeps income in riverside villages." },
  { key: "NATAA-ID-G019", why: "A coastal forest trail with curious monkeys and over a hundred bird species, a short walk from the beach hotels.", doing: "A forest park where feeding wildlife is discouraged to keep animals wild." },
  { key: "NATAA-ID-G046", why: "Freshwater pools by the sea at the country's southern tip, famed among birders for rare migrants.", doing: "Community-supported wetland monitoring and bird ringing." },
  { key: "NATAA-ID-G006", why: "A vast mangrove maze beside Banjul where kingfishers hunt and women harvest oysters by canoe.", doing: "A protected wetland where community oyster harvesters practise rotational, sustainable gathering." },
];

export const ecoDestinations = picks.flatMap((p, i) => {
  const site = tourismSites.find(s => s.key === p.key);
  if (!site) return [];
  const own = site.photos[0];
  const photo: RtPhoto = overrides[p.key] ?? (own ? { url: own.url, alt: own.alt, credit: own.credit, ...(own.source ? { source: own.source } : {}), ...(own.licenseUrl ? { licenseUrl: own.licenseUrl } : {}) } : responsibleHeroes.eco);
  return [{ rank: i + 1, key: site.key, title: site.title, region: site.region, why: p.why, doing: p.doing, photo, ...(p.flagship ? { flagship: p.flagship } : {}) }];
});

/** Five ways to travel well — inspired by the care principles used by leading destinations. */
export const travelWellPrinciples = [
  { title: "Embrace culture", text: "Greet first — a handshake and “Salaam aleikum” opens every door. Dress modestly away from the beach, ask before photographing people, and learn a few words of Mandinka or Wolof.", photo: homeVisuals.wedding },
  { title: "Celebrate community", text: "Hire local guides, eat at family-run chop shops, buy batik and carvings direct from makers at the craft markets, and stay in community lodges upriver.", photo: homeVisuals.crafts },
  { title: "Preserve place", text: "Refill a bottle instead of buying plastic, keep to marked trails, take litter home from beaches and creeks, and leave shells, stones and artefacts where they lie.", photo: homeVisuals.sanyang },
  { title: "Respect wildlife", text: "Watch from a distance, never feed monkeys or crocodiles, keep quiet in bird hides and choose boat operators who don't chase dolphins, hippos or chimpanzees.", photo: homeVisuals.birdlife },
  { title: "Take care", text: "Drink bottled or filtered water, carry sun protection, use registered guides and travel with respect for the heat, the tides and the rainy season.", photo: homeVisuals.canoe },
] as const;

export const sustainableActions = [
  { title: "Stay local", text: "Choose eco-lodges and community camps that employ villagers, source food nearby and run on solar power." },
  { title: "Eat the season", text: "Domoda, benachin and fish straight off Tanji's boats travel metres, not continents." },
  { title: "Buy the real thing", text: "Handmade batik, baskets and carvings support artisans — and carry a story home." },
  { title: "Move gently", text: "Share taxis, ride ferries and river boats, cycle village tracks and walk town centres." },
  { title: "Off-season love", text: "Visit in the green season: fewer crowds, lush landscapes and year-round income for families." },
  { title: "Give wisely", text: "Support registered community projects rather than handing gifts to children in the street." },
];

export const creditOf = (p: RtPhoto) => ({ label: p.alt, credit: p.credit, ...(p.source ? { source: p.source } : {}), ...(p.licenseUrl ? { licenseUrl: p.licenseUrl } : {}) });
