import { describe, expect, it } from 'vitest';
import { challengeSearch, collaborationBrief } from '@/lib/challenge-programmes';
import { levelFor } from '@/lib/challenge';
describe('three-pillar Challenge', () => {
  it('keeps legacy passport section links intact', () => {
    expect(challengeSearch({ tab: 'rewards' })).toEqual({ tab: 'rewards' });
    expect(challengeSearch({ tab: 'sites' })).toEqual({ tab: 'sites' });
    expect(challengeSearch({})).toEqual({});
  });
  it('keeps the passport section when another programme is selected', () => {
    expect(challengeSearch({ programme: 'creators', tab: 'experiences' })).toEqual({ programme: 'creators', tab: 'experiences' });
    expect(challengeSearch({ programme: 'ambassador', tab: 'sites' })).toEqual({ programme: 'ambassador', tab: 'sites' });
  });
  it('rejects unknown programme and passport sections', () => {
    expect(challengeSearch({ programme: 'unapproved', tab: 'unknown' })).toEqual({});
  });
  it('does not change the existing 10 XP per discovery or levels', () => {
    expect(levelFor(3)).toMatchObject({ xp: 30, level: 2, title: 'Curious Traveller' });
    expect(levelFor(10)).toMatchObject({ xp: 100, level: 3, title: 'Gambia Adventurer' });
  });
  it('uses the selected discipline and entered story in the local brief', () => {
    const brief = collaborationBrief(' Awa ', ' https://example.com/awa ', 'Documentary Makers', ' Mangrove communities ');
    expect(brief).toContain('Name: Awa\n');
    expect(brief).toContain('Creative focus: Documentary Makers');
    expect(brief).toContain('My Gambian story idea:\nMangrove communities\n');
  });
});
