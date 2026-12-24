import { createFileRoute } from "@tanstack/react-router";
import { Newspaper } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeNewsTicker } from "@/components/home/HomeNewsTicker";
import { NewsCard } from "@/components/news/NewsCard";
import { travelNews } from "@/lib/travel-news";

export const Route = createFileRoute("/travel-news/")({ staticData: { sitemap: true },
  head: () => ({ meta: [{ title: "Gambia Travel News | NaTAA Gambia" }, { name: "description", content: "Travel updates, destination guides and stories about The Gambia from NaTAA Gambia." }] }),
  component: NewsIndex,
});

function NewsIndex() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <HomeNewsTicker />
      <main className="tn-inner tn-page">
        <p className="tn-kicker"><Newspaper size={16} />Gambia Travel News</p>
        <h1>Stories & <span>travel updates</span></h1>
        <p className="tn-lead">Published articles from NaTAA Gambia: travel guides, heritage, nature, food and news from across The Gambia.</p>
        <div className="tn-grid">{travelNews.map(a => <NewsCard key={a.slug} a={a} />)}</div>
        <p className="tn-count">Showing <b>{travelNews.length}</b> of <b>{travelNews.length}</b> articles</p>
      </main>
    </div>
  );
}
