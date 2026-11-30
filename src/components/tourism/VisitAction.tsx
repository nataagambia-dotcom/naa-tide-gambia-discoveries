import { useState } from "react";
import { Check, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export function VisitAction() {
  const [open, setOpen] = useState(false);
  return <>
    <Button variant="outline" onClick={() => setOpen(true)} className="visit-record-button"><Check />I Visited Here</Button>
    <Dialog open={open} onOpenChange={setOpen}><DialogContent>
      <UserRound className="size-8 text-brand-green" />
      <DialogTitle>Your NaTAA Gambia Challenge</DialogTitle>
      <DialogDescription>Sign-in and your personal visited-places collection are not available yet. Your visit has not been recorded.</DialogDescription>
      <Button variant="outline" onClick={() => setOpen(false)}>Back to this place</Button>
    </DialogContent></Dialog>
  </>;
}