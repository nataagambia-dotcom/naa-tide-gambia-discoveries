import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { WaLegend, WaPhotoPanel, WaStopStrip, WestAfricaMap } from "@/components/west-africa/WestAfricaMap";
import { findWaCountry, waCountries, waNumber, waStops } from "@/lib/west-africa";

/** Front-page teaser: The Gambia as the starting point of a West Africa overland adventure. Leads to /beyond/west-africa. */
export function HomeWestAfrica() {
  const [selected, setSelected] = useState("cameroon");
  const country = findWaCountry(selected) ?? waCountries[0];
  if (!country) return null;
  const start = country.id === "gambia";
  return <section className="twa-home" aria-labelledby="twa-home-title">
    <header className="twa-home-head">
      <p className="twa-eyebrow">West Africa Overland · The Gambia to Cameroon</p>
      <h2 id="twa-home-title">Your West Africa Adventure <em>Starts in The Gambia</em></h2>
      <p className="twa-home-live" aria-live="polite" data-flag={country.id}>{start ? <>Banjul <b>·</b> <strong>The starting line</strong></> : <>Banjul <b>→</b> <strong>{country.name}</strong></>}<small>Stop {waNumber(country)} of {waCountries.length} · {country.step}</small></p>
    </header>
    <div className="twa-home-grid">
      <div className="twa-home-map"><WestAfricaMap selected={country.id} onSelect={setSelected} /><WaLegend /></div>
      <aside className="twa-home-card" data-flag={country.id}>
        <WaPhotoPanel country={country} />
        <div><h3>{country.name}</h3><p>{country.summary}</p></div>
      </aside>
    </div>
    <WaStopStrip stops={waStops()} selected={country.id} onSelect={setSelected} />
    <div className="twa-home-foot">
      <p>Find your feet on the Smiling Coast — English-speaking, compact and welcoming — then travel roughly 4,800–5,200 km across West Africa, country by country. Tap any stop to see where the road leads.</p>
      <Link to="/beyond/west-africa" className="twa-button">Plan the Full Route <ArrowRight aria-hidden /></Link>
    </div>
  </section>;
}
