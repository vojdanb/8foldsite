// Every number and name on the site lives here. Edit this file, not the components.

export const model = {
  dialsPerMeeting: 300,     // 1 booked meeting per 300 dials
  noShowRate: 0.3,          // 30% of booked meetings don't show
  dialsPerDay: 200,         // one caller's daily volume
  dialingDays: 25,          // 200 x 25 = 5,000 dials = 1 caller per month
  pricePerCaller: 2000,     // USD per caller per month
  currency: 'USD',
};

export const dialsPerCaller = model.dialsPerDay * model.dialingDays; // 5,000

export const plans = [1, 2, 3].map((callers) => {
  const dials = callers * dialsPerCaller;
  const booked = dials / model.dialsPerMeeting;
  return {
    callers,
    dials,
    booked,
    held: booked * (1 - model.noShowRate),
    price: callers * model.pricePerCaller,
  };
});

// SAMPLE: replace with what you actually include.
export const included = [
  'A dedicated caller who learns your offer before the first dial',
  'Script and objection sheet written with you in week one',
  'Every call recorded and shared with you',
  'Meetings booked straight into your calendar with a reminder sequence',
  'Weekly report: dials, conversations, meetings, no-shows',
];

// The Eightfold method: the eight stages every lead moves through.
// This is the honest meaning of the name. Edit the wording to match how you really work.
export const stages = [
  { name: 'Define', text: 'Agree on the exact buyer: title, company size, region, disqualifiers.' },
  { name: 'Build the list', text: 'Verified direct dials and mobiles, checked before they reach a caller.' },
  { name: 'Write the call', text: 'Opener, reason for calling, and answers to the five objections you hear most.' },
  { name: 'Dial', text: '200 dials per caller per day, in the hours your buyers actually pick up.' },
  { name: 'Book', text: 'A specific time on your calendar, never “send me some info”.' },
  { name: 'Confirm', text: 'Reminder email, calendar invite and a call the day before to cut no-shows.' },
  { name: 'Hand off', text: 'Notes on the prospect’s situation sent to you before the meeting.' },
  { name: 'Review', text: 'Weekly numbers and recordings, and we change the script when they say so.' },
];

// SAMPLE callers: replace names, photos (public/team/*.jpg) and audio (public/audio/*.mp3).
export const reps = [
  {
    id: 'ana', name: 'Ana Petrova', initials: 'AP', tone: '#1B4DFF',
    langs: ['English', 'German'], focus: ['SaaS', 'Logistics'],
    summary: 'Calm and direct. Gets to the reason for the call in the first ten seconds and is comfortable with silence.',
    traits: ['Unhurried pace', 'Strong with senior buyers', 'Short, specific questions'],
    booked: { label: 'Booked a VP Operations at a freight company', length: '3:48' },
    photo: '', intro: 'audio/ana-intro.mp3', call: 'audio/ana-booked.mp3',
  },
  {
    id: 'marko', name: 'Marko Ilievski', initials: 'MI', tone: '#E0452A',
    langs: ['English'], focus: ['Agencies', 'Professional services'],
    summary: 'Warm and quick. Builds rapport fast and handles “we already have someone for that” without pushing.',
    traits: ['High energy', 'Great with founders', 'Objection handling'],
    booked: { label: 'Booked an agency founder after two objections', length: '4:12' },
    photo: '', intro: 'audio/marko-intro.mp3', call: 'audio/marko-booked.mp3',
  },
  {
    id: 'leah', name: 'Leah Brandt', initials: 'LB', tone: '#0F8A6B',
    langs: ['English', 'Dutch'], focus: ['Manufacturing', 'Industrial'],
    summary: 'Technical and patient. Asks about the plant floor before the product and sounds like she has worked there.',
    traits: ['Technical buyers', 'Long-cycle deals', 'Careful notes'],
    booked: { label: 'Booked a plant manager on the third attempt', length: '5:05' },
    photo: '', intro: 'audio/leah-intro.mp3', call: 'audio/leah-booked.mp3',
  },
  {
    id: 'daniel', name: 'Daniel Osei', initials: 'DO', tone: '#0E7490',
    langs: ['English', 'French'], focus: ['Fintech', 'Insurance'],
    summary: 'Measured and precise. Good at getting past gatekeepers by being clear about why he is calling.',
    traits: ['Gatekeepers', 'Compliance-aware', 'Clear and concise'],
    booked: { label: 'Booked a CFO after reaching the assistant first', length: '2:56' },
    photo: '', intro: 'audio/daniel-intro.mp3', call: 'audio/daniel-booked.mp3',
  },
];

// Fill these in with real results. Fields left empty show as an open slot.
export const cases = [
  { client: '', industry: '', offer: '', dials: '', booked: '', held: '', outcome: '' },
  { client: '', industry: '', offer: '', dials: '', booked: '', held: '', outcome: '' },
  { client: '', industry: '', offer: '', dials: '', booked: '', held: '', outcome: '' },
];

export const faqs = [
  {
    q: 'How many meetings will I get?',
    a: 'Our planning number is one booked meeting per 300 dials. One caller makes about 5,000 dials a month, so expect around 17 booked and around 12 held once no-shows are counted. Your list and offer move that number either way, and you see the real figures every week.',
  },
  {
    q: 'Why do you show the no-show rate?',
    a: 'Because about 3 in 10 booked meetings don’t happen, and any agency that quotes booked meetings alone is quoting a number you can’t sell to. We plan on held meetings, and the reminder sequence is there to push that rate down.',
  },
  {
    q: 'What does “one caller” mean in pricing?',
    a: 'One caller is 200 dials a day across about 25 dialing days, so 5,000 dials a month, for $2,000. Ten thousand dials is two callers, fifteen thousand is three.',
  },
  {
    q: 'Can I choose who calls for me?',
    a: 'Yes. Listen to each caller’s voice intro and a real call where they booked a meeting, then tell us who fits your buyers.',
  },
  {
    q: 'Do I get the call recordings?',
    a: 'Every call is recorded and shared with you, including the ones that went badly. That is how we and you decide what to change in the script.',
  },
  {
    q: 'What counts as a booked meeting?',
    a: 'A prospect who matches the buyer profile you approved, has accepted a calendar invite for a specific time, and knows what the meeting is about.',
  },
  {
    q: 'How fast can you start?',
    a: 'Edit this answer with your real onboarding time: list build, script approval and first dials.',
    draft: true,
  },
  {
    q: 'Is there a minimum term?',
    a: 'Edit this answer with your contract terms: month to month, or a minimum number of months.',
    draft: true,
  },
];
