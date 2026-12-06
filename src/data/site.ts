// Site-wide settings and copy. Edit text here, not in components.

/** Cal.com booking link (username/event). PLACEHOLDER: replace with the real event. */
export const CAL_LINK = 'eightfold/intro';

export const SITE = {
  name: 'Eightfold Systems',
  shortName: 'Eightfold',
  description:
    'Done-for-you cold calling for B2B teams. We hire, train and manage the callers, build your list and script, and book qualified meetings into your calendar.',
  /** Contact email shown in the footer. PLACEHOLDER. */
  email: 'hello@eightfold.example',
  year: 2026,
};

export type NavItem = { label: string; href: string };

export const NAV: NavItem[] = [
  { label: 'How it works', href: 'how-it-works/' },
  { label: 'Callers', href: 'callers/' },
  { label: 'Results', href: 'results/' },
  { label: 'Pricing', href: 'pricing/' },
];

export const PRIMARY_CTA: NavItem = { label: 'Book a call', href: 'book/' };

export const MARKETS = 'The US, the UK and Europe';
