import { Gem } from "lucide-react";
export function ClassificationBadge({ classification }: { classification: string }) {
  return <span className="registry-badge"><Gem aria-hidden="true" /><span>{classification}</span></span>;
}