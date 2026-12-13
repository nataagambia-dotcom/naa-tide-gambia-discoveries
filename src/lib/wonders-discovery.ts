import { wonders } from "@/lib/wonders";
import { signatureCollections } from "@/lib/signature-heritage";
import { islands } from "@/lib/islands";
import { canonicalSiteKey, findSite, type TourismSite } from "@/lib/tourism";

export function wonderPlaces(id: string): TourismSite[] {
  const signature = signatureCollections.find(item => item.slug === id);
  const keys = signature ? signature.items.flatMap(item => item.siteKey ? [item.siteKey] : [])
    : id === "river" ? ["NATAA-ID-D014"]
    : id === "niumi-biosphere" ? ["NATAA-ID-D015", "NATAA-ID-G072", "NATAA-ID-G070"]
    : id === "roofs" ? ["NATAA-ID-D016", "NATAA-ID-G114", "NATAA-ID-G115", "NATAA-ID-G116", "NATAA-ID-G117"]
    : id === "hidden-islands" ? islands.flatMap(item => item.site ? [item.site.key] : []) : [];
  return [...new Set(keys.map(canonicalSiteKey))].map(findSite).filter((site): site is TourismSite => !!site);
}
export function wonderProgress(visited: string[]) {
  const saved = new Set(visited.map(canonicalSiteKey));
  return wonders.map(wonder => {
    const places = wonderPlaces(wonder.id);
    const count = places.filter(site => saved.has(site.key)).length;
    return { id: wonder.id, count, total: places.length, complete: places.length > 0 && count === places.length };
  });
}
export const wonderQuestions = [
  { question: "Which wonder gave The Gambia its name?", options: ["River Gambia", "Baobabs", "Stone circles"], answer: 0, explanation: "The River Gambia is the country’s defining geographical landmark." },
  { question: "Which places are associated with megalithic heritage?", options: ["Jinack and Bijol", "Wassu and Kerr Batch", "Banjul and Barra"], answer: 1, explanation: "Wassu and Kerr Batch are part of the region’s remarkable stone-circle heritage." },
  { question: "Which trees are celebrated in Guardians of Time?", options: ["Mangroves", "Palms", "Baobabs"], answer: 2, explanation: "Baobabs connect natural heritage with community memory." },
  { question: "Which wonder explores a UNESCO biosphere reserve?", options: ["Niumi", "The eastern hills", "Stone circles"], answer: 0, explanation: "Niumi brings together coastal ecosystems, wildlife and living communities." },
  { question: "What does The Roofs of The Gambia celebrate?", options: ["Ocean reefs", "Hills and geographical landmarks", "Ancient pottery"], answer: 1, explanation: "The collection offers a different perspective on a low-lying country." },
  { question: "Which of these is an island associated with Gambian history?", options: ["Wassu", "Sare Firasu", "Kunta Kinteh Island"], answer: 2, explanation: "Kunta Kinteh Island is associated with the country’s riverine historical heritage." },
];
export function wonderQuizScore(answers: number[]) {
  return wonderQuestions.filter((question, index) => answers[index] === question.answer).length;
}
