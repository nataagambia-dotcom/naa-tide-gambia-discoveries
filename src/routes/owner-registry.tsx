import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowLeft, LockKeyhole, ShieldCheck, LogOut, Archive, BookmarkCheck } from "lucide-react";
import { getOwnerRegister, unlockOwnerRegister, lockOwnerRegister } from "@/lib/registry-owner.functions";

export const Route = createFileRoute("/owner-registry")({ staticData: { sitemap: false },
  head: () => ({ meta: [
    { title: "Private Registry — NaTAA Gambia" },
    { name: "description", content: "Password-protected NaTAA owner registry." },
    { name: "robots", content: "noindex, nofollow, noarchive" },
    { property: "og:title", content: "Private Registry — NaTAA Gambia" },
    { property: "og:description", content: "Private owner access." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }), component: OwnerRegistry,
});
const registerKey = ["private-owner-register"];
function OwnerRegistry() {
  const [password, setPassword] = useState("");
  const client = useQueryClient();
  const read = useServerFn(getOwnerRegister);
  const unlock = useServerFn(unlockOwnerRegister);
  const lock = useServerFn(lockOwnerRegister);
  const register = useQuery({ queryKey: registerKey, queryFn: () => read(), gcTime: 0, retry: false, refetchOnWindowFocus: true, refetchInterval: 60_000 });
  const login = useMutation({ mutationFn: unlock, onSuccess: async result => {
    setPassword("");
    if (result.success) await client.invalidateQueries({ queryKey: registerKey });
  } });
  const logout = useMutation({ mutationFn: lock, onSuccess: async () => {
    client.setQueryData(registerKey, { unlocked: false, slots: [] });
    login.reset();
    await client.invalidateQueries({ queryKey: registerKey });
  } });
  const unlocked = register.data?.unlocked === true;
  const slots = register.data?.unlocked ? register.data.slots : [];
  return <main className="owner-register">
    <Link to="/" className="editorial-back"><ArrowLeft aria-hidden="true" />Back to NaTAA Gambia</Link>
    <header className="owner-register-head"><span className="section-number"><ShieldCheck aria-hidden="true" /> PRIVATE OWNER ACCESS</span><h1>Registry Reserve</h1><p>Preserve the past. Make room for what comes next.</p></header>
    {register.isPending ? <p role="status">Checking private access…</p> : register.isError ? <p role="alert">Private access could not be checked. Please reload and try again.</p> : !unlocked ?
      <section className="owner-unlock"><LockKeyhole size={32} aria-hidden="true" /><h2>Unlock your private register</h2><p>This page is for the owner only. Your public website stays open to everyone.</p><form onSubmit={event => { event.preventDefault(); login.mutate({ data: { password } }); }}>
        <label htmlFor="owner-password">Owner password</label><input id="owner-password" type="password" autoComplete="current-password" required maxLength={1024} value={password} onChange={event => setPassword(event.target.value)} />
        <button type="submit" disabled={login.isPending || !password}>{login.isPending ? "Unlocking…" : "Unlock register"}</button>
        {(login.isError || login.data?.error) && <p role="alert">{login.data?.error ?? "Could not unlock. Please try again."}</p>}
      </form></section> : <>
      <div className="owner-register-summary"><p><strong>{slots.filter(slot => slot.reusable).length} reusable slots</strong> reserved for future owner-approved entries · {slots.filter(slot => !slot.reusable).length} permanently retired</p><button disabled={logout.isPending} onClick={() => logout.mutate({})}><LogOut size={18} aria-hidden="true" />Lock register</button></div>
      {logout.isError && <p role="alert">Could not lock the register. Please try again.</p>}
      <section aria-labelledby="reusable-heading"><h2 id="reusable-heading"><BookmarkCheck aria-hidden="true" />Reserved for future entries</h2><p>These numbers and IDs remain empty. A new place must match the reserved classification and receive your approval.</p><div className="owner-slot-grid">{slots.filter(slot => slot.reusable).map(slot => <Slot key={slot.number} slot={slot} />)}</div></section>
      <section aria-labelledby="retired-heading"><h2 id="retired-heading"><Archive aria-hidden="true" />Permanently retired — do not reuse</h2><p>These previous entries are not active attractions. Their permanent numbers and IDs stay protected.</p><div className="owner-slot-grid">{slots.filter(slot => !slot.reusable).map(slot => <Slot key={slot.number} slot={slot} />)}</div></section>
      <p className="owner-session-note">Access expires after two hours. Lock the register when you finish. No changes are made to the public registry here.</p>
    </>}
  </main>;
}
function Slot({ slot }: { slot: Awaited<ReturnType<typeof getOwnerRegister>>["slots"][number] }) {
  return <article className="owner-slot" data-reusable={slot.reusable}><div className="owner-slot-top"><strong>#{slot.number}</strong><span>{slot.reusable ? "Empty · Reserved" : "Retired · Protected"}</span></div><h3>{slot.registryId}</h3><dl><dt>Required classification</dt><dd>{slot.classification}</dd><dt>Previous entry</dt><dd>{slot.previousName}</dd><dt>Current profile</dt><dd>{slot.replacementName}</dd></dl><p>{slot.reason}</p></article>;
}
