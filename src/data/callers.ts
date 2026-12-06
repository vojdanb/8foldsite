// Callers. Add a caller by adding an entry here and dropping files in:
//   public/callers/<id>.jpg           portrait, 4:5, at least 1000px tall
//   public/audio/<id>-intro.mp3       voice intro
//   public/audio/<id>-booked.mp3      a real call where they booked a meeting
// Missing photos show a monogram tile; missing audio shows "Recording coming soon".

export type Caller = {
  id: string;
  name: string;
  languages: string[];
  markets: string[];
  /** Two or three sentences on how they come across on the phone. */
  rundown: string;
  /** One short line for cards. */
  line: string;
  /** true = placeholder copy, replace with the real bio. */
  draft: boolean;
  /** Tint for the monogram tile while there is no photo. */
  tint: 'sage' | 'sand' | 'blush' | 'sky' | 'apricot';
};

export const CALLERS: Caller[] = [
  {
    id: 'vojdan',
    name: 'Vojdan',
    languages: ['English', 'Macedonian', 'Serbian'],
    markets: ['US', 'UK', 'Balkans'],
    line: 'Steady, direct and quick to find the point of a call.',
    rundown:
      'Vojdan keeps conversations short and useful. He asks one good question early, listens to the answer and only then talks about what you sell. Senior buyers tend to stay on the line with him because he never sounds like he is reading.',
    draft: true,
    tint: 'sand',
  },
  {
    id: 'sophia',
    name: 'Sophia',
    languages: ['English', 'Greek'],
    markets: ['US', 'UK'],
    line: 'Warm and curious, at her best with founders and heads of sales.',
    rundown:
      'Sophia sounds like someone you already know. She is curious about how a prospect runs their team and remembers the details for the follow-up. Gatekeepers like her, which gets her through to the people who decide.',
    draft: true,
    tint: 'blush',
  },
  {
    id: 'vessi',
    name: 'Vessi',
    languages: ['English', 'Bulgarian', 'German'],
    markets: ['UK', 'Germany', 'Austria', 'Switzerland'],
    line: 'Calm and precise, made for technical buyers in the DACH region.',
    rundown:
      'Vessi is calm and exact. She takes the time to understand a technical product, so IT and security buyers hear someone who knows what she is talking about. She handles a hard no with good grace and often turns it into a later meeting.',
    draft: true,
    tint: 'sage',
  },
  {
    id: 'anya',
    name: 'Anya',
    languages: ['English', 'Russian', 'Ukrainian'],
    markets: ['US', 'UK', 'Nordics'],
    line: 'Bright, energetic and very good at the second objection.',
    rundown:
      'Anya brings energy to the first ten seconds of a call and keeps it there. She is at her best when a prospect pushes back twice, and she answers with a short story from a similar company. Agency and services buyers respond well to her pace.',
    draft: true,
    tint: 'apricot',
  },
  {
    id: 'peter',
    name: 'Peter',
    languages: ['English', 'Dutch'],
    markets: ['Netherlands', 'Belgium', 'UK'],
    line: 'Plain-spoken and patient, trusted by finance and operations leads.',
    rundown:
      'Peter is plain-spoken and patient. He does not rush a prospect and he does not oversell, which suits finance, banking and operations buyers who dislike a pitch. Meetings he books tend to show up prepared.',
    draft: true,
    tint: 'sky',
  },
];

export const getCaller = (id: string) => CALLERS.find((c) => c.id === id);
