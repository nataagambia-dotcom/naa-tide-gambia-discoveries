import { describe, expect, it } from 'vitest';
import { natureEntries, natureSite, filterNatureEntries } from '@/lib/nature-collections';
import { discoverySuggestions } from '@/lib/discovery-search';

describe('Nature research collections preserve permanent identities', () => {
  it('keeps all supplied research rows without turning them into registrations', () => {
    expect(natureEntries('forests')).toHaveLength(79);
    expect(natureEntries('communities')).toHaveLength(18);
    expect(natureEntries('forests').find(e => e.name === 'Nyambai Forest Park')?.siteKey).toBeNull();
  });
  it('corrects outdated forest IDs by the actual place identity', () => {
    const expected: Record<number, string> = { 1: 'G047', 2: 'G050', 3: 'G048', 6: 'G049', 9: 'G019', 49: 'G096', 61: 'G110', 68: 'G064', 72: 'G012' };
    for (const [n, id] of Object.entries(expected)) {
      const e = natureEntries('forests').find(r => r.number === Number(n));
      expect(e).toBeDefined();
      expect(natureSite(e!)?.key).toBe(`NATAA-ID-${id}`);
    }
  });
  it('preserves the three registered community landscapes', () => {
    expect(natureEntries('communities').filter(e => e.siteKey).map(e => e.siteKey)).toEqual(['NATAA-ID-G057', 'NATAA-ID-G091', 'NATAA-ID-G092']);
    expect(natureEntries('communities').find(e => e.number === 7)?.siteKey).toBeNull();
    expect(natureEntries('communities').find(e => e.number === 14)?.siteKey).toBeNull();
  });
  it('keeps related woodlands separate from the biosphere identity', () => {
    const n = natureEntries('forests').find(e => e.number === 75)!;
    expect(n.status).toBe('Related registered place');
    expect(natureSite(n)?.key).toBe('NATAA-ID-G072');
    expect(natureEntries('forests').find(e => e.number === 72)?.region).toBe('West Coast Region');
  });
  it('filters by current IDs, regions and registration status without accepting a wrong archived ID', () => {
    expect(filterNatureEntries('forests', { q: 'G047' }).map(e => e.number)).toEqual([1]);
    expect(filterNatureEntries('communities', { q: 'G057' }).map(e => e.number)).toEqual([1]);
    expect(filterNatureEntries('communities', { region: 'Lower River Region', status: 'registered' })).toHaveLength(2);
    expect(filterNatureEntries('forests', { q: 'does not exist' })).toHaveLength(0);
    expect(filterNatureEntries('forests', { status: 'pending' }).every(e => e.status !== 'Registered place' && e.status !== 'Related registered place')).toBe(true);
  });
  it('makes both collections discoverable through homepage search', () => {
    expect(discoverySuggestions('Guardians of Nature')[0]).toMatchObject({ kind: 'page', to: '/guardians-of-nature' });
    expect(discoverySuggestions('Where Nature Breathes')[0]).toMatchObject({ kind: 'page', to: '/where-nature-breathes' });
  });
});
