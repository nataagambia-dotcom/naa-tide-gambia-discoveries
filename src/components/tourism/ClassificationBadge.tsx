import { Gem } from "lucide-react";
export function ClassificationBadge({ classification }: { classification: string }) {
  return <span className="registry-badge" data-tier={classification.toLowerCase()}><Gem aria-hidden="true" /><span>{classification}</span></span>;
}
