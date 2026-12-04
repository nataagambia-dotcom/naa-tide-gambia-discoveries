export type ImageCredit = { label: string; source: string; credit: string; licenseUrl?: string };

export function ImageCredits({ entries }: { entries: ImageCredit[] }) {
  const unique = [...new Map(entries.map(entry => [entry.source, entry])).values()];
  return <details className="image-acknowledgements"><summary>Image credits</summary><ul>{unique.map(entry => <li key={entry.source}><a href={entry.source} target="_blank" rel="noreferrer">{entry.label}</a><span>{entry.credit.replace(/^Photo:\s*/i, "").replace(/\s*\/\s*Wikimedia Commons/g, "")}</span>{entry.licenseUrl && <a href={entry.licenseUrl} target="_blank" rel="noreferrer">Licence</a>}</li>)}</ul></details>;
}