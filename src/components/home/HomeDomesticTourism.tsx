import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { DomesticPhoto } from "@/components/domestic/DomesticPhoto";
import { domesticCover } from "@/lib/domestic-tourism";

export function HomeDomesticTourism() {
  return <section className="dct-home" aria-labelledby="dct-home-title"><div className="dct-home-photo"><DomesticPhoto photo={domesticCover} /></div><div className="dct-home-copy"><p className="dct-eyebrow">Discover Our Gambia · For every Gambian</p><h2 id="dct-home-title">You Don’t Need a Passport<br />to Discover <em>Something Extraordinary.</em></h2><p>Our country holds more than our daily routes. Gather your family or friends and explore like never before — from village life and ancient stone circles to the river, our coast and the far east.</p><p>NaTAA Gambia brings our sites, attractions and stories together, so you can find a new place and connect to the heritage that is already yours.</p><div className="dct-actions"><Link to="/discover-our-gambia" className="dct-button">Discover More Ways to Explore <ArrowRight aria-hidden /></Link><span><MapPin aria-hidden />From Kartong to Koina</span></div></div></section>;
}
