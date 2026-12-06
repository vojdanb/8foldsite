// FAQ on the Book a call page. Items marked draft need a final answer.

export type Faq = { q: string; a: string; draft?: boolean };

export const FAQ: Faq[] = [
  {
    q: 'How many meetings will I get?',
    a: 'It depends on your market and your list. We share real numbers every week so you always know where you stand, and the Pricing page has a calculator you can use to estimate it.',
  },
  {
    q: 'Who are the callers?',
    a: 'Experienced callers we hire, train and manage ourselves. Each one has a profile on the Callers page with a voice intro and a recording of a real call where they booked a meeting.',
  },
  {
    q: 'Can I choose my caller?',
    a: 'Yes. Listen to the callers, then request the one you want when you book. We will tell you on the call if someone else would suit your market better.',
  },
  {
    q: 'Do I get the recordings?',
    a: 'Yes, every call. You can listen to any conversation and tell us what to change.',
  },
  {
    q: 'What counts as a booked meeting?',
    a: 'A prospect who matches the profile we agreed with you, who has accepted a calendar invite for a specific time with you, and who knows what the meeting is about.',
  },
  {
    q: 'How fast can we start?',
    a: 'Usually within two weeks of the intro call: one week to build your list and script with you, then the first dials.',
    draft: true,
  },
  {
    q: 'Is there a minimum term?',
    a: 'We work month to month after an initial three-month period, which is how long it takes to learn a market properly.',
    draft: true,
  },
  {
    q: 'Which markets do you call?',
    a: 'The US, the UK and Europe.',
  },
  {
    q: 'Who do you work with?',
    a: 'B2B SaaS and tech companies, and agencies and service firms.',
  },
];
