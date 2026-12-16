import { Link } from "@tanstack/react-router";
import { ArrowRight, Car, Plane, Ship } from "lucide-react";
import { SenegambiaPhoto } from "@/components/senegambia/SenegambiaPhoto";
import { gambiaPhoto, senegalPhoto, travelModes } from "@/lib/senegambia";

const icons = { sea: Ship, air: Plane, road: Car };

/** Front-page invitation: begin a Senegal journey in The Gambia. Leads to /beyond/senegambia. */
export function HomeSenegambia() {
  return <section className="sgb-home" aria-labelledby="sgb-home-title">
    <div className="sgb-home-copy">
      <p className="sgb-eyebrow">Nearby Escapes: Senegambia</p>
      <h2 id="sgb-home-title">Going to Senegal?<br /><em>Start Your Journey in The Gambia.</em></h2>
      <p>Land on the Smiling Coast, settle into the river, the beaches and the warm welcome — then carry on to our sister country. Dakar, Gorée Island, the Saloum Delta and the Lompoul dunes are closer than you think.</p>
      <p className="sgb-home-line">One holiday. Two countries. A world of discoveries.</p>
      <ul className="sgb-modes">{travelModes.map(mode => { const Icon = icons[mode.id]; return <li key={mode.id}><Icon aria-hidden /><span><strong>{mode.time}</strong>{mode.title} to Dakar</span></li>; })}</ul>
      <Link to="/beyond/senegambia" className="sgb-button">Explore Two Countries in One Trip <ArrowRight aria-hidden /></Link>
    </div>
    <div className="sgb-home-photos">
      <div><span>Begin · The Gambia</span><SenegambiaPhoto photo={gambiaPhoto} /></div>
      <div><span>Continue · Senegal</span><SenegambiaPhoto photo={senegalPhoto} /></div>
    </div>
  </section>;
}
