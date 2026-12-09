import { useState } from "react";
import { Download } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { downloadSocialBlob, renderSocialCard, type SocialFormat } from "@/lib/event-share-card";
import { happeningShareCard, type Happening } from "@/lib/happenings";
import { monthExportCaptions, monthExportEntries } from "@/lib/month-social-export";

export function MonthlyEventsDownload({ month, items }: { month: string; items: Happening[] }) {
  const [open, setOpen] = useState(false);
  const [format, setFormat] = useState<SocialFormat>("feed");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState<Blob | null>(null);
  const [notice, setNotice] = useState("");
  const prepare = async () => {
    setBusy(true); setReady(null); setNotice(""); setProgress(0);
    try {
      const { default: JSZip } = await import("jszip");
      const zip = new JSZip();
      const cards = items.map(item => {
        const card = happeningShareCard(item);
        return { ...card, pageUrl: new URL(card.pageUrl ?? "/whats-happening", window.location.origin).href };
      });
      for (const [index, entry] of monthExportEntries(cards, format).entries()) {
        zip.file(entry.filename, await renderSocialCard(entry.card, format));
        setProgress(index + 1);
      }
      zip.file("captions-and-credits.txt", monthExportCaptions(cards, month));
      setReady(await zip.generateAsync({ type: "blob", compression: "STORE" }));
      setNotice(`Your ${items.length} images and captions are ready.`);
    } catch { setNotice("We couldn’t prepare the collection. Please try again. No incomplete archive was downloaded."); }
    finally { setBusy(false); }
  };
  return <>
    <button type="button" className="social-share-trigger" disabled={!items.length} onClick={() => { setOpen(true); setReady(null); setNotice(""); }}><Download size={16} />Download {month} carousel</button>
    <Dialog open={open} onOpenChange={value => { if (!busy) setOpen(value); }}><DialogContent className="social-share-dialog">
      <DialogTitle>Download {month} carousel</DialogTitle>
      <DialogDescription>{items.length} matching happenings, including items beyond “See more”. Every image includes the faded NaTAA logo. The ZIP contains numbered PNGs and captions with credits.</DialogDescription>
      <div className="social-share-formats" role="group" aria-label="Monthly image format">
        <button disabled={busy} aria-pressed={format === "feed"} onClick={() => { setFormat("feed"); setReady(null); setNotice(""); }}>Feed · 1080 × 1350</button>
        <button disabled={busy} aria-pressed={format === "story"} onClick={() => { setFormat("story"); setReady(null); setNotice(""); }}>Story · 1080 × 1920</button>
      </div>
      <p className="social-share-note">This includes the selected month and theme. Seasonal ideas and unconfirmed dates remain labelled. Unzip, then upload the images to Instagram, Facebook or TikTok; split into multiple posts if your app limits slides. No automatic posting is included.</p>
      <div className="social-share-actions">
        <button disabled={busy || !items.length} onClick={() => void prepare()}>{busy ? `Preparing ${progress} of ${items.length}…` : "Prepare monthly ZIP"}</button>
        <button disabled={!ready || busy} onClick={() => { if (ready) { downloadSocialBlob(ready, `nataa-${month.toLowerCase()}-${format}-carousel.zip`); setNotice("ZIP downloaded. Unzip it to find the numbered images and captions."); } }}><Download size={16} />Download ZIP</button>
      </div>
      <p role="status" className="social-share-note">{notice || (busy ? `Preparing image ${Math.min(progress + 1, items.length)} of ${items.length}. Keep this window open.` : "Prepare the collection first, then download when it is ready.")}</p>
    </DialogContent></Dialog>
  </>;
}