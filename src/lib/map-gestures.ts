import type { Map as LeafletMap } from "leaflet";

/**
 * Keeps the page scrolling freely past an embedded map: the wheel zooms only with Ctrl/⌘ held,
 * and on touch screens one finger scrolls the page while two fingers move and zoom the map.
 * Browser-only; call it from the effect that creates the map and run the returned cleanup.
 */
export function gentleMapGestures(map: LeafletMap): () => void {
  const el = map.getContainer();
  const touchFirst = window.matchMedia("(pointer: coarse)").matches;
  const zoomKey = /Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘" : "Ctrl";
  const hint = document.createElement("div");
  hint.className = "map-gesture-hint";
  hint.setAttribute("aria-hidden", "true");
  el.append(hint);
  let timer = 0;
  const show = (text: string) => {
    hint.textContent = text;
    hint.classList.add("is-shown");
    window.clearTimeout(timer);
    timer = window.setTimeout(() => hint.classList.remove("is-shown"), 1400);
  };

  map.scrollWheelZoom.disable();
  if (touchFirst) map.dragging.disable();

  const wheel = (event: WheelEvent) => {
    if (event.ctrlKey || event.metaKey) { map.scrollWheelZoom.enable(); hint.classList.remove("is-shown"); }
    else { map.scrollWheelZoom.disable(); show(`Hold ${zoomKey} and scroll to zoom the map`); }
  };
  const touchMove = (event: TouchEvent) => {
    if (!map.dragging.enabled() && event.touches.length === 1) show("Use two fingers to move the map");
    else hint.classList.remove("is-shown");
  };
  el.addEventListener("wheel", wheel, { capture: true, passive: true });
  el.addEventListener("touchmove", touchMove, { passive: true });
  return () => {
    window.clearTimeout(timer);
    el.removeEventListener("wheel", wheel, { capture: true });
    el.removeEventListener("touchmove", touchMove);
    hint.remove();
  };
}
