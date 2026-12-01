import { DiscoverMap } from "./DiscoverMap";
import { discoverTowns } from "@/lib/discover";

export function DiscoverGambia() {
  return <section id="discover-gambia" className="dg-section">
    <div className="mx-auto max-w-[1500px] px-5 sm:px-8">
      <p className="dg-kicker">Interactive tourism map</p>
      <h2 className="dg-title">Discover The Gambia</h2>
      <DiscoverMap towns={discoverTowns} />
    </div>
  </section>;
}
