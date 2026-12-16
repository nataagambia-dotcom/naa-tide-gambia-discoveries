import type { CSSProperties, ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Crown, Home, Moon, Music, ShoppingBasket, Soup, Sparkles, Trophy, type LucideIcon } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeFooter } from "@/components/home/HomeFooter";
import { collectionMeta } from "@/lib/cultural-immersive";
import { expSlug, photoCredit, type ExpPhoto, type TraditionalExp } from "@/lib/experience";

export const collectionIcons: Record<string, LucideIcon> = { A: Crown, B: Soup, C: Music, D: ShoppingBasket, E: Home, F: Moon, G: Sparkles, H: BookOpen, I: Trophy };
export const accent = (code: string) => ({ "--accent": collectionMeta[code]?.colour ?? "#ffc32a" }) as CSSProperties;

export function ImmersiveShell({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return <div className="cie-page"><SiteHeader />
    <main className={className ? `cie-main ${className}` : "cie-main"} style={style}>{children}</main>
    <p className="cie-signoff">Experience. Participate. Belong.</p>
    <HomeFooter />
  </div>;
}

export function PhotoCredit({ photo }: { photo: ExpPhoto | null }) {
  return photo ? <a href={photo.page} target="_blank" rel="noopener noreferrer">{photoCredit(photo)}</a> : <>Photograph coming soon</>;
}

export function ExperienceTile({ exp }: { exp: TraditionalExp }) {
  return <figure className="cie-tile" style={accent(exp.collection)}>
    <Link to="/experience/$id" params={{ id: expSlug(exp.id) }} aria-label={`Discover ${exp.title}`}>
      {exp.photo && <img src={exp.photo.url} alt="" width={480} height={270} loading="lazy" decoding="async" />}
      <span className="cie-tile-body"><small>{exp.id}</small><strong>{exp.title}</strong><em>{exp.subtitle}</em><span className="cie-discover">Discover experience <ArrowRight aria-hidden="true" /></span></span>
    </Link>
    <figcaption><PhotoCredit photo={exp.photo} /></figcaption>
  </figure>;
}