// Shared by server and browser. The server sets a per-request reader; the browser reads what the content script left.
type LiveRequest = { script: string | null; clientRender: boolean };
type LiveGlobals = { __nataaLiveRequest?: () => LiveRequest | undefined; __NATAA_LIVE_SRC__?: string };
const globals = globalThis as LiveGlobals;

/** The published-content script for this page, placed in <head> so it runs before the app's own code. */
export function liveScripts(): { src: string }[] {
  const src = typeof document === "undefined" ? globals.__nataaLiveRequest?.()?.script : globals.__NATAA_LIVE_SRC__;
  return src ? [{ src }] : [];
}

/** True when this request must be rendered in the browser because the server's copy of the content is not the current one. */
export function clientRenderRequested(): boolean {
  return typeof document === "undefined" && globals.__nataaLiveRequest?.()?.clientRender === true;
}
