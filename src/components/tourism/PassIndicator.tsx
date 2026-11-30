import { Ticket } from "lucide-react";
export function PassIndicator({ included }: { included: boolean }) {
  if (!included) return null;
  return <span className="pass-indicator"><Ticket aria-hidden="true" /><span><small>Included with</small>Discovery Visitor Pass</span></span>;
}
