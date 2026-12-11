import { SiteCard } from "@/components/tourism/SiteCard";
import type { TourismSite } from "@/lib/tourism";

// Shared listings use the Sites & Attractions card design.
export function RibbonCard({ site, type }: { site: TourismSite; type: string }) {
  return <SiteCard site={site} label={type || undefined} />;
}
