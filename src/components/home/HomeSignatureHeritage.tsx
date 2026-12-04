import { Link } from "@tanstack/react-router";
import { ArrowRight, Landmark, TreePine } from "lucide-react";
import { signatureCollections, signaturePhoto } from "@/lib/signature-heritage";

export function HomeSignatureHeritage() {
  return <section className="home-signature" aria-labelledby="home-signature-title">
    <div className="home-signature-heading">
      <p className="hw-kicker">NaTAA signature collections</p>
      <h2 id="home-signature-title" className="font-display">Ancient stones. Living giants.</h2>
      <p>Two extraordinary collections reveal The Gambia's heritage through monuments shaped by hand and landmarks shaped by nature.</p>
    </div>
    <div className="home-signature-grid">
      {signatureCollections.map(collection => {
        const photo = signaturePhoto(collection.heroPhoto);
        const Icon = collection.theme === "tree" ? TreePine : Landmark;
        return <article key={collection.slug} className={`home-signature-card is-${collection.theme}`}>
          <Link to={collection.path} className="home-signature-photo" aria-label={`Explore ${collection.title}`}>
            <img src={photo.url} alt={photo.alt} width={1280} height={850} loading="lazy" />
            <span><Icon aria-hidden />{collection.theme === "tree" ? "Living Heritage" : "Ancient Heritage"}</span>
          </Link>
          <p className="home-signature-credit"><a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a></p>
          <div className="home-signature-body">
            <h3 className="font-display">{collection.title}</h3>
            <p className="home-signature-subtitle">{collection.subtitle}</p>
            <p>{collection.tagline}</p>
            <Link to={collection.path}>{collection.theme === "tree" ? "Meet the Giants" : "Uncover the Mysteries"}<ArrowRight aria-hidden /></Link>
          </div>
        </article>;
      })}
    </div>
  </section>;
}
