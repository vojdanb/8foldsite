// How it works: the five steps and the content of each mock panel.
// All names, companies and numbers in the mocks are fictional examples.

export const INTRO = {
  title: 'How it works',
  body: 'Five steps from picking your caller to meetings on your calendar. You make the decisions that matter; we do the dialing.',
};

export type StepId = 'rep' | 'icp' | 'script' | 'dial' | 'meetings';

export type Step = {
  id: StepId;
  chip: string;
  icon: 'person' | 'filter' | 'doc' | 'phone' | 'calendar';
  title: string;
  body: string;
};

export const STEPS: Step[] = [
  {
    id: 'rep',
    chip: 'Rep',
    icon: 'person',
    title: 'Pick your rep',
    body: 'Listen to each caller’s voice intro and a real call where they booked a meeting. Choose the one who sounds right for your buyers, or let us suggest someone for your market.',
  },
  {
    id: 'icp',
    chip: 'ICP',
    icon: 'filter',
    title: 'Build your ICP',
    body: 'We agree who to call with you: job titles, company size, region and industry. Then we build and clean the list, so your caller spends the day talking to the right people.',
  },
  {
    id: 'script',
    chip: 'Script',
    icon: 'doc',
    title: 'Build the script',
    body: 'Together we write an opener in your words and short answers to the objections your market will raise. Your caller rehearses it before the first dial and we keep improving it from the recordings.',
  },
  {
    id: 'dial',
    chip: 'Dialing',
    icon: 'phone',
    title: 'Start dialing',
    body: 'Your caller works through the list every day, 200 dials a day. Every call is recorded and logged with its outcome, and you can listen to any of them.',
  },
  {
    id: 'meetings',
    chip: 'Meetings',
    icon: 'calendar',
    title: 'Get meetings',
    body: 'Qualified prospects are booked straight into your calendar, each with notes from the call: who they are, what they use today and why they said yes.',
  },
];

/* ---------- Mock panel content ---------- */

export const MOCK_REPS = [
  { name: 'Sophia', langs: 'English, Greek', markets: 'US, UK', length: '0:48', selected: true },
  { name: 'Vessi', langs: 'English, German', markets: 'DACH, UK', length: '1:02', selected: false },
  { name: 'Peter', langs: 'English, Dutch', markets: 'Benelux, UK', length: '0:55', selected: false },
];

export const MOCK_ICP = {
  client: 'Fieldnote (example client)',
  filters: [
    { label: 'Job title', values: ['VP Sales', 'Head of Sales', 'CRO'], add: 'Add title' },
    { label: 'Company size', values: ['51–200', '201–500'], add: 'Add range' },
    { label: 'Region', values: ['United States', 'Canada'], add: 'Add region' },
    { label: 'Industry', values: ['B2B SaaS', 'Fintech'], add: 'Add industry' },
  ],
  count: '2,140 contacts match',
  preview: [
    { name: 'Dana Whitlock', title: 'VP Sales', company: 'Corvel Analytics', size: '140' },
    { name: 'Marcus Oyelaran', title: 'Head of Sales', company: 'Tessari Cloud', size: '310' },
    { name: 'Priya Ramaswamy', title: 'CRO', company: 'Brightmoor Pay', size: '220' },
  ],
};

export const MOCK_SCRIPT = {
  title: 'Fieldnote: call script v3',
  opener: [
    'Hi Dana, it’s Sophia from Fieldnote. I’ll be quick: I’m calling because we help sales teams at companies like Corvel get call notes into Salesforce without anyone typing them.',
    'Is that something your reps still do by hand today?',
  ],
  ifYes:
    'Most heads of sales we talk to lose about an hour a rep a day to it. Would it be worth 20 minutes next week to see how Tessari cut that out?',
  objections: [
    { says: 'We already use Gong.', answer: 'Makes sense. Fieldnote sits next to Gong and fills the CRM fields Gong leaves empty. Would a side-by-side be useful?' },
    { says: 'Send me an email.', answer: 'Happy to. So I send the right thing, is the problem data quality or rep time?' },
    { says: 'No budget this quarter.', answer: 'Understood. Most teams start with a pilot on five seats. Could we look at it now and plan for Q1?' },
  ],
};

export const MOCK_DIALER = {
  caller: 'Sophia',
  stats: [
    { label: 'Dials today', value: '146 of 200' },
    { label: 'Conversations', value: '19' },
    { label: 'Meetings', value: '2' },
  ],
  queue: [
    { name: 'Dana Whitlock', company: 'Corvel Analytics', time: '10:42', outcome: 'Meeting booked', tone: 'good' },
    { name: 'Tom Haverford', company: 'Larkfield Logistics', time: '10:38', outcome: 'Call back Thu', tone: 'warm' },
    { name: 'Elin Sørby', company: 'Nordvik Systems', time: '10:35', outcome: 'Voicemail', tone: 'plain' },
    { name: 'Marcus Oyelaran', company: 'Tessari Cloud', time: '10:31', outcome: 'Not now', tone: 'plain' },
    { name: 'Grace Achterberg', company: 'Pellow Health', time: '10:27', outcome: 'Wrong contact', tone: 'plain' },
  ],
  next: { name: 'Priya Ramaswamy', company: 'Brightmoor Pay' },
};

export const MOCK_CALENDAR = {
  week: 'Week of 7 December',
  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  meetings: [
    { day: 0, start: 1, len: 1, who: 'Dana Whitlock', company: 'Corvel Analytics', selected: true },
    { day: 1, start: 3, len: 1, who: 'Ravi Menon', company: 'Quillon Bank', selected: false },
    { day: 2, start: 0, len: 1, who: 'Lotte Brandt', company: 'Halden Freight', selected: false },
    { day: 3, start: 2, len: 1, who: 'Sam Okafor', company: 'Tessari Cloud', selected: false },
    { day: 4, start: 4, len: 1, who: 'Ines Duarte', company: 'Brightmoor Pay', selected: false },
  ],
  hours: ['9:00', '10:00', '11:00', '13:00', '14:00'],
  notes: {
    who: 'Dana Whitlock, VP Sales',
    company: 'Corvel Analytics, 140 staff, Austin TX',
    when: 'Mon 10:00–10:30, booked by Sophia',
    lines: [
      'Team of 12 reps, all logging calls by hand in Salesforce.',
      'Uses Gong for recording; unhappy with empty CRM fields.',
      'Said yes because a pilot this quarter fits her budget.',
    ],
  },
};
