import logo from "@/assets/nataa-logo.png.asset.json";

/** One branded renderer for events, registered places and experiences. Browser APIs run only on demand. */
export type ShareEvent = { title: string; when: string; place: string; label: string; photoUrl?: string | undefined; credit?: string | undefined; pageUrl?: string | undefined; attribution?: string | undefined };
export type SocialFormat = "feed" | "story";
export const socialDimensions = (format: SocialFormat) => ({ width: 1080, height: format === "story" ? 1920 : 1350 });
export const socialFilename = (title: string, format: SocialFormat) => `nataa-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "discovery"}-${format}.png`;

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image(); img.crossOrigin = "anonymous";
    const timer = setTimeout(() => reject(new Error("Image unavailable")), 8000);
    img.onload = () => { clearTimeout(timer); resolve(img); };
    img.onerror = () => { clearTimeout(timer); reject(new Error("Image unavailable")); };
    img.src = src;
  });
}
function lines(ctx: CanvasRenderingContext2D, text: string, width: number) {
  const result: string[] = []; let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > width && line) { result.push(line); line = word; } else line = next;
  }
  if (line) result.push(line);
  return result;
}
function fittedText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, width: number, height: number, initial: number, weight: string, color: string) {
  let size = initial, rows: string[] = [];
  do { ctx.font = `${weight} ${size}px system-ui, sans-serif`; rows = lines(ctx, text, width); if (rows.length * size * 1.22 <= height) break; size -= 2; } while (size > 16);
  ctx.fillStyle = color;
  rows.forEach((row, i) => ctx.fillText(row, x, y + i * size * 1.22, width));
}

export async function renderSocialCard(e: ShareEvent, format: SocialFormat = "feed"): Promise<Blob> {
  const { width: W, height: H } = socialDimensions(format), c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d"); if (!ctx) throw new Error("Image cards are unavailable in this browser.");
  const [photo, brand] = await Promise.all([e.photoUrl ? loadImage(e.photoUrl).catch(() => null) : null, loadImage(logo.url).catch(() => null)]);
  ctx.fillStyle = "#0b1f3a"; ctx.fillRect(0, 0, W, H);
  const ph = format === "story" ? 1190 : 700;
  if (photo) {
    const scale = Math.max(W / photo.width, ph / photo.height);
    ctx.drawImage(photo, (W - photo.width * scale) / 2, (ph - photo.height * scale) / 2, photo.width * scale, photo.height * scale);
  }
  const fade = ctx.createLinearGradient(0, 0, 0, ph + 100);
  fade.addColorStop(0, "rgba(11,31,58,.2)"); fade.addColorStop(.55, "rgba(11,31,58,.1)"); fade.addColorStop(1, "#0b1f3a");
  ctx.fillStyle = fade; ctx.fillRect(0, 0, W, ph + 100);
  // Burn the watermark into the pixels after the photograph, never as a removable layer.
  if (brand) {
    const stamp = document.createElement("canvas"); stamp.width = 500; stamp.height = 500;
    const sc = stamp.getContext("2d");
    if (sc) {
      sc.drawImage(brand, 0, 0, 500, 500);
      const image = sc.getImageData(0, 0, 500, 500);
      for (let i = 0; i < image.data.length; i += 4) {
        if (image.data[i]! > 235 && image.data[i + 1]! > 235 && image.data[i + 2]! > 235) image.data[i + 3] = 0;
      }
      sc.putImageData(image, 0, 0);
      ctx.save(); ctx.globalAlpha = .38; ctx.drawImage(stamp, W - 64 - 150, format === "story" ? 110 : 40, 150, 150); ctx.restore();
    }
  }
  if (!brand) {
  ctx.save(); ctx.globalAlpha = .4;
  ctx.font = "900 30px system-ui, sans-serif"; ctx.fillStyle = "#ffffff"; ctx.textAlign = "right";
  ctx.fillText("NaTAA Gambia", W - 64, format === "story" ? 170 : 75); ctx.restore();
  }
  ctx.font = "800 30px system-ui, sans-serif"; ctx.fillStyle = "#f9d649";
  ctx.fillText("COME. EXPERIENCE. BELONG.", 64, format === "story" ? 170 : 75);
  const base = H - 620;
  fittedText(ctx, e.label.toUpperCase(), 64, base, 952, 62, 28, "800", "#f9d649");
  fittedText(ctx, e.title, 64, base + 80, 952, 245, 68, "800", "#ffffff");
  fittedText(ctx, e.when, 64, H - 285, 952, 70, 30, "700", "#f9d649");
  fittedText(ctx, e.place, 64, H - 210, 952, 62, 28, "500", "#d8e3ee");
  ctx.fillStyle = "#f9d649"; ctx.fillRect(64, H - 155, 952, 2);
  ctx.font = "800 34px system-ui, sans-serif"; ctx.fillStyle = "#ffffff"; ctx.fillText("NaTAA Gambia", 64, H - 109);
  fittedText(ctx, e.pageUrl ?? "Discover The Smiling Coast of Africa", 64, H - 76, 952, 24, 18, "500", "#d8e3ee");
  fittedText(ctx, photo ? (e.credit ?? "") : "NaTAA editorial card · photograph unavailable", 64, H - 39, 952, 32, 16, "400", "#b8c7d9");
  return new Promise((resolve, reject) => c.toBlob(b => b ? resolve(b) : reject(new Error("Your card could not be created.")), "image/png"));
}
export function downloadSocialBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob), a = document.createElement("a"); a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
export async function downloadEventCard(e: ShareEvent) { downloadSocialBlob(await renderSocialCard(e), socialFilename(e.title, "feed")); }
export const socialCaption = (e: ShareEvent) => `${e.title} — ${e.when}. ${e.place}. #NaTAAGambia #VisitTheGambia #SmilingCoast${e.pageUrl ? `\n${e.pageUrl}` : ""}${e.attribution ? `\n${e.attribution}` : ""}`;
export async function shareEventCard(e: ShareEvent) {
  const blob = await renderSocialCard(e), file = new File([blob], socialFilename(e.title, "feed"), { type: "image/png" });
  const data = { files: [file], title: e.title, text: socialCaption(e) };
  if (navigator.canShare?.(data)) { try { await navigator.share(data); return; } catch (error) { if (error instanceof DOMException && error.name === "AbortError") return; } }
  downloadSocialBlob(blob, file.name);
}
