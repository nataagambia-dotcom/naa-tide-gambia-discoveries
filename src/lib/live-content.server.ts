import { AsyncLocalStorage } from "node:async_hooks";

// Live publishing (Phase 3, Stage 2).
// The CMS writes two private files through cms/lib/storage.mjs: published/current.json (which version is current)
// and published/live-<version>.json (the published collections that differ from the built-in files).
// This module loads the current version once, BEFORE the app's code is first evaluated, so every page, list, map and
// search is built from it. When a newer version is published while this server instance is still running, pages are
// rendered in the visitor's browser from the new version until the instance restarts — never a mix of two versions.
// Switched on with CMS_LIVE_CONTENT=on. Off, or when nothing is live, the website uses its built-in files unchanged.
export type LiveRequest = { script: string | null; clientRender: boolean; note?: string };
type LiveGlobals = { __nataaLiveRequest?: () => LiveRequest | undefined; __NATAA_LIVE__?: Record<string, unknown> };

const requests = new AsyncLocalStorage<LiveRequest>();
const globals = globalThis as LiveGlobals;
globals.__nataaLiveRequest = () => requests.getStore();

let loaded: string | undefined;
let current = "source";
let checked = 0;
let starting: Promise<void> | undefined;

const crawler = /bot|crawl|spider|facebookexternalhit|whatsapp|slurp|preview|embedly|quora|pinterest|telegram|discord|skype|vkshare/i;
const scriptFor = (version: string) => (version === "source" ? null : `/api/public/live-content/${version}.js`);

async function read(key: string, timeoutMs: number, fresh = false): Promise<unknown> {
  const { getBlob, storageMode } = await import("../../cms/lib/storage.mjs");
  return JSON.parse((await getBlob(key, storageMode(), { timeoutMs, fresh })).toString("utf8"));
}

async function currentVersion(timeoutMs: number): Promise<string> {
  try {
    const value = (await read("published/current.json", timeoutMs, true)) as { version?: unknown };
    return typeof value.version === "string" && /^[a-f0-9]{16}$/.test(value.version) ? value.version : "source";
  } catch (error) {
    if (error && typeof error === "object" && "missing" in error && error.missing === true) return "source";
    throw error;
  }
}

async function start(): Promise<void> {
  let version = "source";
  try {
    version = await currentVersion(5000);
    if (version !== "source") {
      const blob = (await read(`published/live-${version}.json`, 8000)) as { collections?: Record<string, unknown> };
      if (!blob.collections || typeof blob.collections !== "object") throw new Error("Malformed published content.");
      globals.__NATAA_LIVE__ = blob.collections;
    }
  } catch {
    // The owner's storage could not be read at start-up: serve the built-in files rather than no website at all.
    // The next successful check marks this instance as out of date, and pages then render from the current version.
    console.error("Published content could not be loaded at start-up; the built-in files are in use for now.");
    version = "source";
  }
  loaded = version;
  current = version;
  checked = Date.now();
}

/** Call before the app's server code is first imported, and once per request. */
export async function prepareLiveContent(request: Request): Promise<LiveRequest> {
  const preview = /(?:^|;\s*)nataa_cms_preview=1(?:;|$)/.test(request.headers.get("cookie") ?? "");
  if (process.env["CMS_LIVE_CONTENT"] !== "on") {
    return preview ? { script: "/api/cms/preview.js", clientRender: true } : { script: null, clientRender: false };
  }
  if (loaded === undefined) await (starting ??= start());
  else if (Date.now() - checked > 15000) {
    checked = Date.now();
    try {
      current = await currentVersion(2500);
    } catch {
      // Keep the last known version; try again on a later request.
    }
  }
  if (preview) return { script: "/api/cms/preview.js", clientRender: true, note: "preview" };
  const held = loaded ?? "source";
  if (current === held) return { script: scriptFor(current), clientRender: false, note: `${held}; current` };
  // Link-preview and search crawlers do not run scripts: they get a complete page from the version this instance holds.
  if (crawler.test(request.headers.get("user-agent") ?? "")) return { script: scriptFor(held), clientRender: false, note: `${held}; newer ${current} exists; complete page for a crawler` };
  return { script: scriptFor(current), clientRender: true, note: `${held}; newer ${current} rendered in the browser` };
}

export function withLiveContent<T>(state: LiveRequest, run: () => T): T {
  return requests.run(state, run);
}
