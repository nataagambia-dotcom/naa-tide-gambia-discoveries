import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { leftTabs } from "@/lib/navigation";
import { signatureCollection, signaturePhoto } from "@/lib/signature-heritage";
import "./ExploreOpening.css";

const covers = leftTabs.find(tab => tab.slug === "explore")?.groups ?? [];

export function ExploreOpening({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [interacting, setInteracting] = useState(false);
  const touchStart = useRef<number | null>(null);
  const cover = covers[active];
  const move = (direction: number) => setActive(current => (current + direction + covers.length) % covers.length);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { if (preference.matches) setPlaying(false); };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!playing || interacting || covers.length < 2) return;
    const timer = window.setInterval(() => setActive(current => (current + 1) % covers.length), 7000);
    return () => window.clearInterval(timer);
  }, [playing, interacting, active]);

  if (!cover) return null;
  const credit = cover.section === "wonders"
    ? signaturePhoto(signatureCollection("stone-circles").heroPhoto).credit
    : "Photo: AI-generated illustration";

  return <figure className="explore-cover relative" aria-label="Explore The Gambia cover photos" aria-roledescription="carousel"
    onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)}
    onFocusCapture={() => setInteracting(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}>
    <div className="home-opening relative overflow-hidden"
      onTouchStart={event => { touchStart.current = event.touches[0]?.clientX ?? null; }}
      onTouchEnd={event => {
        const end = event.changedTouches[0]?.clientX;
        if (touchStart.current !== null && end !== undefined && Math.abs(end - touchStart.current) > 60) move(end < touchStart.current ? 1 : -1);
        touchStart.current = null;
      }}>
      {covers.map((item, index) => <img key={item.section ?? item.title} src={item.image} alt={item.title}
        className="explore-cover-image" data-active={index === active} aria-hidden={index !== active}
        width={1920} height={1280} fetchPriority={index === 0 ? "high" : "auto"} />)}
      {children}
      <div className="explore-cover-controls" aria-label="Cover slideshow controls">
        <Button variant="ghost" size="icon" aria-label="Previous cover photo" onClick={() => move(-1)}><ChevronLeft className="size-4" /></Button>
        {covers.map((item, index) => <Button key={item.title} variant="ghost" size="icon" className="explore-cover-dot"
          aria-label={`Show ${item.title} cover`} aria-pressed={index === active} onClick={() => setActive(index)}><span /></Button>)}
        <Button variant="ghost" size="icon" aria-label="Next cover photo" onClick={() => move(1)}><ChevronRight className="size-4" /></Button>
        <Button variant="ghost" size="icon" aria-label={playing ? "Pause cover slideshow" : "Play cover slideshow"} onClick={() => setPlaying(current => !current)}>
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
        </Button>
      </div>
    </div>
    <figcaption className="explore-cover-caption">
      {cover.to && <Link to={cover.to}>{cover.title} ↗</Link>}
      <span>{credit} · Small photos: Arch 22 by Atamari, Domoda and Kankurang via Wikimedia Commons (CC BY-SA)</span>
    </figcaption>
  </figure>;
}