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
export function collaborationBrief(name: string, portfolio: string, discipline: string, idea: string) {
  return `NaTAA Gambia — Creator Collaboration\n\nName: ${name.trim()}\nPortfolio / social link: ${portfolio.trim()}\nCreative focus: ${discipline}\n\nMy Gambian story idea:\n${idea.trim()}\n\nPlease discuss timing, local permissions, scope, costs and any support before a collaboration is agreed.`;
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
