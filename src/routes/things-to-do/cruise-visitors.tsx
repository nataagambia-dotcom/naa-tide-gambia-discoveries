import { createFileRoute, Link } from "@tanstack/react-router";
import { Anchor, ArrowRight, Sparkles } from "lucide-react";
import { ActivityBrowser } from "@/components/things-to-do/ActivityBrowser";
import { validateActivitySearch } from "@/lib/activity-discovery";
import { cruiseShoppingTips, cruiseVisitorsPage } from "@/lib/cruise-visitors";

const sharePhoto = cruiseVisitorsPage.groups[0]?.cover?.url;
export const Route = createFileRoute("/things-to-do/cruise-visitors")({ staticData: { sitemap: true },
  validateSearch: validateActivitySearch,
  head: () => ({ meta: [
    { title: "Cruise Visitors — Things to Do | NaTAA Gambia" },
    { name: "description", content: cruiseVisitorsPage.lead },
    { property: "og:title", content: "Cruise Visitors — NaTAA Gambia" },
    { property: "og:description", content: cruiseVisitorsPage.lead },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    ...(sharePhoto?.startsWith("https://") ? [{ property: "og:image", content: sharePhoto }, { name: "twitter:image", content: sharePhoto }] : []),
  ] }),
  component: CruiseVisitorsRoute,
});

function CruiseVisitorsRoute() {
  const { group, page } = Route.useSearch();
  const selectedId = cruiseVisitorsPage.groups.some(item => item.id === group) ? group : undefined;
  return <ActivityBrowser definition={cruiseVisitorsPage} selectedId={selectedId} page={page ?? 1}
    overviewIntro={<section className="cruise-welcome" aria-labelledby="cruise-welcome-title">
      <h2 id="cruise-welcome-title">Congratulations! You have just arrived in one of the world's island capitals.</h2>
      <p>Welcome to Banjul, the capital of The Gambia, situated on historic St Mary's Island, where the majestic River Gambia meets the Atlantic Ocean.</p>
      <p>Beyond the harbour lies a capital rich in history, vibrant markets, cultural treasures, authentic flavours and warm Gambian hospitality.</p>
      <p>Whether you have a few hours or an entire day ashore, a world of discovery awaits you.</p>
      <p className="welcome-brand"><strong>NaTAA Gambia makes it easy for you to make the most of your time ashore.</strong></p>
      <p className="welcome-tagline"><strong>{cruiseVisitorsPage.lead}</strong></p>
      <div className="cruise-choose"><div><strong>Short on time ashore?</strong><span>Tell us how long you have and what you enjoy, and we will pick places near the port for you.</span></div><Link to="/let-us-choose" search={{ visitor: "cruise" }}><Sparkles aria-hidden="true" />Let Us Choose For You<ArrowRight aria-hidden="true" /></Link></div>
    </section>}
    overviewFooter={<><Link to="/things-to-do/cruise-visitor-guide" className="cruise-guide-link"><Anchor aria-hidden="true" />Cruise Visitor Guide<ArrowRight aria-hidden="true" /></Link><Link to="/let-us-choose" search={{ visitor: "cruise" }} className="cruise-guide-link cruise-guide-link--choose"><Sparkles aria-hidden="true" />Let Us Choose For You<ArrowRight aria-hidden="true" /></Link></>}
    collectionIntro={item => item.id === "shopping-dining" ? <div className="cruise-local-tips">{cruiseShoppingTips.map(([title, copy]) => <article key={title}><strong>{title}</strong><p>{copy}</p></article>)}</div> : null}
  />;
}