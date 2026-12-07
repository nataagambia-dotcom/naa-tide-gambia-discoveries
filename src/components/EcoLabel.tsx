import { Leaf } from "lucide-react";

/** Editorial sustainability marker, never an environmental certification. */
export function EcoLabel({ children, className = "" }: { children: string; className?: string }) {
  return <span className={`eco-label ${className}`.trim()} title="NaTAA editorial eco story — not a certification">
    <Leaf aria-hidden="true" />
    <span className="eco-label-kind">Eco story</span>
    <span aria-hidden="true">·</span>
    <strong>{children}</strong>
  </span>;
}
