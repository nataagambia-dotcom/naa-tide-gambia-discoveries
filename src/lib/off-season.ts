import canoe from "@/assets/home/marakissa-canoe.webp.asset.json";
import birds from "@/assets/home/gambian-birdlife.webp.asset.json";
import sanyang from "@/assets/home/sanyang-enhanced.webp.asset.json";
import food from "@/assets/home/gambian-food.webp.asset.json";
import crafts from "@/assets/home/gambian-crafts.webp.asset.json";
import arch from "@/assets/home/arch22-enhanced.webp.asset.json";
import festivals from "@/assets/home/gambian-festivals.webp.asset.json";
import music from "@/assets/home/gambian-music.webp.asset.json";
import wedding from "@/assets/home/traditional-wedding.webp.asset.json";

export const offSeasonCredit = "AI-generated / AI-enhanced illustration · representative scene";

export type SeasonCard = { title: string; text: string; photo: string; label: string };
export type Season = { id: "dry" | "green"; name: string; months: string; tag: string; summary: string; points: string[]; cards: SeasonCard[] };

export const seasons: Season[] = [
  {
    id: "green", name: "Green Season", months: "June – October", tag: "The Hidden Season",
    summary: "The rains transform the landscape into vivid green. Showers are often short; mornings can still be bright and beautiful.",
    points: ["Lush countryside, dramatic skies and rich photography", "Fewer visitors and more authentic local life", "Lower prices on flights and accommodation", "Excellent birding and wildlife activity", "Quieter beaches and a deeper connection to place"],
    cards: [
      { title: "River & Wetland Journeys", text: "Fuller waterways, active birdlife and quieter boat trips along the River Gambia and its creeks.", photo: canoe.url, label: "Nature" },
      { title: "Birding & Nature", text: "Resident species in breeding plumage and excellent conditions for nature observation.", photo: birds.url, label: "Wildlife" },
      { title: "Quiet Coastline", text: "Beaches with far fewer people — space to walk, think and enjoy the Atlantic.", photo: sanyang.url, label: "Coast" },
      { title: "Seasonal Flavours", text: "Fresh mangoes, local fruits and the taste of a landscape in full production.", photo: food.url, label: "Food" },
      { title: "Village & Community Life", text: "Farming season, local markets and deeper cultural encounters away from the crowds.", photo: crafts.url, label: "Community" },
    ],
  },
  {
    id: "dry", name: "Dry Season", months: "November – May", tag: "Peak & Classic Season",
    summary: "Clear skies, lower humidity and reliable sunshine. This is the traditional tourism window most visitors know.",
    points: ["Best beach weather and calm Atlantic mornings", "Peak bird migration (especially Nov–Feb)", "Ideal for river cruises and upcountry travel", "Cooler nights in December & January (Harmattan)", "Busier coast and higher prices December–February"],
    cards: [
      { title: "Winter Sunshine on the Atlantic", text: "Breakfast beside the ocean while the north is in winter.", photo: sanyang.url, label: "Coast" },
      { title: "Banjul & Arch 22", text: "Clear days for city walks, markets and heritage landmarks.", photo: arch.url, label: "Heritage" },
      { title: "Festival Season", text: "Cultural festivals, music and celebrations through the cooler months.", photo: festivals.url, label: "Festivals" },
      { title: "Music & Living Culture", text: "Kora evenings and live performance across the coast.", photo: music.url, label: "Culture" },
      { title: "Weddings & Traditions", text: "Colourful ceremonies and dress traditions of the season.", photo: wedding.url, label: "Culture" },
    ],
  },
];

export const whyGreen = [
  { title: "A Different Kind of Beauty", text: "After the first rains, the land turns emerald. Fields, forests and riverbanks glow with life, and the sky becomes more dramatic." },
  { title: "Space & Authenticity", text: "With fewer international visitors, you experience a quieter, more genuine Gambia — local markets, village life and empty stretches of beach." },
  { title: "Better Value", text: "Accommodation and some experiences are often more affordable. Your budget stretches further, whether you stay longer or travel deeper inland." },
  { title: "Living Landscapes", text: "Rivers run fuller, birds are active, and farming communities are in full rhythm." },
  { title: "Fresh Air & Clean Skies", text: "Rain washes the air; colours appear richer and the light can be extraordinary at sunrise and sunset." },
  { title: "A More Meaningful Journey", text: "Green-season travel supports year-round tourism and communities beyond the coastal strip." },
];

export const offSeasonFaq = [
  { q: "What is the weather like?", a: "Warm and humid, with tropical showers, thunderstorms and sunny intervals. August and September are typically among the wettest months; prolonged rain is possible." },
  { q: "Can I visit beaches and nature reserves?", a: "Yes, where access and weather permit. Check local sea conditions, road access and opening arrangements before travelling." },
  { q: "Are hotels and excursions available?", a: "Some businesses operate year-round; others reduce services or close seasonally. Confirm accommodation, flights and excursions in advance." },
  { q: "How can my visit make a difference?", a: "Choose locally owned accommodation, guides, artisans and community experiences to support tourism livelihoods throughout the year." },
];
