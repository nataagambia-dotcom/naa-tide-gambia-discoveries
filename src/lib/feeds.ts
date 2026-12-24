import { travelNews, type NewsArticle } from "@/lib/travel-news";
import { SITE_ORIGIN } from "@/lib/site-origin";

const esc = (value: string) => value.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c] ?? c);

/** RSS 2.0 feed of Gambia Travel News, newest first. A date is written only when the article has a valid one. */
export function newsFeed(articles: NewsArticle[] = travelNews, origin = SITE_ORIGIN) {
  const items = articles.map(article => {
    const link = `${origin}/travel-news/${encodeURIComponent(article.slug)}`;
    const when = /^\d{4}-\d{2}-\d{2}$/.test(article.date) ? new Date(`${article.date}T00:00:00Z`) : null;
    return `<item><title>${esc(article.title)}</title><link>${esc(link)}</link><guid isPermaLink="true">${esc(link)}</guid>`
      + (when && !Number.isNaN(when.getTime()) ? `<pubDate>${when.toUTCString()}</pubDate>` : "")
      + `<category>${esc(article.category)}</category><description>${esc(article.summary)}</description></item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>`
    + `<title>Gambia Travel News — NaTAA Gambia</title><link>${origin}/travel-news</link>`
    + `<description>Travel and tourism news from The Gambia, published by NaTAA Gambia.</description><language>en</language>`
    + `<atom:link href="${origin}/rss" rel="self" type="application/rss+xml" />${items.join("")}</channel></rss>`;
}
