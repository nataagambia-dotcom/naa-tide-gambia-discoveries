import { useEffect, useState } from "react";
import { Download, Link2, Share2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { downloadSocialBlob, renderSocialCard, socialCaption, socialFilename, type ShareEvent, type SocialFormat } from "@/lib/event-share-card";

export function SocialShareButton({ card, label = "Share", className = "" }: { card: ShareEvent; label?: string; className?: string }) {
  const [open, setOpen] = useState(false), [format, setFormat] = useState<SocialFormat>("feed");
  const [ready, setReady] = useState<{ blob: Blob; url: string } | null>(null), [notice, setNotice] = useState("");
  const { title, when, place, photoUrl, credit, pageUrl, label: kind } = card;
  useEffect(() => {
    if (!open) return;
    let cancelled = false, url: string | undefined;
    setReady(null); setNotice("");
    void renderSocialCard({ title, when, place, photoUrl, credit, label: kind, pageUrl: new URL(pageUrl ?? window.location.href, window.location.origin).href }, format)
      .then(blob => { if (!cancelled) { url = URL.createObjectURL(blob); setReady({ blob, url }); } })
      .catch(() => { if (!cancelled) setNotice("We couldn’t create this card. Please try again or copy the link."); });
    return () => { cancelled = true; if (url) URL.revokeObjectURL(url); };
  }, [open, format, title, when, place, photoUrl, credit, pageUrl, kind]);
  const download = () => { if (ready) { downloadSocialBlob(ready.blob, socialFilename(title, format)); setNotice("Card downloaded. Upload it to Instagram, Facebook or TikTok."); } };
  const share = async () => {
    if (!ready) return;
    const file = new File([ready.blob], socialFilename(title, format), { type: "image/png" });
    const data = { files: [file], title, text: socialCaption({ ...card, pageUrl: new URL(pageUrl ?? window.location.href, window.location.origin).href }) };
    if (navigator.canShare?.(data)) {
      try { await navigator.share(data); setNotice("Shared using your device’s apps."); return; }
      catch (error) { if (error instanceof DOMException && error.name === "AbortError") return; }
    }
    download();
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(new URL(pageUrl ?? window.location.href, window.location.origin).href); setNotice("Link copied."); }
    catch { setNotice("Copy this page’s address from your browser instead."); }
  };
  const copyCaption = async () => {
    try { await navigator.clipboard.writeText(socialCaption({ ...card, pageUrl: new URL(pageUrl ?? window.location.href, window.location.origin).href })); setNotice("Caption copied, including credits and source links. Paste it with your image."); }
    catch { setNotice("Your browser couldn’t copy the caption. Share the image using your device instead."); }
  };
  return <>
    <button type="button" className={`social-share-trigger ${className}`} onClick={e => { e.preventDefault(); e.stopPropagation(); setOpen(true); }}><Share2 size={15} />{label}</button>
    <Dialog open={open} onOpenChange={setOpen}><DialogContent className="social-share-dialog" onClick={e => e.stopPropagation()}>
      <DialogTitle>Share your Gambia discovery</DialogTitle>
      <DialogDescription>Download the image or share it to Instagram, Facebook, TikTok, WhatsApp and more. NaTAA branding is included in every image. Download for Instagram, Facebook or TikTok, or share through your device.</DialogDescription>
      <div className="social-share-formats" role="group" aria-label="Image format">
        <button type="button" aria-pressed={format === "feed"} onClick={() => setFormat("feed")}>Feed · 1080 × 1350</button>
        <button type="button" aria-pressed={format === "story"} onClick={() => setFormat("story")}>Story · 1080 × 1920</button>
      </div>
      <div className="social-share-preview">{ready ? <img src={ready.url} alt={`NaTAA branded ${format} card: ${title}`} /> : <p role="status">{notice || "Preparing your branded image…"}</p>}</div>
      <div className="social-share-actions">
        <button type="button" disabled={!ready} onClick={download}><Download size={16} />Download PNG</button>
        <button type="button" disabled={!ready} onClick={() => void share()}><Share2 size={16} />Share image</button>
        <button type="button" onClick={() => void copy()}><Link2 size={16} />Copy link</button>
        <button type="button" onClick={() => void copyCaption()}><Link2 size={16} />Copy caption & credits</button>
      </div>
      <p className="social-share-note" role="status">{notice || "Available apps depend on your device. The watermark discourages uncredited reuse but cannot prevent editing."}</p>
    </DialogContent></Dialog>
  </>;
}
