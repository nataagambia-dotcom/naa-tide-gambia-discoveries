import { TierSymbol } from "@/components/tourism/SiteCard";
// New place-card style: tier medal and plain name on a light panel.
export function ClassificationBadge({ classification }: { classification: string }) {
  return <span className="registry-badge registry-badge--new" data-tier={classification.toLowerCase()}><TierSymbol tier={classification} /><span>{classification}</span></span>;
}
