import { describe, expect, it } from 'vitest';
import { applicationErrors, challengeSearch, collaborationBrief, type CreatorApplication } from '@/lib/challenge-programmes';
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
  const app: CreatorApplication = { name: ' Awa ', country: 'Senegal', email: 'awa@example.com', whatsapp: '+221 77 123 4567', links: [{ platform: 'Instagram', url: ' https://instagram.com/awa ' }, { platform: 'TikTok', url: 'https://tiktok.com/@awa' }, { platform: 'YouTube', url: '' }], mode: 'self', partnerName: '', partnerLink: '', discipline: 'Documentary Makers', idea: ' Mangrove communities ' };
  it('lists every filled social link, contact and story in the brief', () => {
    const brief = collaborationBrief(app);
    expect(brief).toContain('Name: Awa\n');
    expect(brief).toContain('Country: Senegal');
    expect(brief).toContain('- Instagram: https://instagram.com/awa\n- TikTok: https://tiktok.com/@awa\n\n');
    expect(brief).toContain('My Gambian story idea:\nMangrove communities\n');
  });
  it('requires name, country, email, a link and story; nominee when nominating', () => {
    expect(applicationErrors(app)).toEqual([]);
    expect(applicationErrors({ ...app, email: 'nope', links: [{ platform: 'Instagram', url: '' }] })).toHaveLength(2);
    expect(applicationErrors({ ...app, mode: 'nominate' })).toEqual(['Add the name of the creator you are nominating.']);
    expect(collaborationBrief({ ...app, mode: 'alongside', partnerName: 'Musa' })).toContain('Creator I am joining: Musa');
  });
});
