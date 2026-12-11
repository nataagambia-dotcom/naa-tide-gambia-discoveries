export type ImageCredit = { label: string; source?: string; credit: string; licenseUrl?: string };

export function ImageCredits({ entries }: { entries: ImageCredit[] }) {
  const real = entries.filter(entry => !/\bAI[- ](generated|assisted|enhanced)|AI-generated/i.test(entry.credit));
  if (!real.length) return null;
  const unique = [...new Map(real.map(entry => [entry.source ?? entry.label, entry])).values()];
  return <details className="image-acknowledgements"><summary>Image credits</summary><ul>{unique.map(entry => <li key={entry.source ?? entry.label}>{entry.source ? <a href={entry.source} target="_blank" rel="noreferrer">{entry.label}</a> : <strong>{entry.label}</strong>}<span>{entry.credit.replace(/^Photo:\s*/i, "").replace(/\s*\/\s*Wikimedia Commons/g, "")}</span>{entry.licenseUrl && <a href={entry.licenseUrl} target="_blank" rel="noreferrer">Licence</a>}</li>)}</ul></details>;
}