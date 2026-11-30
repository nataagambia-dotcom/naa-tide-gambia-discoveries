import { Ticket } from "lucide-react";
export function PassIndicator({ included }: { included: boolean }) {
  if (!included) return null;
  return <span className="pass-indicator"><Ticket aria-hidden="true" /><span><small>Included with Discovery Visitor Pass</small><strong>Your DVP Grants Access to This Site</strong><em>No Additional Entry Fee</em></span></span>;
}
