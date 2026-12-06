// Pricing and ROI calculator assumptions.

export const PRICE_PER_CALLER = 2000; // USD per month
export const DIALS_PER_DAY = 200;
export const DIALING_DAYS = 25; // about 25 dialing days a month
export const DIALS_PER_CALLER = DIALS_PER_DAY * DIALING_DAYS; // 5,000

export type Plan = { callers: number; dials: number; price: number };

export const PLANS: Plan[] = [1, 2, 3].map((callers) => ({
  callers,
  dials: callers * DIALS_PER_CALLER,
  price: callers * PRICE_PER_CALLER,
}));

export const INCLUDED = [
  { title: 'A dedicated caller', body: 'Calls only for you, every working day.' },
  { title: 'List building', body: 'Titles, company sizes and regions agreed with you.' },
  { title: 'Your script', body: 'Opener and objection answers, written together.' },
  { title: 'Recordings shared', body: 'Every call, ready to play back.' },
  { title: 'Calendar booking', body: 'Meetings go straight into your calendar with notes.' },
  { title: 'Weekly reporting', body: 'Dials, conversations and meetings, every week.' },
];

/** ROI calculator: fixed assumptions. This is the only place no-shows appear on the site. */
export const ROI = {
  dialsPerMeeting: 300,
  noShowRate: 0.3,
  defaults: { callers: 2, closeRate: 30, acv: 25000 },
};
