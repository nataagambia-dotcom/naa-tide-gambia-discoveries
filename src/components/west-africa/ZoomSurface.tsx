import type { ReactNode } from "react";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";
import { Minus, Plus, RotateCcw } from "lucide-react";

/** Browser-only zoom and pan surface, loaded behind ClientOnly; wheel and pinch zoom share the library's pointer-anchor math. */
export default function ZoomSurface({ children }: { children: ReactNode }) {
  return <TransformWrapper initialScale={1} minScale={1} maxScale={4} wheel={{ step: 0.15 }} panning={{ velocityDisabled: true }} doubleClick={{ disabled: true }} smooth={false}>
    {({ zoomIn, zoomOut, resetTransform }) => <>
      <div className="twa-zoom-controls" aria-label="Map zoom controls"><button type="button" aria-label="Zoom in on the corridor map" onClick={() => void zoomIn(0.25, 0)}><Plus aria-hidden /></button><button type="button" aria-label="Zoom out of the corridor map" onClick={() => void zoomOut(0.25, 0)}><Minus aria-hidden /></button><button type="button" aria-label="Reset corridor map" onClick={() => void resetTransform(0)}><RotateCcw aria-hidden /></button><span>Scroll or pinch to zoom · drag to explore</span></div>
      <TransformComponent wrapperClass="twa-zoom-window" contentClass="twa-zoom-content">{children}</TransformComponent>
    </>}
  </TransformWrapper>;
}
