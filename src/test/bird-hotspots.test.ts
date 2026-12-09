import { describe, expect, it } from 'vitest';
import { birdHotspots, filterHotspots, hotspotMapLink, hotspotSite } from '@/lib/bird-hotspots';
describe('Birding hotspots', () => {
  it('keeps all 51 supplied destinations without duplicate guide numbers', () => { expect(birdHotspots).toHaveLength(51); expect(new Set(birdHotspots.map(h => h.number)).size).toBe(51); });
  it('filters by bird interest, region and habitat together', () => {
    expect(filterHotspots({ q: 'kingfishers', region: 'West Coast Region', habitat: 'Forests & Woodlands' }).map(h => h.number)).toEqual([10, 15, 21]);
    expect(filterHotspots({ q: 'not a place' })).toHaveLength(0);
  });
  it('preserves current identities and regions without re-registering related locations', () => {
    expect(hotspotSite(birdHotspots.find(h => h.number === 18)!)?.key).toBe('NATAA-ID-G062');
    expect(birdHotspots.find(h => h.number === 11)?.region).toBe('Banjul & Kanifing Municipality');
    expect(birdHotspots.find(h => h.number === 33)?.region).toBe('Lower River Region');
    expect(birdHotspots.find(h => h.number === 37)?.region).toBe('West Coast Region');
    expect(birdHotspots.find(h => h.number === 12)?.siteKey).toBeNull();
  });
  it('gives each hotspot distinct location and directions actions using its own name', () => {
    for (const h of birdHotspots) {
      const location=new URL(hotspotMapLink(h)); const directions=new URL(hotspotMapLink(h,true));
      expect(location.pathname).toBe('/maps/search/'); expect(location.searchParams.get('query')).toBe(`${h.name}, The Gambia`);
      expect(directions.pathname).toBe('/maps/dir/'); expect(directions.searchParams.get('destination')).toBe(`${h.name}, The Gambia`);
      expect(directions.searchParams.has('origin')).toBe(false);
    }
  });
});
