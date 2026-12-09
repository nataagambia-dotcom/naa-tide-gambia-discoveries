import type { ReactNode } from "react";
import river from "@/assets/home/river_gambia_sunlight.jpg.asset.json";
import "./ExploreOpening.css";

/** Homepage cover: one bright River Gambia photograph so visitors can take in the whole river view. */
export function ExploreOpening({ children }: { children: ReactNode }) {
  return <figure className="explore-cover relative" aria-label="The River Gambia in sunlight">
    <div className="home-opening relative overflow-hidden">
      <img src={river.url} alt="A painted pirogue gliding along the River Gambia between mangroves and palm-lined banks"
        className="explore-cover-image" data-active="true" width={1792} height={1008} fetchPriority="high" />
      {children}
    </div>
    <figcaption className="explore-cover-caption"><span>Photo: AI-generated illustration of the River Gambia for NaTAA Gambia</span></figcaption>
  </figure>;
}
