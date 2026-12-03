import type { CSSProperties } from "react";
import { allThemes, themeLook } from "@/lib/themes";
import type { TourismSite } from "@/lib/tourism";
import { ClassificationBadge } from "@/components/tourism/ClassificationBadge";

// Visual category aliases only: they do not change the source classifications or filters.
const categoryTones: [RegExp, number][] = [
  [/bird/i, 4], [/food|gastronom|dining|culinary|dish|cook|breakfast|snack|drink|taste/i, 8],
  [/cemeter/i, 27], [/heal/i, 25], [/spiritual|religio/i, 19],
  [/wellness|relax|spa/i, 16], [/regenerat|sustainab|green season/i, 20],
  [/eco/i, 6], [/fish|angl/i, 14], [/water sport|marine/i, 15],
  [/river|wetland|cruise|boat/i, 5], [/beach|coast|island/i, 2],
  [/nature|wildlife|forest/i, 3], [/art|craft|music|dress|wear/i, 9],
  [/festival|event|celebrat|happening/i, 13], [/sport|wrestl/i, 23],
  [/bike|cycl/i, 22], [/farm|agri/i, 18], [/rural/i, 11],
  [/community|village/i, 10], [/volunt/i, 24], [/educat/i, 17],
  [/roots|genealog/i, 7], [/heritage|histor|culture|museum|monument|unesco/i, 1],
  [/adventure|escap|tour|walk/i, 12],
];

export function CategoryLabel({ label, site }: { label?: string; site?: TourismSite }) {
  const matched = allThemes.find(theme => theme.categories.some(category => category.siteKeys.includes(site?.key ?? "")));
  const title = label || matched?.name || site?.themes[0] || "Explore The Gambia";
  const exact = allThemes.find(theme => theme.name.toLowerCase() === title.toLowerCase());
  const tone = exact?.num ?? categoryTones.find(([pattern]) => pattern.test(title))?.[1]
    ?? (Array.from(title).reduce((sum, character) => sum + character.charCodeAt(0), 0) % 27 + 1);
  const style = { "--category-colour": exact ? themeLook(exact).color : `var(--travel-theme-${tone})` } as CSSProperties;
  return <span className="category-label" style={style}>{title}</span>;
}

export function CardLabels({ label, site }: { label?: string; site?: TourismSite }) {
  return <div className="card-labels"><CategoryLabel {...(label ? { label } : {})} {...(site ? { site } : {})} />
    {site && <ClassificationBadge classification={site.classification} />}
  </div>;
}