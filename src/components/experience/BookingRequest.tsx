import { useId, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { bookingErrors, bookingSummary, emptyBooking, expModes, modes, type BookingDraft, type ModeId } from "@/lib/cultural-immersive";
import { traditional, type TraditionalExp } from "@/lib/experience";

/** Booking request with any number of additional experiences. Sending stays off until the owner chooses where requests go. */
/** `mode` hands the participation choice to the page (the form then shows it read-only); `notesLabel` renames the requests box. */
export function BookingRequest({ experience, initialMode, interest, mode, notesLabel = "Special requirements or additional requests" }: { experience?: TraditionalExp; initialMode?: ModeId; interest?: string; mode?: ModeId | ""; notesLabel?: string }) {
  const uid = useId();
  const [own, setDraft] = useState<BookingDraft>(() => emptyBooking(experience?.id ?? "", initialMode ?? ""));
  const draft = mode === undefined ? own : { ...own, mode };
  const [status, setStatus] = useState("");
  const set = (patch: Partial<BookingDraft>) => { setDraft(current => ({ ...current, ...patch })); setStatus(""); };
  const primary = traditional.find(exp => exp.id === draft.experienceId);
  const unconfirmed = primary && draft.mode && !expModes(primary).includes(draft.mode);
  const options = traditional.map(exp => <option key={exp.id} value={exp.id}>{exp.title} · {exp.id}</option>);

  async function copy() {
    const errors = bookingErrors(draft);
    if (errors.length) { setStatus(errors.join(" ")); return; }
    try { await navigator.clipboard.writeText(bookingSummary(draft, interest)); setStatus("Request copied. Nothing has been sent — online booking requests are not open yet."); }
    catch { setStatus("Copying is not available in this browser. Nothing has been sent."); }
  }

  return <form className="cie-booking-form" onSubmit={event => event.preventDefault()} noValidate aria-label="Booking request">
    {mode === undefined && <fieldset className="cie-choices"><legend>How would you like to experience this?</legend>
      {modes.map(mode => <button key={mode.id} type="button" aria-pressed={draft.mode === mode.id} onClick={() => set({ mode: mode.id })}><b>{mode.label}</b><small>{mode.meaning}</small></button>)}
    </fieldset>}
    <p className="cie-choice-note" aria-live="polite">{draft.mode ? `${modes.find(mode => mode.id === draft.mode)?.chosen} Arrangements are confirmed with your host.` : ""}{unconfirmed ? " Hands-on participation is not confirmed for this experience; your host will advise what is possible." : ""}</p>
    <div className="cie-fields">
      {experience
        ? <label>Experience<input readOnly value={experience.title} /></label>
        : <label><span>Experience Name</span><select aria-label="Experience Name" value={draft.experienceId} onChange={event => set({ experienceId: event.target.value })}><option value="">Select an experience</option>{options}</select></label>}
      <label>NaTAA Experience ID<input readOnly value={draft.experienceId} placeholder="Automatically populated" /></label>
      {mode !== undefined && <label>Participation preference<input readOnly value={modes.find(item => item.id === mode)?.label ?? "Not selected"} /></label>}
      <label>Preferred experience date<input type="date" value={draft.date} onChange={event => set({ date: event.target.value })} /></label>
      <label>Preferred language<input value={draft.language} placeholder="e.g. English, Mandinka" onChange={event => set({ language: event.target.value })} /></label>
      <label>Number of adults<input type="number" min={1} value={draft.adults} onChange={event => set({ adults: Number(event.target.value) })} /></label>
      <label>Number of children<input type="number" min={0} value={draft.children} onChange={event => set({ children: Number(event.target.value) })} /></label>
      <label>Full name<input autoComplete="name" value={draft.name} onChange={event => set({ name: event.target.value })} /></label>
      <label>Email address<input type="email" autoComplete="email" value={draft.email} onChange={event => set({ email: event.target.value })} /></label>
      <label>Phone / WhatsApp number<input type="tel" autoComplete="tel" value={draft.phone} onChange={event => set({ phone: event.target.value })} /></label>
    </div>
    <label>{notesLabel}<textarea rows={4} value={draft.notes} onChange={event => set({ notes: event.target.value })} /></label>
    <section className="cie-extras" aria-label="Additional experiences">
      {draft.extras.map((extra, index) => <div className="cie-extra" key={index}>
        <label><span>Experience Name</span><select aria-label="Experience Name" value={extra.experienceId} onChange={event => set({ extras: draft.extras.map((item, n) => n === index ? { ...item, experienceId: event.target.value } : item) })}><option value="">Select an experience</option>{options}</select></label>
        <label>NaTAA Experience ID<input readOnly value={extra.experienceId} /></label>
        <label><span>Participation preference</span><select aria-label="Participation preference" value={extra.mode} onChange={event => set({ extras: draft.extras.map((item, n) => n === index ? { ...item, mode: event.target.value as ModeId } : item) })}>{modes.map(mode => <option key={mode.id} value={mode.id}>{mode.label}</option>)}</select></label>
        <button type="button" className="cie-remove" onClick={() => set({ extras: draft.extras.filter((_, n) => n !== index) })}><Trash2 aria-hidden="true" />Remove experience</button>
      </div>)}
      <button type="button" className="cie-add" onClick={() => set({ extras: [...draft.extras, { experienceId: "", mode: "experience" }] })}><Plus aria-hidden="true" />Add Another Experience</button>
    </section>
    <p className="cie-muted" id={`${uid}-notice`}>Online booking requests are not open yet, so nothing is sent from this page. You can prepare your request and copy it. A request is never a confirmed booking.</p>
    <div className="cie-actions">
      <button type="button" className="cie-gold" onClick={() => void copy()}>Copy my request</button>
      <button type="submit" className="cie-gold" disabled aria-describedby={`${uid}-notice`}>Submit Booking Request</button>
    </div>
    <p className="cie-form-status" role="status">{status}</p>
  </form>;
}