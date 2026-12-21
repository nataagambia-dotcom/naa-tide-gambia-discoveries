// Vercel only: Lovable hosting serves photos at /__l5e/assets-v1/…, Vercel does not.
// Before a Vercel build, copy every photo the site refers to into public/ at that same
// address, so the deployment serves its own photos. Does nothing anywhere else.
import { mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Plugin } from "vite";

const ADDRESS = /\/__l5e\/assets-v1\/[A-Za-z0-9-]+\/[^"'\\\s)<>]+/g;
const TEXT = /\.(json|tsx?|css|html|mjs|md)$/;

async function walk(dir: string): Promise<string[]> {
  const out: string[] = [];
  for (const e of await readdir(dir, { withFileTypes: true }).catch(() => [])) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (TEXT.test(e.name)) out.push(p);
  }
  return out;
}

export async function copySiteMedia(root: string, origin: string) {
  const addresses = new Set<string>();
  for (const file of await walk(path.join(root, "src")))
    for (const m of (await readFile(file, "utf8")).matchAll(ADDRESS)) addresses.add(m[0]);
  const todo = [...addresses];
  const failed: string[] = [];
  let copied = 0;
  async function one(address: string) {
    const dest = path.join(root, "public", decodeURIComponent(address));
    if (await stat(dest).then((s) => s.size > 0, () => false)) return;
    for (let attempt = 1; ; attempt++) {
      try {
        const res = await fetch(origin + address);
        if (!res.ok || !/^(image|video|audio|font|application\/pdf)/.test(res.headers.get("content-type") ?? ""))
          throw new Error(String(res.status));
        await mkdir(path.dirname(dest), { recursive: true });
        await writeFile(dest, Buffer.from(await res.arrayBuffer()));
        copied++;
        return;
      } catch (e) {
        if (attempt === 3) { failed.push(`${address} (${e instanceof Error ? e.message : e})`); return; }
      }
    }
  }
  await Promise.all(Array.from({ length: 12 }, async () => { for (let a = todo.pop(); a; a = todo.pop()) await one(a); }));
  return { total: addresses.size, copied, failed };
}

export function vercelMedia(): Plugin {
  let done: Promise<void> | undefined;
  return {
    name: "nataa-vercel-media",
    apply: "build",
    buildStart() {
      if (!process.env["VERCEL"]) return;
      done ??= (async () => {
        const origin = (process.env["SITE_MEDIA_ORIGIN"] || "https://naa-tide-gambia-discoveries.lovable.app").replace(/\/$/, "");
        const r = await copySiteMedia(process.cwd(), origin);
        console.log(`[site photos] ${r.total} referenced, ${r.copied} copied from ${origin}, ${r.failed.length} failed`);
        for (const f of r.failed) console.warn(`[site photos] missing: ${f}`);
        if (r.failed.length > r.total * 0.05) throw new Error("Site photos could not be copied; the deployment would show broken images.");
      })();
      return done;
    },
  };
}
