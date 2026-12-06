// Client results.
// TODO: confirm client permission before launch (names, numbers and any recordings).

/** Date the numbers below were last checked. */
export const RESULTS_AS_OF = '2026-12-01';

export type Recording =
  | { kind: 'file'; src: string; title: string } // file in public/, e.g. 'audio/hubjoy-call-1.mp3'
  | { kind: 'link'; href: string; title: string }; // external player or shared drive link

export type Result = {
  id: string;
  client: string;
  industry: string;
  /** The headline number, e.g. 8. Omit for campaigns without a weekly rate yet. */
  meetingsPerWeek?: number;
  /** Shown when meetingsPerWeek is not set. */
  status?: string;
  /** One or two lines of context. */
  context: string[];
  /** One line for the home page teaser. No numbers: the home page shows no meeting counts. */
  summary: string;
  recordings: Recording[];
};

export const RESULTS: Result[] = [
  {
    id: 'hubjoy',
    summary: 'We call their MQL list.',
    client: 'Hubjoy',
    industry: 'Revenue operations agency',
    meetingsPerWeek: 8,
    context: ['We call their MQL list.', 'These are leads who have already shown interest and need a person to follow up.'],
    recordings: [{ kind: 'file', src: 'audio/hubjoy-call-1.mp3', title: 'Hubjoy: booked meeting' }],
  },
  {
    id: 'upsec',
    summary: 'Cold outbound to security and IT leaders.',
    client: 'Upsec',
    industry: 'Penetration-testing software',
    meetingsPerWeek: 4.8,
    context: ['Cold outbound to security and IT leaders.', 'Calling for a cybersecurity product: penetration-testing software.'],
    recordings: [{ kind: 'file', src: 'audio/upsec-call-1.mp3', title: 'Upsec: booked meeting' }],
  },
  {
    id: 'reach-the-people',
    summary: 'We dial from inside their own dialer.',
    client: 'Reach the People',
    industry: 'CRM extension for Blackbaud and Salesforce',
    meetingsPerWeek: 3.5,
    context: ['We dial on their in-house dialer.', 'Every call sits in their own system.'],
    recordings: [],
  },
  {
    id: 'frontrunner',
    summary: 'A new campaign, with its first meetings booked.',
    client: 'Frontrunner',
    industry: 'Digital out-of-home media',
    status: 'First meetings booked',
    context: ['A new campaign, started recently.', 'The first meetings are already on the calendar.'],
    recordings: [],
  },
];
