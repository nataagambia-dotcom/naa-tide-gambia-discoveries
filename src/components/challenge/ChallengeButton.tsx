import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toggleChallenge, useChallenge } from "@/lib/challenge";

/** "I Visited Here" for sites, "I Have Experienced This" for experiences — past tense, because visitors record what they did. */
export function ChallengeButton({ itemKey, kind, compact }: { itemKey: string; kind: "site" | "experience"; compact?: boolean }) {
  const done = useChallenge().includes(itemKey);
  const label = kind === "site" ? (done ? "I visited here ✓" : "I Visited Here") : (done ? "I experienced this ✓" : "I Have Experienced This");
  return <Button type="button" variant="outline" aria-pressed={done} onClick={() => toggleChallenge(itemKey)}
    className={`challenge-btn ${done ? "is-done" : ""} ${compact ? "is-compact" : ""}`}>
    {done ? <Check /> : <Sparkles />}{label}
  </Button>;
}
