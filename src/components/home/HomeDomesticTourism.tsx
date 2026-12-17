import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Pause, Play } from "lucide-react";
import { ImageCredits } from "@/components/ImageCredits";
import { domesticSlides } from "@/lib/home-discovery";

export function HomeDomesticTourism() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => { if (!playing) return; const timer = window.setInterval(() => setIndex(i => (i + 1) % domesticSlides.length), 6500); return () => window.clearInterval(timer); }, [playing]);
  const choose = (i: number) => { setPlaying(false); setIndex((i + domesticSlides.length) % domesticSlides.length); };
  const slide = domesticSlides[index]!;
  return <section className="dct-home" aria-labelledby="dct-home-title"><div className="dct-home-gallery" role="region" aria-label="Beautiful Gambia photographs"><figure><img src={slide.photo.url} alt={slide.photo.alt} width={1200} height={900} loading="lazy" /><figcaption>{slide.label}</figcaption></figure><div className="dct-gallery-controls"><button disabled={!ready} type="button" aria-label="Previous Gambia photograph" onClick={() => choose(index - 1)}><ChevronLeft /></button><span>{index + 1} / {domesticSlides.length}</span><button disabled={!ready} type="button" aria-label={playing ? "Pause Gambia photographs" : "Play Gambia photographs"} onClick={() => setPlaying(p => !p)}>{playing ? <Pause /> : <Play />}</button><button disabled={!ready} type="button" aria-label="Next Gambia photograph" onClick={() => choose(index + 1)}><ChevronRight /></button></div><div className="dct-gallery-thumbs" style={{ gridTemplateColumns: `repeat(${domesticSlides.length}, minmax(0, 1fr))` }}>{domesticSlides.map((s, i) => <button disabled={!ready} type="button" key={s.label} aria-label={`Show ${s.label}`} aria-pressed={i === index} onClick={() => choose(i)}><img src={s.photo.url} alt="" width={120} height={80} loading="lazy" /></button>)}</div><ImageCredits entries={domesticSlides.map(s => ({label:s.label,...s.photo}))} /></div><div className="dct-home-copy"><p className="dct-eyebrow">Discover Your Gambia</p><h2 id="dct-home-title">You Don’t Need a Passport to Discover <em>Your Own Gambia.</em></h2><p className="dct-home-belong">The Smiling Coast belongs to you.</p><p>NaTAA Gambia invites you to explore the country you call home, where countless wonders are still waiting to be discovered.</p><p>Gather your family, call your friends and trade the familiar for river sunsets, quiet beaches and the stories of our communities. Your next extraordinary journey could be right here.</p><div className="dct-actions"><Link to="/discover-our-gambia" className="dct-button">Discover More Ways to Explore <ArrowRight aria-hidden /></Link><span><MapPin aria-hidden />From Kartong to Koina</span></div></div></section>;
}
