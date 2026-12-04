import { signatureCollections, signaturePhoto } from "@/lib/signature-heritage";
import { findSite } from "@/lib/tourism";
import townHeroes from "@/data/town-heroes.json";

export const riverWonderSite = findSite("NATAA-ID-D014");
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
    photo: { ...signaturePhoto(collection.heroPhoto), credit: signaturePhoto(collection.heroPhoto).credit.replace(/^Photo:\s*/, "") },
    label: collection.theme === "tree" ? "Nature & Wildlife" : "Heritage & Culture",
    theme: collection.theme, path: collection.path,
  })),
];

export const riverSignificance = [
  { title: "National identity", text: "The country takes its name from the river." },
  { title: "Natural heritage", text: "Mangroves, wetlands, islands, wildlife and remarkable riverside landscapes." },
  { title: "Historical significance", text: "Ancient settlements, trade, colonial encounters and the transatlantic slave trade." },
  { title: "Living culture", text: "Fishing communities, traditional livelihoods and riverside settlements." },
  { title: "Tourism experiences", text: "River cruises, canoeing, birdwatching, sport fishing and sunset excursions." },
  { title: "Geographical significance", text: "It connects the country from the Atlantic coast to its eastern frontier." },
];