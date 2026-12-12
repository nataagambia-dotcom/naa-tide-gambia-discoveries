import { Link } from "@tanstack/react-router";
import { nationalSites } from "@/lib/regions";

const services = [
  { label: "Local food & markets", hash: "eat" },
  { label: "Accommodation", hash: "stay" },
  { label: "Guides & transport", hash: "guides" },
];

/** "Stay a little longer" band shared by the region landing and region pages. */
export function RegionStay({ regionName }: { regionName?: string }) {
  const photo = nationalSites[0]?.photos[0];
  return <section className="rg-stay">
    {photo && <figure className="rg-stay-photo"><img src={photo.url} alt={photo.alt} loading="lazy" /><figcaption>{photo.credit}</figcaption></figure>}
    <div>
      <p className="rg-eyebrow">STAY A LITTLE LONGER</p>
      <h2>Taste the region. Stay the night.</h2>
      <div className="rg-services">{services.map(s => <Link key={s.label} to="/top-picks" hash={s.hash} className="rg-service">
        <strong>{s.label}</strong><span>{regionName ? `${regionName} directory →` : "Explore directory →"}</span>
      </Link>)}</div>
    </div>
  </section>;
}
