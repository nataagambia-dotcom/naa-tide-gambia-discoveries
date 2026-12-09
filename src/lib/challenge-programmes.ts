export const challengeProgrammes = [
  { id: 'passport', title: 'NaTAA Gambia Challenge', note: 'Your discoveries. Your personal passport.' },
  { id: 'creators', title: 'Global Influencer & Creator Network', note: 'Bring your perspective. Tell a richer story.' },
  { id: 'ambassador', title: 'NaTAA Gambia Ambassador Programme', note: 'Champion the places, people and identity of The Gambia.' },
] as const;
export type ChallengeProgramme = typeof challengeProgrammes[number]['id'];
export type ChallengeTab = 'moments' | 'sites' | 'experiences' | 'rewards';
export function challengeSearch(raw: Record<string, unknown>): { programme?: ChallengeProgramme; tab?: ChallengeTab } {
  const programme = raw['programme']; const tab = raw['tab'];
  return {
    ...(programme === 'creators' || programme === 'ambassador' ? { programme } : {}),
    ...(tab === 'moments' || tab === 'sites' || tab === 'experiences' || tab === 'rewards' ? { tab } : {}),
  };
}
export const creatorDisciplines = ['Travel Photographers', 'Videographers & Filmmakers', 'Travel Bloggers', 'Instagram & TikTok Creators', 'Cultural Storytellers', 'Nature & Wildlife Creators', 'Food & Lifestyle Creators', 'Documentary Makers', 'Writers & Journalists', 'Diaspora Creators'];
export const creatorSupport = [
  ['Local Guidance', 'Knowledge, recommendations and introductions that help you move beyond the surface.'],
  ['Unique Locations', 'Explore opportunities to visit communities and places beyond standard itineraries, with permission and local guidance.'],
  ['Story Support', 'Cultural context and verified background information for accurate, respectful content.'],
  ['Visibility', 'Selected work may be featured across NaTAA Gambia platforms, subject to agreement.'],
  ['Community Impact', 'Bring thoughtful attention to lesser-known areas and the people who care for them.'],
  ['Creative Freedom', 'Your voice matters. Honest storytelling, not scripted promotion.'],
] as const;
export const socialPlatforms = ['Instagram', 'TikTok', 'Facebook', 'YouTube', 'X (Twitter)', 'LinkedIn', 'Snapchat', 'Website / Portfolio', 'Other'] as const;
export const participationModes = [
  { id: 'self', label: 'Apply as a creator', note: 'You will create the content yourself.' },
  { id: 'nominate', label: 'Nominate a creator', note: 'Recommend someone whose work deserves to tell The Gambia’s story.' },
  { id: 'alongside', label: 'Come alongside a creator', note: 'Join a creator as a partner, crew member or travel companion.' },
] as const;
export type ParticipationMode = (typeof participationModes)[number]['id'];
export type SocialLink = { platform: string; url: string };
export type CreatorApplication = { name: string; country: string; email: string; whatsapp: string; links: SocialLink[]; mode: ParticipationMode; partnerName: string; partnerLink: string; discipline: string; idea: string };
export function applicationErrors(a: CreatorApplication) {
  const e: string[] = [];
  if (!a.name.trim()) e.push('Add your creator name.');
  if (!a.country.trim()) e.push('Add your country.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email.trim())) e.push('Add a valid email address.');
  if (a.whatsapp.trim() && a.whatsapp.replace(/[^0-9]/g, '').length < 7) e.push('Check your WhatsApp number, including the country code.');
  if (!a.links.some(l => l.url.trim())) e.push('List at least one social media account or link.');
  if (a.mode !== 'self' && !a.partnerName.trim()) e.push(a.mode === 'nominate' ? 'Add the name of the creator you are nominating.' : 'Add the name of the creator you are joining.');
  if (!a.idea.trim()) e.push('Share your story idea.');
  return e;
}
export function collaborationBrief(a: CreatorApplication) {
  const mode = participationModes.find(m => m.id === a.mode)?.label ?? '';
  const links = a.links.filter(l => l.url.trim()).map(l => `- ${l.platform}: ${l.url.trim()}`).join('\n');
  const partner = a.mode === 'self' ? '' : `\n${a.mode === 'nominate' ? 'Nominated creator' : 'Creator I am joining'}: ${a.partnerName.trim()}${a.partnerLink.trim() ? ` (${a.partnerLink.trim()})` : ''}`;
  return `NaTAA Gambia — Creator Collaboration\n\nName: ${a.name.trim()}\nCountry: ${a.country.trim()}\nEmail: ${a.email.trim()}\nWhatsApp: ${a.whatsapp.trim() || '—'}\nTaking part as: ${mode}${partner}\nCreative focus: ${a.discipline}\n\nSocial media & links:\n${links || '—'}\n\nMy Gambian story idea:\n${a.idea.trim()}\n\nPlease discuss timing, local permissions, scope, costs and any support before a collaboration is agreed.`;
}
export const ambassadorChapters = [
  ['Meet Our Ambassador', 'The official introduction and approved portrait will appear after an appointment is confirmed. No ambassador has been announced on this page.'],
  ['The Journey Behind the Name', 'A space for the ambassador’s personal journey, connection to The Gambia and reasons for championing its tourism and heritage.'],
  ['Achievements & Recognition', 'Confirmed achievements and recognitions will be presented with their dates and context.'],
  ['A Voice for The Gambia', 'Discover the values behind the programme: cultural accuracy, community respect and care for the places that define the country.'],
  ['A Message from Our Ambassador', 'An approved personal message or video will be added here after the announcement.'],
  ['Ambassador Journeys', 'Future journeys will connect the ambassador’s stories to real NaTAA places and experiences, rather than unnamed destinations.'],
  ['Through the Lens', 'Approved photographs and films will appear with credits, context and the permissions needed for sharing.'],
  ['Connect with Our Ambassador', 'Only confirmed official accounts and approved contact details will be linked here.'],
  ['Ambassador Hall of Honour', 'A future archive of appointed ambassadors and their contributions. No honours or appointments are implied today.'],
] as const;
