import data from "@/data/visit.json";
import { findSite } from "@/lib/tourism";

export type VisitCard = { title: string; text: string; tabs: string[] };
export type VisitSection = { id: string; title: string; tagline: string; intro: string; cards: VisitCard[] };
export const visit = data as { title: string; subtitle: string; intro: string; sections: VisitSection[] };

// Section photos reuse credited site photos already in the registry (no new photo sources).
const photoKeys: Record<string, string> = { s1: "NATAA-ID-G017", s2: "NATAA-ID-P001", s3: "NATAA-ID-G010", s4: "NATAA-ID-D014", s5: "NATAA-ID-G012", s6: "NATAA-ID-D002", s7: "NATAA-ID-P023" };
export function visitPhoto(id: string) { const key = photoKeys[id]; return key ? findSite(key)?.photos[0] : undefined; }
