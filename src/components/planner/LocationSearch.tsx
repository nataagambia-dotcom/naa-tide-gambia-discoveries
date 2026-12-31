import { useId } from "react";
import { resolvePlannerLocation, searchPlannerLocations } from "@/lib/planner-location";

export function LocationSearch({ value, onChange, optional = false }: { value: string; onChange: (s: string) => void; optional?: boolean }) {
  const id = useId();
  const matches = resolvePlannerLocation(value);
  const suggestions = searchPlannerLocations(value);
  return <div className="np-locality-search">
    <label className="np-field">Current city, town or village{optional ? " · Optional" : ""}
      <input type="text" list={id} placeholder="e.g. Tallinding, Brikama or your village" value={value} onChange={e => onChange(e.target.value)} />
      <datalist id={id}>{suggestions.map(l => <option key={l.id} value={l.label} />)}</datalist>
    </label>
    {value.trim() && matches.length !== 1 && <>
      <p role="status">{matches.length > 1 ? "More than one place matches. Choose the correct locality or district." : suggestions.length ? "Choose your matching locality below." : "No matching locality found. Try another spelling, a nearby town, or use GPS; we won’t invent your location."}</p>
      <div className="np-locality-options">{(matches.length > 1 ? matches.slice(0,12) : suggestions).map(l => <button type="button" key={l.id} className="np-btn" onClick={() => onChange(l.label)}>{l.label}</button>)}</div>
    </>}
    <p className="np-location-source">Location names: <a href="https://www.geonames.org/" target="_blank" rel="noopener noreferrer">GeoNames</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>. Settlement and district points are approximate; use GPS for your exact starting position. Some names may be missing.</p>
  </div>;
}