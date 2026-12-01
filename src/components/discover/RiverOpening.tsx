import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import riverPoster from "@/assets/home/river-gambia-sunset.jpg.asset.json";

export function RiverOpening({ video }: { video?: { url: string; credit: string } }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ref.current?.pause(); setPlaying(false);
    }
  }, []);
  return <>
    {video ? <video ref={ref} src={video.url} poster={riverPoster.url} autoPlay muted={muted} loop playsInline
      className="absolute inset-0 size-full object-cover" aria-label="River Gambia"
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} /> :
      <img src={riverPoster.url} alt="Sunset over the River Gambia" width={1920} height={1440} fetchPriority="high" className="absolute inset-0 size-full object-cover" />}
    {video && <div className="home-opening-controls">
      <Button variant="ghost" size="icon" aria-label={playing ? "Pause river video" : "Play river video"}
        onClick={() => { if (ref.current?.paused) { void ref.current.play(); } else { ref.current?.pause(); } }}>
        {playing ? <Pause /> : <Play />}
      </Button>
      <Button variant="ghost" size="icon" aria-label={muted ? "Enable video sound" : "Mute video sound"} onClick={() => setMuted(m => !m)}>
        {muted ? <VolumeX /> : <Volume2 />}
      </Button>
    </div>}
  </>;
}