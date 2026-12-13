import { Link } from "@tanstack/react-router";
import { ArrowRight, BedDouble, CarFront, UtensilsCrossed, type LucideIcon } from "lucide-react";
import { foodGuide } from "@/lib/themes";
import { findListing, findPartner, type SectionSlug } from "@/lib/top-picks";
import { regionCover, type Region } from "@/lib/regions";

type ServicePhoto = { url: string; credit: string; source: string };
type Service = {
  id: string;
  label: string;
  copy: string;
  action: string;
  imageAlt: string;
  icon: LucideIcon;
  photo: ServicePhoto | null;
  search: { section: SectionSlug; cat?: string };
};

const foodPhoto = foodGuide.sections.flatMap(section => section.items).find(item => item.title === "Chicken Yassa")?.photo ?? null;
const stayPhoto = findListing("NTB-0008")?.photos[0] ?? null;
const guidePhoto = findPartner("NTP-0001")?.photos[0] ?? null;

const services: Service[] = [
  { id: "food", label: "Local food & markets", copy: "Discover Gambian dishes, welcoming restaurants and the flavours of everyday life.", action: "Find local flavours", imageAlt: "Chicken Yassa served with rice", icon: UtensilsCrossed, photo: foodPhoto, search: { section: "featured", cat: "Restaurants" } },
  { id: "stay", label: "Accommodation", copy: "Browse beachside retreats, hotels and places to rest between regional adventures.", action: "Browse places to stay", imageAlt: "Coco Ocean Resort & Spa beside the Atlantic coast", icon: BedDouble, photo: stayPhoto, search: { section: "featured", cat: "Hotels & Accommodation" } },
  { id: "guide", label: "Guides & transport", copy: "Meet local tourism partners who can help with the journey and the stories along the way.", action: "Meet local guides", imageAlt: "Lamin of Kinteh Tourist Gambia on a Gambian beach", icon: CarFront, photo: guidePhoto, search: { section: "partners" } },
];

/** Region-specific closing feature; nationwide service directories are labelled honestly. */
export function RegionStay({ region }: { region: Region }) {
  const photo = regionCover(region);
  return <section className="rg-stay" aria-labelledby="rg-stay-title">
    {photo && <figure className="rg-stay-photo">
      <img src={photo.url} alt={photo.alt} width={800} height={760} loading="lazy" />
      <figcaption><a href={photo.source} target="_blank" rel="noreferrer">{photo.credit}</a></figcaption>
    </figure>}
    <div className="rg-stay-content">
      <p className="rg-eyebrow">STAY A LITTLE LONGER</p>
      <h2 id="rg-stay-title">Taste the region. Stay the night.</h2>
      <p className="rg-stay-lede">Make more of your time in {region.name}. Enjoy local flavours, find a welcoming base and meet people who know the way.</p>
      <div className="rg-services">{services.map(service => {
        const Icon = service.icon;
        return <article key={service.id} className="rg-service" data-service={service.id}>
          <Link to="/top-picks" search={service.search} className="rg-service-main">
            {service.photo && <div className="rg-service-media">
              <img src={service.photo.url} alt={service.imageAlt} width={640} height={360} loading="lazy" />
              <span className="rg-service-icon" aria-hidden="true"><Icon /></span>
            </div>}
            <div className="rg-service-copy"><strong>{service.label}</strong><p>{service.copy}</p><span>{service.action}<ArrowRight aria-hidden="true" /></span></div>
          </Link>
          {service.photo && <a className="rg-service-credit" href={service.photo.source} target="_blank" rel="noreferrer">{service.photo.credit}</a>}
        </article>;
      })}</div>
    </div>
  </section>;
}
