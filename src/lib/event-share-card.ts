/** Draws a 1080×1350 social-ready event card in the browser and downloads or shares it. */
export type ShareEvent = { title: string; when: string; place: string; label: string; photoUrl?: string | undefined };

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((res, rej) => {
    const img = new Image(); img.crossOrigin = "anonymous";
    img.onload = () => res(img); img.onerror = rej; img.src = src;
  });
}

function wrap(ctx: CanvasRenderingContext2D, text: string, max: number) {
  const lines: string[] = []; let line = "";
  for (const w of text.split(" ")) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > max && line) { lines.push(line); line = w; } else line = t;
  }
  if (line) lines.push(line);
  return lines.slice(0, 4);
}

async function render(e: ShareEvent): Promise<Blob> {
  const W = 1080, H = 1350, c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d")!;
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#0b1f3a"); bg.addColorStop(1, "#123a5e");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  if (e.photoUrl) {
    try {
      const img = await loadImage(e.photoUrl);
      const ph = 780, s = Math.max(W / img.width, ph / img.height);
      ctx.drawImage(img, (W - img.width * s) / 2, (ph - img.height * s) / 2, img.width * s, img.height * s);
      const fade = ctx.createLinearGradient(0, 460, 0, 800);
      fade.addColorStop(0, "rgba(11,31,58,0)"); fade.addColorStop(1, "#0b1f3a");
      ctx.fillStyle = fade; ctx.fillRect(0, 0, W, 800);
    } catch { /* keep the plain card if the photo cannot be drawn */ }
  }
  ctx.fillStyle = "#e9c46a";
  ctx.font = "800 30px system-ui, sans-serif";
  ctx.fillText(`✦  ${e.label.toUpperCase()}`, 72, 860);
  ctx.fillStyle = "#ffffff"; ctx.font = "800 76px Georgia, serif";
  let y = 960;
  for (const l of wrap(ctx, e.title, W - 144)) { ctx.fillText(l, 72, y); y += 86; }
  ctx.fillStyle = "#f4e3b5"; ctx.font = "600 36px system-ui, sans-serif";
  ctx.fillText(e.when, 72, y + 20);
  ctx.font = "500 32px system-ui, sans-serif";
  ctx.fillText(e.place.length > 52 ? `${e.place.slice(0, 50)}…` : e.place, 72, y + 70);
  ctx.fillStyle = "#e9c46a"; ctx.fillRect(72, H - 150, 120, 5);
  ctx.fillStyle = "#ffffff"; ctx.font = "800 34px system-ui, sans-serif";
  ctx.fillText("NaTAA Gambia", 72, H - 90);
  ctx.fillStyle = "#c9d6e6"; ctx.font = "500 28px system-ui, sans-serif";
  ctx.fillText("Come. Experience. Belong.", 72, H - 48);
  return new Promise((res, rej) => c.toBlob(b => (b ? res(b) : rej(new Error("render"))), "image/png"));
}

export async function downloadEventCard(e: ShareEvent) {
  const blob = await render(e);
  const file = `nataa-${e.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.png`;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = file; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

export async function shareEventCard(e: ShareEvent) {
  const blob = await render(e);
  const f = new File([blob], "nataa-event.png", { type: "image/png" });
  const data = { files: [f], title: e.title, text: `${e.title} — ${e.when}, ${e.place}. #VisitTheGambia` };
  if (navigator.canShare?.(data)) return navigator.share(data);
  return downloadEventCard(e);
}
