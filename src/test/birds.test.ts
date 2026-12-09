import { describe, expect, it } from 'vitest';
import { birds, filterBirds, birdSearch } from '@/lib/birds';
import { discoverySuggestions } from '@/lib/discovery-search';
describe('Supplied bird reference directory', () => {
  it('preserves all 699 regional reference entries and their source numbering', () => {
    expect(birds).toHaveLength(699);
    expect(new Set(birds.map(b => b.number)).size).toBe(699);
    expect(birds.filter(b => b.status === 'Regional reference')).toHaveLength(694);
  });
  it('keeps occurrence filters scoped to supplied individual labels', () => {
    expect(filterBirds({ status: 'Native residents' }).map(b => b.name)).toEqual(['Egyptian Plover', 'Senegal Coucal']);
    expect(filterBirds({ status: 'Migratory birds' }).map(b => b.name)).toEqual(['Common Sandpiper', 'European Bee-eater']);
    expect(filterBirds({ status: 'Rare visitors' }).map(b => b.name)).toEqual(['American Wigeon']);
    expect(filterBirds({ status: 'Non-native birds' })).toHaveLength(0);
  });
  it('searches common/scientific names and exact reference numbers', () => {
    expect(filterBirds({ q: '195' }).map(b => b.name)).toEqual(['Egyptian Plover']);
    expect(filterBirds({ q: 'Pluvianus aegyptius' }).map(b => b.number)).toEqual([195]);
    expect(filterBirds({ q: 'bee-eater' }).every(b => b.name.toLowerCase().includes('bee-eater') || b.group.toLowerCase().includes('bee-eater'))).toBe(true);
    expect(filterBirds({ q: 'not a real bird' })).toHaveLength(0);
  });
  it('combines group and occurrence filters without broad fallbacks', () => {
    expect(filterBirds({ status: 'Migratory birds', group: 'Smaller sandpipers and Turnstone' }).map(b => b.number)).toEqual([230]);
    expect(filterBirds({ status: 'Native residents', q: 'wigeon' })).toHaveLength(0);
  });
  it('handles invalid page values and makes Bird Directory discoverable', () => {
    expect(birdSearch({ page: Infinity })).toEqual({});
    expect(discoverySuggestions('bird directory')[0]).toMatchObject({ kind: 'page', to: '/birds' });
  });
});
