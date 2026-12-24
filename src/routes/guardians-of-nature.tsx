import { createFileRoute } from '@tanstack/react-router';
import { NatureCollectionPage } from '@/components/nature/NatureCollectionPage';
import { natureSearch, natureCollections } from '@/lib/nature-collections';

export const Route = createFileRoute('/guardians-of-nature')({ staticData: { sitemap: true },
  validateSearch: natureSearch,
  head: () => {
    const c = natureCollections.communities;
    const title = `${c.title} | NaTAA Gambia`;
    return { meta: [{ title }, { name: 'description', content: c.lead }, { property: 'og:title', content: title }, { property: 'og:description', content: c.lead }, { property: 'og:type', content: 'article' }, { name: 'twitter:card', content: 'summary_large_image' }, ...(c.image?.url.startsWith('https://') ? [{ property: 'og:image', content: c.image.url }, { name: 'twitter:image', content: c.image.url }] : [])] };
  },
  component: NaturePage,
});
function NaturePage() {
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  return <NatureCollectionPage kind="communities" filters={filters} onChange={search => { void navigate({ search, replace: true, resetScroll: false }); }} />;
}
