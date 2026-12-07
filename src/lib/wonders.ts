import { signatureCollections } from "@/lib/signature-heritage";
import { islandHero } from "@/lib/islands";
import { findSite } from "@/lib/tourism";
import townHeroes from "@/data/town-heroes.json";
import baobab from "@/assets/wonders/baobab.webp.asset.json";
import mangroves from "@/assets/wonders/mangroves.webp.asset.json";
import hills from "@/assets/wonders/hills.webp.asset.json";
import stones from "@/assets/wonders/stones.webp.asset.json";

const illustratedCover = (url: string, alt: string) => ({ url, alt, credit: "AI-generated editorial illustration · Representative landscape, not a verified site photograph", source: "" });

export const riverWonderSite = findSite("NATAA-ID-D014");
export const niumiWonderSite = findSite("NATAA-ID-D015");
export const roofWonderSite = findSite("NATAA-ID-D016");
const riverPhoto = townHeroes.janjanbureh;
export const wondersHeroPhoto = {
  url: riverPhoto.src,
  alt: "The River Gambia at Janjanbureh, looking upstream",
  credit: riverPhoto.credit,
  source: riverPhoto.source,
};

export const wonders = [
  {
    id: "river", title: "The River That Named a Nation",
    subtitle: "Discover the Majestic River Gambia.",
    description: "A river that shaped a nation, sustained civilisations and continues to connect people, nature, history and culture.",
    photo: wondersHeroPhoto, label: "Rivers & Wetlands", theme: "river",
    siteKey: "NATAA-ID-D014", path: "/sites/$siteId" as const,
  },
  ...signatureCollections.map(collection => ({
    id: collection.slug, title: collection.title,
    subtitle: collection.theme === "stone" ? "The Megalithic Wonders of The Gambia." : "Discover the Majestic Baobabs of The Gambia.",
    description: collection.theme === "stone"
      ? "Journey through centuries of history and uncover the mysteries of an extraordinary archaeological landscape."
      : "Meet nature's living giants and discover the timeless stories rooted beneath their branches.",
    photo: collection.theme === "tree"
      ? illustratedCover(baobab.url, "Illustrated Gambian baobab landscape at sunset")
      : illustratedCover(stones.url, "Illustrated laterite stone circles in a Gambian savanna landscape"),
    label: collection.theme === "tree" ? "Nature & Wildlife" : "Heritage & Culture",
    theme: collection.theme, path: collection.path,
  })),
  {
    id: "niumi-biosphere", title: "Where Nature Knows No Borders",
    subtitle: "Discover the Niumi Biosphere Reserve.",
    description: "Explore The Gambia’s first UNESCO Biosphere Reserve, where mangroves, wildlife, heritage and living communities meet across borders.",
    photo: illustratedCover(mangroves.url, "Illustrated mangrove channels inspired by The Gambia’s coastal wetlands"),
    label: "Biosphere Reserve", theme: "river",
    siteKey: "NATAA-ID-D015", path: "/sites/$siteId" as const,
  },
  {
    id: "roofs", title: "The Roofs of The Gambia",
    subtitle: "Low hills. Big skies. Extraordinary stories.",
    description: "Meet Sare Firasu and the eastern hills, and discover how modern surveying changed our understanding of a remarkably low-lying nation.",
    photo: illustratedCover(hills.url, "Illustrated low laterite hill and expansive Gambian savanna"),
    label: "Hills & Geographical Landmarks", theme: "hill",
    path: "/wonders/roofs-of-the-gambia" as const,
  },
  {
    id: "hidden-islands", title: "A Nation of Hidden Islands",
    subtitle: "Discover the extraordinary islands of The Gambia.",
    description: "Follow the waters from Atlantic sanctuaries to historic river settlements. Your country. Your islands. Your next adventure.",
    photo: islandHero, label: "Islands & River Landscapes", theme: "river",
    path: "/wonders/hidden-islands" as const,
  },
];

export const riverSignificance = [
  { title: "National identity", text: "The country takes its name from the river." },
  { title: "Natural heritage", text: "Mangroves, wetlands, islands, wildlife and remarkable riverside landscapes." },
  { title: "Historical significance", text: "Ancient settlements, trade, colonial encounters and the transatlantic slave trade." },
  { title: "Living culture", text: "Fishing communities, traditional livelihoods and riverside settlements." },
  { title: "Tourism experiences", text: "River cruises, canoeing, birdwatching, sport fishing and sunset excursions." },
  { title: "Geographical significance", text: "It connects the country from the Atlantic coast to its eastern frontier." },
];
