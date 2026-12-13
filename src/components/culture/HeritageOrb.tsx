import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

export function HeritageOrb({ treasures, collectionCount }: { treasures: number; collectionCount: number }) {
  const [mode, setMode] = useState<"treasures" | "worlds">("treasures");
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setMode(current => current === "treasures" ? "worlds" : "treasures");
    }, 4500);
    return () => window.clearInterval(id);
  }, [playing]);

  const choose = (next: "treasures" | "worlds") => {
    setMode(next);
    setPlaying(false);
  };

  return (
    <div className="ch-orbital" data-mode={mode}>
      <span className="ch-orbit ch-orbit-one" aria-hidden="true" />
      <span className="ch-orbit ch-orbit-two" aria-hidden="true" />
      <span className="ch-orbit ch-orbit-three" aria-hidden="true" />
      <div className="ch-orb-core">
        <span className="ch-orb-kicker">THE GAMBIA / CULTURE</span>
        <span className="ch-orb-number" key={`number-${mode}`}>{mode === "treasures" ? treasures : collectionCount}</span>
        <strong key={`label-${mode}`}>{mode === "treasures" ? "Cultural Treasures" : "Ways into Gambian Culture & Heritage"}</strong>
      </div>
      <div className="ch-orb-controls">
        <button type="button" aria-label="Show cultural treasures" aria-pressed={mode === "treasures"} onClick={() => choose("treasures")} />
        <button type="button" aria-label="Show ways into Gambian culture and heritage" aria-pressed={mode === "worlds"} onClick={() => choose("worlds")} />
        <button type="button" className="ch-orb-play" aria-label={playing ? "Pause animation" : "Play animation"} onClick={() => setPlaying(current => !current)}>
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
