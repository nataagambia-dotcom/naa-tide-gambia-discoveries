import type { BeyondCollection } from "@/lib/beyond";

export const escapeGroups = [
  { id: "little-ghana", title: "Little Ghana in Gambia", items: ["little-ghana-in-the-gambia"] },
  { id: "cross-border", title: "Close Cross-Border Escapes", items: ["fathala-wildlife-reserve", "saloum-delta", "toubacouta", "missirah", "sipo-island", "kousmar-island"] },
  { id: "southern-senegal", title: "Southern Senegal Coast & Culture", items: ["kafountine", "cap-skirring", "oussouye-jola-cultural-landscapes"] },
  { id: "dakar", title: "Dakar & Surrounds", items: ["dakar", "african-renaissance-monument", "museum-of-black-civilisations", "goree-island", "lake-retba", "bandia-wildlife-reserve"] },
  { id: "extended", title: "Extended Senegal Adventures", items: ["saint-louis", "lompoul-desert", "dindefelo-waterfalls", "bassari-country", "niokolo-koba-national-park"] },
];

export const escapeDestinations: Record<string, { name: string; summary: string; lat: number; lng: number; query: string }> = {
  "little-ghana-in-the-gambia": { name: "Little Ghana", summary: "Ghanaian community & Colourful fishing boats & fresh seafood", lat: 13.383, lng: -16.767, query: "Ghana Town, Brufut, The Gambia" },
  "fathala-wildlife-reserve": { name: "Fathala Wildlife Reserve", summary: "Drive-through safari & big animals", lat: 13.658, lng: -16.449, query: "Fathala Wildlife Reserve, Senegal" },
  "saloum-delta": { name: "Saloum Delta", summary: "Mangrove channels & birdlife", lat: 13.94, lng: -16.49, query: "Saloum Delta, Senegal" },
  toubacouta: { name: "Toubacouta", summary: "River lodge base & boat trips", lat: 13.786, lng: -16.474, query: "Toubacouta, Senegal" },
  missirah: { name: "Missirah", summary: "Quiet delta village life", lat: 13.675, lng: -16.5, query: "Missirah, Fatick, Senegal" },
  "sipo-island": { name: "Sipo Island", summary: "Peaceful island escape", lat: 13.81, lng: -16.51, query: "Sipo Island, Senegal" },
  "kousmar-island": { name: "Kousmar Island", summary: "Birdwatching paradise", lat: 14.137, lng: -16.094, query: "Ile de Kousmar, Senegal" },
  kafountine: { name: "Kafountine", summary: "Laid-back coastal town & beaches", lat: 12.933, lng: -16.747, query: "Kafountine, Senegal" },
  "cap-skirring": { name: "Cap Skirring", summary: "Best beaches in southern Senegal", lat: 12.394, lng: -16.749, query: "Cap Skirring, Senegal" },
  "oussouye-jola-cultural-landscapes": { name: "Oussouye & Jola Cultural Landscapes", summary: "Traditional Jola culture & sacred forests", lat: 12.486, lng: -16.546, query: "Oussouye, Senegal" },
  dakar: { name: "Dakar", summary: "Vibrant capital city life", lat: 14.693, lng: -17.447, query: "Dakar, Senegal" },
  "african-renaissance-monument": { name: "African Renaissance Monument", summary: "Iconic giant statue & views", lat: 14.722, lng: -17.495, query: "African Renaissance Monument, Dakar, Senegal" },
  "museum-of-black-civilisations": { name: "Museum of Black Civilisations", summary: "World-class African history museum", lat: 14.677, lng: -17.433, query: "Musee des Civilisations Noires, Dakar, Senegal" },
  "goree-island": { name: "Gorée Island", summary: "UNESCO slave trade history site", lat: 14.667, lng: -17.398, query: "Goree Island, Senegal" },
  "lake-retba": { name: "Lake Retba – Lac Rose", summary: "Famous pink lake", lat: 14.835, lng: -17.234, query: "Lake Retba, Senegal" },
  "bandia-wildlife-reserve": { name: "Bandia Wildlife Reserve", summary: "Safari close to Dakar", lat: 14.584, lng: -17.018, query: "Reserve de Bandia, Senegal" },
  "saint-louis": { name: "Saint-Louis", summary: "UNESCO colonial island city", lat: 16.032, lng: -16.504, query: "Saint-Louis Island, Senegal" },
  "lompoul-desert": { name: "Lompoul Desert", summary: "Orange-gold sand dunes", lat: 15.458, lng: -16.716, query: "Desert de Lompoul, Senegal" },
  "dindefelo-waterfalls": { name: "Dindéfélo Waterfalls", summary: "Scenic waterfalls in the southeast", lat: 12.375, lng: -12.322, query: "Dindefelo Waterfalls, Senegal" },
  "bassari-country": { name: "Bassari Country", summary: "Terraced landscapes & Bassari culture", lat: 12.604, lng: -12.815, query: "Salemata, Bassari Country, Senegal" },
  "niokolo-koba-national-park": { name: "Niokolo-Koba National Park", summary: "Large wilderness & wildlife park", lat: 13.073, lng: -12.727, query: "Niokolo-Koba National Park, Senegal" },
};

export function escapeChapters(collection: BeyondCollection, group: string) {
  return escapeGroups.filter(g => !group || g.id === group).map(g => ({
    id: g.id, title: g.title, paras: [],
    blocks: g.items.filter(id => collection.items.some(item => item.id === id)).map(id => ({ type: "item" as const, id })),
  }));
}

export const escapeMapLink = (id: string) => {
  const destination = escapeDestinations[id];
  return destination ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination.query)}` : undefined;
};