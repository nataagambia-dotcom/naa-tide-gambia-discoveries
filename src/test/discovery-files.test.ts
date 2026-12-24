import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { newsFeed } from "@/lib/feeds";
import { sitemapItems } from "@/lib/sitemap-content";
import { retiredSites, tourismSites } from "@/lib/tourism";
import { travelNews } from "@/lib/travel-news";
import { unescoDesignations } from "@/lib/unesco";

describe("public discovery files", () => {
  it("lists every active place once in the sitemap and no retired place", () => {
    const keys = sitemapItems().filter(item => item.routeId === "/sites/$siteId").map(item => item.params["siteId"]);
    expect(new Set(keys).size).toBe(tourismSites.length);
    for (const site of retiredSites) expect(keys).not.toContain(site.key);
  });
  it("dates only news pages, with their own publication date", () => {
    for (const item of sitemapItems()) {
      if (item.routeId !== "/travel-news/$slug") expect(item.lastmod).toBeUndefined();
      else expect(item.lastmod).toBe(travelNews.find(article => article.slug === item.params["slug"])?.date);
    }
  });
  it("writes the news feed on the owner's address, newest first, escaping text", () => {
    const xml = newsFeed();
    const links = [...xml.matchAll(/<item><title>.*?<\/title><link>(.*?)<\/link>/g)].map(match => match[1]);
    expect(links).toEqual(travelNews.map(article => `https://www.nataagambia.com/travel-news/${article.slug}`));
    const [first] = travelNews;
    if (!first) throw new Error("no news");
    expect(newsFeed([{ ...first, title: "Fish & <chips>", date: "soon" }])).toContain("<title>Fish &amp; &lt;chips&gt;</title><link>");
    expect(newsFeed([{ ...first, date: "soon" }])).not.toContain("<pubDate>");
  });
  it("keeps private pages out of llms.txt and points robots.txt at the sitemap", () => {
    const llms = readFileSync("public/llms.txt", "utf8");
    expect(llms).not.toMatch(/\/admin|owner-registry|\/api\//);
    expect(readFileSync("public/robots.txt", "utf8")).toContain("Sitemap: https://www.nataagambia.com/sitemap.xml");
  });
});

describe("UNESCO designations", () => {
  it("joins Wassu, Kerbatch, Kunta Kinteh Island and Niumi by permanent key, keeping the biosphere apart", () => {
    expect(unescoDesignations.map(item => item.places.map(site => site.key))).toEqual([["NATAA-ID-D002", "NATAA-ID-D003"], ["NATAA-ID-D001"], ["NATAA-ID-D015"]]);
    expect(unescoDesignations.filter(item => item.kind === "World Heritage property")).toHaveLength(2);
    expect(unescoDesignations[2]?.kind).toBe("Biosphere Reserve");
  });
});
