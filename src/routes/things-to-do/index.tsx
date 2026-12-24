import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { thingsToDoCategories, thingsToDoTagline } from "@/lib/navigation";

export const Route = createFileRoute("/things-to-do/")({ staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Things to Do in The Gambia | NaTAA Gambia" },
    { name: "description", content: "Choose how you want to spend your time in The Gambia: beach and coast, nature and wildlife, adventure, wellness, dining, sports, family activities and more." },
    { property: "og:title", content: "Things to Do — NaTAA Gambia" },
    { property: "og:description", content: "From the Atlantic coast to the River Gambia and beyond. Come. Experience. Belong." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ThingsToDo,
});

/** The only Things to Do landing: the same categories, order and photos as the Things to Do menu. */
function ThingsToDo() {
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="tourism-main">
    <Link to="/" className="editorial-back"><ArrowLeft />Home</Link>
    <header className="ttd-now-head">
      <p className="section-number">03 / Things to Do</p>
      <h1>Things to Do</h1>
      <p>{thingsToDoTagline}</p>
    </header>
    <nav className="ttd-now-grid" aria-label="Things to Do categories">
      {thingsToDoCategories.map((category, index) => <Link key={category.title} to={category.to} className="ttd-now-card">
        <img src={category.image} alt="" width={800} height={600} loading={index < 4 ? "eager" : "lazy"} />
        <strong>{category.title}</strong>
      </Link>)}
    </nav>
    <p className="ttd-now-credit">Photos are credited on each category page.</p>
    <p className="collection-signoff">Come. Experience. Belong.</p>
  </main></div>;
}
