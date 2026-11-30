import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SeeMore({ shown, total, onMore, onAll }: { shown: number; total: number; onMore: () => void; onAll?: () => void }) {
  return <div className="see-more-options">
    <span>{shown} of {total}</span>
    <Button variant="ghost" className="see-more-button" onClick={onMore}>See more options<ChevronDown aria-hidden="true" /></Button>
    {onAll && <Button variant="link" onClick={onAll}>See all {total}</Button>}
  </div>;
}