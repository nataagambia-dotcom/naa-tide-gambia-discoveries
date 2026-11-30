import { CalendarPlus, CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toggleTrip, useTripPlanner } from "@/lib/trip-planner";

export function TripPlannerButton({ siteKey, compact = false }: { siteKey: string; compact?: boolean }) {
  const trip = useTripPlanner();
  const added = trip.includes(siteKey);
  return <Button type="button" size={compact ? "sm" : "default"} variant={added ? "default" : "outline"} className="trip-button" aria-pressed={added} onClick={e => { e.preventDefault(); toggleTrip(siteKey); }}>
    {added ? <CalendarCheck /> : <CalendarPlus />}{added ? "In your trip planner" : "Add to trip planner"}{!compact && trip.length > 0 && <span className="trip-count">{trip.length}</span>}
  </Button>;
}
