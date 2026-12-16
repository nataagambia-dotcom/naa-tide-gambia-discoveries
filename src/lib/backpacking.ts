import { findSite, type TourismSite } from "@/lib/tourism";

/** Backpacking The Gambia — owner-supplied editorial trails. Stops join active registry places by permanent key; budgets are the owner's estimates, never quotes. */
export type BackpackingTrailFilter = "short" | "upriver" | "coastal";
export type BackpackingStyle = "soft" | "nature";
export type BackpackingTone = "green" | "blue" | "red" | "gold";

export const backpackingTrailFilters: { id: BackpackingTrailFilter; label: string }[] = [
  { id: "short", label: "2–4 Days" },
  { id: "upriver", label: "5–7 Days Upriver" },
  { id: "coastal", label: "Coastal & River" },
];
export const backpackingStyles: { id: BackpackingStyle; label: string }[] = [
  { id: "soft", label: "Soft Adventure & Culture" },
  { id: "nature", label: "Nature & Bush Outings" },
];

type StopDefinition = { name: string; detail: string; keys: string[] };
type RouteDefinition = {
  id: string; title: string; duration: string; region: string; tags: BackpackingTrailFilter[]; style: BackpackingStyle; styleLabel: string; tone: BackpackingTone;
  summary: string; stops: StopDefinition[]; transit: string; budget: string; itinerary: string[]; packingTip: string;
};

const definitions: RouteDefinition[] = [
  {
    id: "south-coast-mangrove-bolongs", title: "South Coast & Mangrove Bolongs", duration: "3–4 Days", region: "West Coast Region (Kombo)", tags: ["short", "coastal"], style: "soft", styleLabel: "Soft Adventure & Coastal", tone: "green",
    summary: "Ideal for first-time independent arrivals blending shaded forest trails, lively artisan fishing hubs, and quiet southern mangrove creeks via short local bus hops.",
    stops: [
      { name: "Abuko Nature Reserve", detail: "Early-morning forest trail walk for red colobus monkeys, Nile crocodiles, and forest birds.", keys: ["NATAA-ID-G012"] },
      { name: "Tanji Fishing Village", detail: "Afternoon arrival of colorful wooden pirogues and traditional fish smokehouses.", keys: ["NATAA-ID-G041"] },
      { name: "Sanyang & Gunjur", detail: "Relaxed coastal eco-camps, beach walks, and community conservation projects.", keys: ["NATAA-ID-G037", "NATAA-ID-G036"] },
      { name: "Kartong & Allahein River", detail: "Canoe paddling through border mangrove bolongs and bird sanctuaries.", keys: ["NATAA-ID-G055", "NATAA-ID-G046"] },
    ],
    transit: "Shared gele-gele minibuses, local bush taxis & river kayaks", budget: "GMD 1,800 – 2,800 / day (~$26 – $40 USD)",
    itinerary: [
      "Day 1: Morning forest walk at Abuko Nature Reserve; afternoon gele-gele south to Tanji for the beach fish market landing.",
      "Day 2: Coastal walk or local taxi to Sanyang; overnight at a locally run beach eco-lodge.",
      "Day 3: Continue south to Kartong for guided pirogue paddling along the Allahein River mangroves.",
      "Day 4: Return north via Brikama craft market.",
    ],
    packingTip: "Lightweight breathable clothing, binoculars, reef-safe sunscreen, and dry bag for canoe trips.",
  },
  {
    id: "upriver-heritage-wildlife-loop", title: "The Upriver Heritage & Wildlife Loop", duration: "5–7 Days", region: "Lower & Central River Regions", tags: ["upriver", "coastal"], style: "nature", styleLabel: "Nature, River & Heritage", tone: "blue",
    summary: "The signature Gambian overland expedition traveling east along the South Bank to dry savanna parks, historic river islands, and ancient megaliths.",
    stops: [
      { name: "Kiang West National Park", detail: "Guided bush walks and wildlife tracking across dry woodland and savanna.", keys: ["NATAA-ID-G083"] },
      { name: "Tendaba & Baobolong Wetlands", detail: "Wooden pirogue safaris deep into tidal mangrove creeks.", keys: ["NATAA-ID-G095", "NATAA-ID-G093"] },
      { name: "Janjanbureh (MacCarthy Island)", detail: "Historic colonial-era island town, Kankurang cultural heritage, and village walks.", keys: ["NATAA-ID-P050"] },
      { name: "River Gambia NP & Wassu", detail: "Boat viewing near Baboon Islands chimpanzee sanctuary and UNESCO Stone Circles.", keys: ["NATAA-ID-G105", "NATAA-ID-D002"] },
    ],
    transit: "GTSC express bus, bush taxis & river pirogues", budget: "GMD 2,200 – 3,500 / day (~$32 – $50 USD)",
    itinerary: [
      "Day 1: Morning GTSC bus or bush taxi from Serrekunda to Soma/Tendaba; afternoon wetland boat trip.",
      "Day 2: Early bush walk in Kiang West National Park with a forestry ranger.",
      "Day 3: Overland east to Janjanbureh Island via Sankulikunda ferry; settle into a riverside camp.",
      "Day 4: Guided pirogue excursion around River Gambia National Park (Baboon Islands) for hippos and chimpanzees.",
      "Day 5–6: Cross to North Bank to explore Wassu Stone Circles before returning west.",
    ],
    packingTip: "Sturdy walking shoes for dry savanna trails, insect repellent for dusk riverbanks, and headlamp.",
  },
  {
    id: "ferry-roots-northern-wetlands", title: "Ferry, Roots & Northern Wetlands", duration: "2–3 Days", region: "Banjul & North Bank Region", tags: ["short", "coastal"], style: "soft", styleLabel: "Soft Adventure & History", tone: "red",
    summary: "A culturally rich overland crossing combining bustling open-air river ferry logistics with transatlantic heritage landmarks and uncrowded northern salt flats.",
    stops: [
      { name: "Banjul–Barra River Crossing", detail: "Iconic open-air passenger ferry across the wide mouth of the River Gambia.", keys: ["NATAA-ID-G002"] },
      { name: "Albreda & Juffureh", detail: "Historic riverside villages with community museums and living oral history.", keys: ["NATAA-ID-P031", "NATAA-ID-P032"] },
      { name: "Kunta Kinteh Island", detail: "Short wooden boat crossing to UNESCO-listed fort ruins in mid-river.", keys: ["NATAA-ID-D001"] },
      { name: "Niumi National Park", detail: "Quiet northern coastal sandbars, lagoons, and shorebird habitats.", keys: ["NATAA-ID-G072"] },
    ],
    transit: "Banjul–Barra Ferry, shared bush taxis & local boatmen", budget: "GMD 1,700 – 2,600 / day (~$25 – $38 USD)",
    itinerary: [
      "Day 1: Board the morning Banjul–Barra ferry; take a shared bush taxi east along the North Bank to Juffureh.",
      "Day 2: Guided boat crossing to Kunta Kinteh Island and tour of Albreda heritage sites; overnight in a North Bank eco-lodge.",
      "Day 3: Morning coastal birdwalk along Niumi National Park before catching the afternoon ferry back to Banjul.",
    ],
    packingTip: "Small denomination Dalasi bills for ferry tickets and local boat shares, sun hat, and water bottle.",
  },
  {
    id: "deep-east-savanna-river-frontier", title: "Deep East Savanna & River Frontier", duration: "4–5 Days", region: "Upper River Region (URR)", tags: ["upriver"], style: "nature", styleLabel: "Overland Frontier & Culture", tone: "gold",
    summary: "For independent travelers seeking off-the-beaten-path rural life, red laterite river cliffs, and bustling cross-border trade markets in the far east.",
    stops: [
      { name: "Basse Santa Su", detail: "Vibrant eastern river port, historic merchant warehouses, and regional transit hub.", keys: ["NATAA-ID-G109"] },
      { name: "Fatoto & River Cliffs", detail: "Scenic red laterite cliffs overlooking the narrower upper reaches of the River Gambia.", keys: ["NATAA-ID-P065"] },
      { name: "Koina Village", detail: "The easternmost frontier settlement offering slow rural immersion and riverside walks.", keys: ["NATAA-ID-P066"] },
    ],
    transit: "GTSC long-distance coach & up-country bush taxis", budget: "GMD 1,600 – 2,400 / day (~$23 – $35 USD)",
    itinerary: [
      "Day 1: Full-day overland journey east to Basse Santa Su; sunset walk along the riverfront.",
      "Day 2: Explore Basse central market and artisan workshops; take local transport toward Fatoto.",
      "Day 3: Walk the laterite river cliffs near Fatoto and visit Koina at the eastern border.",
      "Day 4–5: Begin leisurely return west with an overnight stop in Janjanbureh.",
    ],
    packingTip: "Patience for flexible rural departure times, offline maps, and light layers for cooler Harmattan evenings (Dec–Feb).",
  },
];

export const backpackingRouteKeys = definitions.map(route => ({ id: route.id, keys: route.stops.flatMap(stop => stop.keys) }));

export type BackpackingStop = { name: string; detail: string; sites: TourismSite[] };
export type BackpackingRoute = Omit<RouteDefinition, "stops"> & { stops: BackpackingStop[]; photo: TourismSite["photos"][number] | undefined };

export const backpackingRoutes: BackpackingRoute[] = definitions.map(route => {
  const stops = route.stops.map(stop => ({ name: stop.name, detail: stop.detail, sites: stop.keys.flatMap(key => { const site = findSite(key); return site ? [site] : []; }) }));
  return { ...route, stops, photo: stops.flatMap(stop => stop.sites).find(site => site.photos.length > 0)?.photos[0] };
});

export function isBackpackingTrailFilter(value: unknown): value is BackpackingTrailFilter {
  return backpackingTrailFilters.some(item => item.id === value);
}
export function isBackpackingStyle(value: unknown): value is BackpackingStyle {
  return backpackingStyles.some(item => item.id === value);
}
export function findBackpackingRoute(id: string | undefined) {
  return backpackingRoutes.find(route => route.id === id);
}
export function filterBackpackingRoutes(filters: { trail?: BackpackingTrailFilter | undefined; style?: BackpackingStyle | undefined }) {
  return backpackingRoutes.filter(route => (!filters.trail || route.tags.includes(filters.trail)) && (!filters.style || route.style === filters.style));
}

export const backpackingMetrics = [
  { label: "Natural Corridor", value: "480 km", note: "East–West navigable River Gambia spine", tone: "blue" },
  { label: "Adventure Tier", value: "Soft & Bush", note: "Zero technical mountaineering required", tone: "green" },
  { label: "Regional Reach", value: "7 Regions", note: "Coastline to Upper River frontier", tone: "gold" },
  { label: "Transit Network", value: "Multimodal", note: "Ferries, pirogues, GTSC & bush taxis", tone: "red" },
] as const;

export const backpackingPillars = [
  { title: "Linear River-Corridor Geography", tone: "blue", copy: "As mainland Africa’s smallest nation, The Gambia replaces rugged mountain passes with a navigable river valley. This creates a natural west-to-east overland trail linking Atlantic fishing hubs with inland savanna, island towns, and ancient megalithic sites." },
  { title: "Accessible Parks & Mangrove Bolongs", tone: "green", copy: "Protected reserves—including Abuko, Kiang West, and River Gambia National Park—deliver rich primate, hippo, and migratory bird sightings along shaded forest trails and wooden canoe creeks without requiring specialist expeditions." },
  { title: "Community Stays & Local Transit", tone: "red", copy: "Navigating historic river ferries, shared minibuses, and village eco-camps forms the authentic heart of the journey—ensuring backpacker spending directly supports rural guides, boatmen, and regional communities." },
] as const;

export const backpackingFieldNotes = [
  { title: "Seasonal Windows", tag: "Climate", tone: "gold", notes: [["Dry Season (Nov–May):", "Optimal for upriver unpaved tracks, ferry reliability, and peak Palearctic migratory birdwatching."], ["Green Season (Jun–Oct):", "Lush emerald landscapes, dramatic afternoon rains, quieter eco-lodges, and lower overland rates."]] },
  { title: "Overland & River Transit", tag: "Mobility", tone: "blue", notes: [["Long-Distance:", "Air-conditioned GTSC express buses run reliable scheduled routes between the coast, Soma, Janjanbureh, and Basse."], ["Local Hops:", "Shared gele-gele vans, 7-seat Peugeot bush taxis, and the Banjul–Barra or Janjanbureh ferries connect smaller towns."]] },
  { title: "Responsible & Community Travel", tag: "Impact", tone: "green", notes: [["Community Camps:", "Prioritize locally managed eco-camps (such as Berefet, Tumani Tenda, or Janjanbureh camps) where fees fund village projects."], ["Cultural Protocol:", "Always exchange greetings before asking directions or taking photos, carry small Dalasi notes, and hire certified park guides."]] },
] as const;
