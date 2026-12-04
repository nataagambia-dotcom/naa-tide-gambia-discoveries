import data from "@/data/travel-news.json";
export type NewsArticle = (typeof data)[number];
/** Gambia Travel News articles, newest first. Edit src/data/travel-news.json to publish. */
export const travelNews: NewsArticle[] = [...data].sort((a, b) => b.date.localeCompare(a.date));
export const findArticle = (slug: string) => travelNews.find(a => a.slug === slug);
export const newsDate = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
