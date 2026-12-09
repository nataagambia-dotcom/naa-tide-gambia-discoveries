import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { EcoLabel } from '@/components/EcoLabel';
import { natureCollections } from '@/lib/nature-collections';
export function NatureCollectionLinks() {
  return <section className="nature-gateways" aria-label="Nature collections">
    {(['forests', 'communities'] as const).map(kind => {
      const c = natureCollections[kind];
      return <figure key={kind}><Link to={kind === 'forests' ? '/where-nature-breathes' : '/guardians-of-nature'}>
        {c.image && <img src={c.image.url} alt={c.imageContext} width={800} height={600} loading="lazy" />}
        <div><EcoLabel>{kind === 'forests' ? 'Forests & woodlands' : 'Community conservation'}</EcoLabel><h2>{c.title}</h2><p>{c.subtitle}</p><span>Discover the collection <ArrowUpRight aria-hidden="true" /></span></div>
      </Link>{c.image && <figcaption><a href={c.image.source} target="_blank" rel="noopener noreferrer">{c.image.credit}</a><span>{c.imageContext}</span></figcaption>}</figure>;
    })}
  </section>;
}
