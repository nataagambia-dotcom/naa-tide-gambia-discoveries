import townHeroes from "@/data/town-heroes.json";
import { senegalPhoto } from "@/lib/senegambia";
import benin from "@/assets/west-africa/benin.jpg.asset.json";
import cameroon from "@/assets/west-africa/cameroon.jpg.asset.json";
import ghana from "@/assets/west-africa/ghana.jpg.asset.json";
import guinea from "@/assets/west-africa/guinea.jpg.asset.json";
import liberia from "@/assets/west-africa/liberia.jpg.asset.json";
import nigeria from "@/assets/west-africa/nigeria.jpg.asset.json";

/** The Gambia: West Africa's Launchpad — the owner's overland guide from Banjul to Cameroon. Country wording is the owner's. */
export type WaPhoto = { url: string; alt: string; credit: string; source: string };
export type WaRoute = "a" | "b";
export type WaGroup = "atlantic" | "sahel" | "cfa" | "cemac";
type Point = { x: number; y: number };
type Label = Point & { anchor: "start" | "middle" | "end" };

export type WaCountry = {
  id: string; order: number; name: string; step: string; routeLabel: string; routes: WaRoute[]; groups: WaGroup[];
  currency: string; bloc: string; hubs: string; summary: string; transit: string; borders: string; currencyNotes: string; tips: string; budget: string;
  /** Horizontal or vertical national flag stripes; the colours themselves are data-flag tokens in styles.css. */
  stripes: "h" | "v"; node: Point; nodeB?: Point; label: Label; mapLabel?: string; photo?: WaPhoto;
};

const commons = (asset: { url: string }, alt: string, author: string, licence: string, file: string): WaPhoto => ({ url: asset.url, alt, credit: `Photo: ${author} · ${licence} · Wikimedia Commons`, source: `https://commons.wikimedia.org/wiki/File:${file}` });
const banjul = townHeroes.banjul;

export const waCountries: WaCountry[] = [
  { id: "gambia", order: 1, name: "The Gambia", step: "Westernmost Edge Launchpad", routeLabel: "Launchpad • Both Routes", routes: ["a", "b"], groups: ["atlantic", "sahel"], currency: "GMD (Gambian Dalasi)", bloc: "ECOWAS • ENBIC 2027", hubs: "Banjul, Serekunda, Brikama, Janjanbureh, Basse",
    summary: "Mainland West Africa's westernmost Atlantic launchpad—combining English as an official baseline, warm hospitality, and river-to-coast acclimation before heading east toward Cameroon.",
    transit: "GTSC express buses along the South Bank Highway, Banjul–Barra ferry, shared gele-gele minibuses, and 7-seat bush taxis toward Giboro or Karang.",
    borders: "Exit South via Giboro / Seleti (Route A toward Casamance & Guinea-Bissau) or North/East via Amdalai / Karang & Farafenni / Keur Ayib (Route B toward Tambacounda & Mali).",
    currencyNotes: "Spend Gambian Dalasi (GMD) locally; convert remaining GMD into West African CFA Francs (XOF) at Brikama, Barra, or licensed border money changers before exiting.",
    tips: "Use your first days in The Gambia to get local connectivity, test river ferry rhythms, and connect with a NaTAA guide for route planning.", budget: "~$25–$40 USD / day",
    stripes: "h", node: { x: 82, y: 115 }, label: { x: 84, y: 86, anchor: "middle" }, mapLabel: "01. THE GAMBIA (EDGE)", photo: { url: banjul.src, alt: banjul.alt, credit: `Photo: ${banjul.credit}`, source: banjul.source } },
  { id: "senegal", order: 2, name: "Senegal", step: "First Regional Step", routeLabel: "Both Routes (South & East)", routes: ["a", "b"], groups: ["atlantic", "sahel", "cfa"], currency: "XOF (West African CFA)", bloc: "ECOWAS • ENBIC 2027", hubs: "Ziguinchor & Kafountine (South) • Tambacounda & Kédougou (East)",
    summary: "Wraps around The Gambia and opens both branches: south through lush Casamance mangroves toward Guinea-Bissau, or east through Tambacounda and Kédougou toward Mali.",
    transit: "Sept-place Peugeot bush taxis from Ziguinchor to Mpack (south) or intercity coaches/sept-place taxis east through Tambacounda toward Kidira.",
    borders: "Enter from The Gambia at Seleti (South) or Karang / Keur Ayib (North); exit south to Guinea-Bissau at Mpack / São Domingos or east to Mali at Kidira / Diboli.",
    currencyNotes: "First stop in the West African CFA Franc (XOF) zone. Keep small XOF notes for bush taxis and rural stops.",
    tips: "French is the administrative language alongside Wolof, Diola, and Mandinka—carrying basic phrases or travelling with a bilingual guide makes border and taxi coordination effortless.", budget: "~$32–$55 USD / day",
    stripes: "v", node: { x: 110, y: 154 }, nodeB: { x: 204, y: 110 }, label: { x: 204, y: 90, anchor: "middle" }, ...(senegalPhoto ? { photo: { url: senegalPhoto.url, alt: senegalPhoto.alt, credit: senegalPhoto.credit, source: senegalPhoto.source } } : {}) },
  { id: "guinea-bissau", order: 3, name: "Guinea-Bissau", step: "Lusophone Coast", routeLabel: "Route A: Atlantic & Gulf Arc", routes: ["a"], groups: ["atlantic", "cfa"], currency: "XOF (West African CFA)", bloc: "ECOWAS • ENBIC 2027", hubs: "São Domingos, Bissau, Bafatá, Gabú",
    summary: "A relaxed Lusophone coastal country linking Atlantic island archipelagos and river crossings with eastern savanna routes climbing toward Guinea.",
    transit: "Shared toca-toca minibuses and sept-place taxis from São Domingos to Bissau, continuing east via Bafatá and Gabú toward the Guinean border.",
    borders: "Enter from Senegal at Mpack / São Domingos; exit east/southeast into Guinea via Kandika / Koundara or southern coastal crossings.",
    currencyNotes: "Uses the same XOF CFA Franc as Senegal, avoiding currency conversion right after crossing from Casamance.",
    tips: "Allow flexible travel times along rural roads and keep your Yellow Fever vaccination certificate easily accessible.", budget: "~$30–$50 USD / day",
    stripes: "h", node: { x: 136, y: 188 }, label: { x: 120, y: 198, anchor: "end" } },
  { id: "guinea", order: 4, name: "Guinea", step: "Highland Waters", routeLabel: "Route A: Atlantic & Gulf Arc", routes: ["a"], groups: ["atlantic"], currency: "GNF (Guinean Franc)", bloc: "ECOWAS • ENBIC 2027", hubs: "Boké, Labé (Fouta Djallon), Kindia, Conakry, Nzérékoré",
    summary: "Known for the Fouta Djallon highlands, waterfalls, and forested routes linking coastal West Africa south into Sierra Leone and Liberia.",
    transit: "4x4 bush taxis and minibuses through highland mountain towns; paved highway corridors south from Kindia/Conakry toward Kambia.",
    borders: "Enter from Guinea-Bissau (via Boké or Koundara) or Senegal (via Kédougou/Mali-Yambering); exit south to Sierra Leone at Pamelap / Kambia.",
    currencyNotes: "Transitions from XOF into the Guinean Franc (GNF). Carry clean cash reserves and exchange near border hubs or major towns.",
    tips: "Dry-season travel (Nov–Apr) offers much smoother mountain and laterite road conditions than peak monsoon months.", budget: "~$30–$48 USD / day",
    stripes: "v", node: { x: 188, y: 224 }, label: { x: 172, y: 236, anchor: "end" }, photo: commons(guinea, "Waterfall over dark rock in the Fouta Djallon highlands, Guinea", "Maarten van der Bent", "CC BY-SA 2.0", "Fouta_Djallon_(14418743529).jpg") },
  { id: "sierra-leone", order: 5, name: "Sierra Leone", step: "Peninsula & Forest", routeLabel: "Route A: Atlantic & Gulf Arc", routes: ["a"], groups: ["atlantic"], currency: "SLE (New Leone)", bloc: "ECOWAS • ENBIC 2027", hubs: "Kambia, Freetown, Bo, Kenema, Zimmi",
    summary: "Coastal hills, peninsula beaches, sanctuary forests, and an English-speaking baseline leading east toward the Mano River border with Liberia.",
    transit: "Paved road from Kambia to Freetown; shared poda-poda vans and intercity transport east via Bo and Kenema to Zimmi/Bo Waterside.",
    borders: "Enter from Guinea at Pamelap / Kambia; exit southeast to Liberia across the Mano River Bridge at Bo Waterside / Jendema.",
    currencyNotes: "Uses the Sierra Leonean Leone (SLE). Convert remaining GNF at the border and use ATMs in Freetown for backup cash.",
    tips: "Freetown and Bo are practical mid-arc regrouping stops for supplies, rest, and planning the Liberia leg.", budget: "~$35–$55 USD / day",
    stripes: "h", node: { x: 248, y: 258 }, label: { x: 232, y: 280, anchor: "end" } },
  { id: "liberia", order: 6, name: "Liberia", step: "Atlantic Coast & Nimba", routeLabel: "Route A: Atlantic & Gulf Arc", routes: ["a"], groups: ["atlantic"], currency: "LRD & USD", bloc: "ECOWAS • ENBIC 2027", hubs: "Bo Waterside, Monrovia, Gbarnga, Ganta",
    summary: "Links Atlantic coastal towns with a major paved northeast corridor through Ganta into Côte d'Ivoire's western mountains.",
    transit: "Shared taxis from Bo Waterside to Monrovia, followed by shared taxis/coaches northeast along the paved highway via Gbarnga and Ganta.",
    borders: "Enter from Sierra Leone at Bo Waterside; exit east into Côte d'Ivoire at Ganta / Loguatuo–Danané.",
    currencyNotes: "Both Liberian Dollars (LRD) and US Dollars (USD) circulate; bring crisp, undamaged USD bills if carrying dollar reserves.",
    tips: "Confirm entry/visa rules in advance if travelling on a non-ECOWAS passport, and keep your Yellow Fever card handy.", budget: "~$40–$65 USD / day",
    stripes: "h", node: { x: 328, y: 282 }, label: { x: 328, y: 308, anchor: "middle" }, photo: commons(liberia, "Sandy Atlantic beach at Robertsport, Liberia", "Erik Cleves Kristensen", "CC BY 2.0", "Robertsport_Liberia.jpg") },
  { id: "cote-divoire", order: 7, name: "Côte d'Ivoire", step: "Western Highlands & Lagoons", routeLabel: "Route A: Atlantic & Gulf Arc", routes: ["a"], groups: ["atlantic", "cfa"], currency: "XOF (West African CFA)", bloc: "ECOWAS • ENBIC 2027", hubs: "Danané, Man, Yamoussoukro, Abidjan, Aboisso",
    summary: "Re-enters the XOF CFA Franc highway network—connecting western mountain towns around Man with Abidjan and the eastern border toward Ghana.",
    transit: "Intercity coaches (such as UTB and regional lines) link Man, Yamoussoukro, Abidjan, and eastern towns toward Noé.",
    borders: "Enter from Liberia at Danané (or from Mali via Zégoua); exit east into Ghana at Noé / Elubo.",
    currencyNotes: "Back in the West African CFA Franc (XOF) zone with reliable banking and ATMs in major cities like Man and Abidjan.",
    tips: "Long-distance coaches offer comfortable paved-road progress across southern and central Côte d'Ivoire.", budget: "~$40–$65 USD / day",
    stripes: "v", node: { x: 450, y: 276 }, label: { x: 450, y: 302, anchor: "middle" } },
  { id: "ghana", order: 8, name: "Ghana", step: "Route Convergence Hub", routeLabel: "Both Routes Converge", routes: ["a", "b"], groups: ["atlantic", "sahel"], currency: "GHS (Ghanaian Cedi)", bloc: "ECOWAS • ENBIC 2027", hubs: "Elubo (West) • Paga / Tamale (North) • Kumasi, Cape Coast, Accra, Aflao",
    summary: "Where the Atlantic Coastal Arc (from Côte d'Ivoire) and Sahelian Express (from Burkina Faso) converge in an English-speaking transport hub.",
    transit: "Scheduled Intercity STC and VIP coaches connect Elubo or Tamale to Kumasi, Cape Coast, Accra, and Aflao on the Togo border.",
    borders: "Enter West from Côte d'Ivoire at Elubo or North from Burkina Faso at Paga; exit East to Togo at Aflao (adjacent to Lomé).",
    currencyNotes: "Uses the Ghanaian Cedi (GHS). Exchange remaining GHS into XOF at Aflao before crossing into Togo.",
    tips: "An ideal midpoint to restock supplies, check route conditions ahead into Benin and Nigeria, and coordinate onward legs.", budget: "~$38–$65 USD / day",
    stripes: "h", node: { x: 585, y: 268 }, label: { x: 600, y: 246, anchor: "start" }, photo: commons(ghana, "Courtyard of Cape Coast Castle, Ghana", "Matti Blume", "CC BY-SA 4.0", "Castle,_Cape_Coast_(P1100223).jpg") },
  { id: "togo", order: 9, name: "Togo", step: "Coastal & Highland Corridor", routeLabel: "Both Routes", routes: ["a", "b"], groups: ["atlantic", "sahel", "cfa"], currency: "XOF (West African CFA)", bloc: "ECOWAS • ENBIC 2027", hubs: "Lomé, Aného, Hilacondji",
    summary: "Steps directly from Ghana's Aflao frontier into Lomé and runs along the Gulf of Guinea coast to the Benin border.",
    transit: "Shared taxis and minibuses cover the short coastal stretch from Lomé through Aného to the Hilacondji border.",
    borders: "Enter from Ghana at Aflao (Lomé); exit East to Benin at Sanvee Condji / Hilacondji.",
    currencyNotes: "Returns to the West African CFA Franc (XOF) immediately upon entering Togo.",
    tips: "Keep border exit/entry stamps verified and hold small XOF bills for short coastal taxi hops.", budget: "~$32–$50 USD / day",
    stripes: "h", node: { x: 680, y: 264 }, label: { x: 680, y: 290, anchor: "middle" } },
  { id: "benin", order: 10, name: "Benin", step: "Gulf of Guinea Lagoons", routeLabel: "Both Routes", routes: ["a", "b"], groups: ["atlantic", "sahel", "cfa"], currency: "XOF (West African CFA)", bloc: "ECOWAS • ENBIC 2027", hubs: "Grand-Popo, Ouidah, Cotonou, Porto-Novo, Sèmè-Kraké",
    summary: "Rich in Vodun heritage, coastal lagoons, and lake communities—carrying travelers east from Togo through Cotonou toward Nigeria.",
    transit: "Shared coastal taxis and intercity transport along the paved coastal road linking Hilacondji, Ouidah, Cotonou, and Sèmè-Kraké.",
    borders: "Enter West from Togo at Hilacondji; exit East into Nigeria at Sèmè-Kraké (toward Badagry and Lagos).",
    currencyNotes: "Uses the West African CFA Franc (XOF). Convert XOF to Nigerian Naira (NGN) at Sèmè-Kraké before entering Nigeria.",
    tips: "Cotonou and Porto-Novo sit right along the final stretch before the busy Sèmè-Kraké crossing into Nigeria.", budget: "~$35–$60 USD / day",
    stripes: "v", node: { x: 745, y: 262 }, label: { x: 745, y: 240, anchor: "middle" }, photo: commons(benin, "Stilt houses and canoes in the lake village of Ganvié, Benin", "Dr. Ondřej Havelka", "CC BY-SA 4.0", "The_village_of_Ganvi%C3%A9_on_Lake_Nokou%C3%A9.jpg") },
  { id: "nigeria", order: 11, name: "Nigeria", step: "West-to-Central Bridge", routeLabel: "Central Africa Gateway", routes: ["a", "b"], groups: ["atlantic", "sahel", "cemac"], currency: "NGN (Nigerian Naira)", bloc: "ECOWAS Exit • ENBIC 2027", hubs: "Badagry, Lagos, Benin City, Onitsha, Calabar, Ikom / Mfum",
    summary: "The major transit bridge linking West Africa to Cameroon—running from Lagos east across southern/eastern hubs to the Cross River border at Mfum / Ekok.",
    transit: "Interstate coaches (such as GIGM, ABC Transport, GUO) connect Lagos, Benin City, and Calabar/Ikom; bush taxis link Ikom to the Mfum border.",
    borders: "Enter West from Benin at Sèmè-Kraké (Badagry/Lagos); exit East into Cameroon at Mfum / Ekok (Cross River).",
    currencyNotes: "Uses the Nigerian Naira (NGN). Exchange NGN into Central African CFA Francs (XAF) before crossing into Cameroon.",
    tips: "Travel interstate legs by day on established coach lines and plan your Cross River crossing into Cameroon with daylight to spare.", budget: "~$40–$70 USD / day",
    stripes: "v", node: { x: 830, y: 268 }, label: { x: 824, y: 296, anchor: "middle" }, photo: commons(nigeria, "Canopy walkway through the forest at Lekki Conservation Centre, Lagos, Nigeria", "Ashinze", "CC BY-SA 4.0", "LEKKI_CONSERVATION_CENTRE_(LCC)_10.jpg") },
  { id: "cameroon", order: 12, name: "Cameroon", step: "Central Africa Finale", routeLabel: "Central Africa Finale (CEMAC)", routes: ["a", "b"], groups: ["atlantic", "sahel", "cemac"], currency: "XAF (Central African CFA)", bloc: "CEMAC Bloc (Post-ECOWAS)", hubs: "Ekok, Mamfe, Limbe & Mount Cameroon, Douala, Yaoundé",
    summary: "The destination finale where West Africa meets Central Africa—marked by volcanic Mount Cameroon, rainforests, coastal Limbe, and major hubs Douala and Yaoundé.",
    transit: "Shared taxis/4x4s from Ekok through Mamfe toward Limbe/Kumba or Bamenda; intercity VIP coaches connect Limbe, Douala, and Yaoundé.",
    borders: "Enter West from Nigeria at Ekok / Mfum (Cross River); regional/international departures from Douala (DLA) or Yaoundé (NSI).",
    currencyNotes: "Uses the Central African CFA Franc (XAF). West African XOF is not valid in Cameroon—ensure you hold XAF cash or use bank ATMs.",
    tips: "ECOWAS free-movement rules do not cover CEMAC; non-CEMAC travelers need a valid Cameroon visa/e-visa plus Yellow Fever documentation.", budget: "~$45–$75 USD / day",
    stripes: "v", node: { x: 956, y: 292 }, label: { x: 966, y: 251, anchor: "middle" }, mapLabel: "12. CAMEROON", photo: commons(cameroon, "Mount Cameroon rising above palms and a track near Tiko", "Amcaja", "CC BY-SA 3.0", "Mount_Cameroon_from_Tiko.jpg") },
  { id: "mali", order: 13, name: "Mali", step: "Sahelian Branch", routeLabel: "Route B: Sahelian Express", routes: ["b"], groups: ["sahel", "cfa"], currency: "XOF (West African CFA)", bloc: "Sahelian Branch • XOF", hubs: "Kayes, Bamako, Sikasso",
    summary: "Inland Sahelian corridor along the Niger River basin—linking eastern Senegal with southern Burkina Faso via Bamako and Sikasso.",
    transit: "Intercity coaches and regional buses along the paved southern highway corridor through Kayes, Bamako, and Sikasso.",
    borders: "Enter West from Senegal at Kidira / Diboli; exit Southeast into Burkina Faso at Koloko / Hèrèmakono.",
    currencyNotes: "Uses the West African CFA Franc (XOF).",
    tips: "Always check current advisory and routing guidance before travelling inland, and stick to vetted southern corridors.", budget: "~$35–$55 USD / day",
    stripes: "v", node: { x: 330, y: 92 }, label: { x: 330, y: 72, anchor: "middle" }, mapLabel: "13. Mali (Bamako)" },
  { id: "burkina-faso", order: 14, name: "Burkina Faso", step: "Savanna Branch", routeLabel: "Route B: Sahelian Express", routes: ["b"], groups: ["sahel", "cfa"], currency: "XOF (West African CFA)", bloc: "Sahelian Branch • XOF", hubs: "Bobo-Dioulasso, Banfora, Pô",
    summary: "Savanna crossroads connecting southern Mali with northern Ghana via Bobo-Dioulasso and Banfora before rejoining the main route toward Benin, Nigeria, and Cameroon.",
    transit: "Scheduled intercity coaches linking Koloko, Bobo-Dioulasso, Banfora, and Pô toward the Ghanaian border.",
    borders: "Enter West from Mali at Koloko / Hèrèmakono; exit South into Ghana at Pô / Dakola.",
    currencyNotes: "Uses the West African CFA Franc (XOF) right up to the Ghanaian border at Paga/Dakola.",
    tips: "Verify current travel advisories and visa/entry requirements prior to crossing, and travel during daylight hours.", budget: "~$30–$50 USD / day",
    stripes: "h", node: { x: 465, y: 92 }, label: { x: 465, y: 72, anchor: "middle" }, mapLabel: "14. Burkina Faso (Bobo)" },
];

export const waNumber = (country: WaCountry) => String(country.order).padStart(2, "0");
export const findWaCountry = (id: unknown) => waCountries.find(country => country.id === id);

export const waRoutes: { id: WaRoute; label: string; short: string }[] = [
  { id: "a", label: "Route A: Atlantic & Gulf Arc", short: "Atlantic & Gulf Arc" },
  { id: "b", label: "Route B: Sahelian & Savanna Express", short: "Sahelian & Savanna Express" },
];
export const isWaRoute = (value: unknown): value is WaRoute => value === "a" || value === "b";

const routeOrder: Record<WaRoute, string[]> = {
  a: ["gambia", "senegal", "guinea-bissau", "guinea", "sierra-leone", "liberia", "cote-divoire", "ghana", "togo", "benin", "nigeria", "cameroon"],
  b: ["gambia", "senegal", "mali", "burkina-faso", "ghana", "togo", "benin", "nigeria", "cameroon"],
};
/** Country stops in travel order: one route, or every country by its number when no route is chosen. */
export const waStops = (route?: WaRoute): WaCountry[] => route ? routeOrder[route].flatMap(id => { const c = findWaCountry(id); return c ? [c] : []; }) : waCountries;

export const waGroups: { id: WaGroup; label: string }[] = [
  { id: "atlantic", label: "Launchpad & Atlantic Arc" },
  { id: "sahel", label: "Sahelian Branch" },
  { id: "cfa", label: "CFA Franc Zone (XOF)" },
  { id: "cemac", label: "Central Africa / CEMAC" },
];
export const isWaGroup = (value: unknown): value is WaGroup => waGroups.some(group => group.id === value);
export const waCountriesFor = (group?: WaGroup) => group ? waCountries.filter(country => country.groups.includes(group)) : waCountries;

export const waSnapshot = [
  { label: "Starting Edge", value: "Banjul / Kombo" },
  { label: "Overland Span", value: "~4,800–5,200 km" },
  { label: "2027 Mobility", value: "ENBIC ID Rollout" },
  { label: "Final Frontier", value: "Cameroon (CEMAC)" },
] as const;

export const waPillars = [
  { tag: "Geography", title: "Westernmost Atlantic Edge", text: "As mainland West Africa’s westernmost point on the Atlantic, The Gambia offers a true starting line—a natural west-to-east river and road progression that builds momentum toward Nigeria and Cameroon." },
  { tag: "Hospitality", title: "Welcoming First Step", text: "English as an official baseline alongside warm Gambian greetings, approachable local transport, and community eco-camps makes easing into West African travel feel natural and inviting." },
  { tag: "Pacing", title: "River & Coastal Acclimation", text: "Compact distances allow travelers to test ferry crossings, bush taxis, heat, and local markets around Banjul, Sanyang, and upriver Janjanbureh before tackling long-haul trans-regional stages." },
  { tag: "Connectivity", title: "Regional Gateway", text: "From The Gambia, travelers step effortlessly south into Casamance and the Atlantic coastal arc or east into the Sahelian savanna corridor—converging through Ghana, Togo, and Benin toward Nigeria and Cameroon." },
] as const;

export const waGuideServices = [
  { title: "Launchpad & Route Briefing", text: "Get oriented in The Gambia with custom route pacing, coach/sept-place advice, and regional prep." },
  { title: "Border & Transit Assistance", text: "Support navigating ferry crossings, shared transport hubs, and border checkpoint logistics." },
  { title: "Cultural & Heritage Context", text: "Local storytellers, river/mangrove guides, and community hosts along historic stops." },
  { title: "Flexible Guidance Options", text: "Choose full-leg accompaniment, targeted border/regional legs, or independent travel with guide check-ins." },
] as const;

export const waGuideFocus = ["Full Overland (The Gambia to Cameroon)", "Route A: Atlantic & Gulf Arc", "Route B: Sahelian & Savanna Express", "The Gambia Launchpad + Border/Transit Guide"] as const;
/** A request the visitor copies and sends themselves; nothing is submitted from the page. */
export const guideRequest = (focus: string) => `Hello NaTAA Gambia,\n\nI am planning a West Africa overland journey that starts in The Gambia.\nMy focus: ${focus}.\n\nPlease tell me about accompanied tour guides and route planning for this journey.\n\nThank you.`;

export const waCurrencies = ["GMD (The Gambia)", "XOF (Senegal, Guinea-Bissau)", "GNF / SLE / LRD (Coastal States)", "XOF (Côte d'Ivoire, Togo, Benin)", "NGN (Nigeria)", "XAF (Cameroon • CEMAC)"] as const;

/** Published reports on the ECOWAS biometric ID card decision of 13 December 2026. */
export const enbicSources = [
  { label: "Biometric Update — ECOWAS leaders confirm biometric ID for regional travel from January 2027", url: "https://www.biometricupdate.com/202612/ecowas-leaders-confirm-biometric-id-for-regional-travel-from-january-2027" },
  { label: "Radio Nigeria — ECOWAS approves biometric ID card for regional travel from Jan 2027", url: "https://radionigeria.frcn.gov.ng/news/ecowas-approves-biometric-id-card-for-regional-travel-from-jan-2027" },
  { label: "MyJoyOnline — ECOWAS biometric ID card to become valid travel document from January 2027", url: "https://www.myjoyonline.com/ecowas-biometric-id-card-to-become-valid-travel-document-across-west-africa-from-january-2027/" },
] as const;
