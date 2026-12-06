// Photo credits. All photos are from Unsplash (Unsplash Licence: free to use, no permission needed).
// Photographer names could not be fetched from this build environment; confirm them on each photo page
// and fill `photographer` (PLACEHOLDER) before launch. Credits are printed in the footer.

export type Credit = { file: string; label: string; use: string; source: string; url: string; photographer: string };

export const CREDITS: Credit[] = [
  {
    file: 'src/assets/photos/hero.jpg',
    label: 'blurred office',
    use: 'Home hero (motion-blurred, warm grade, grain)',
    source: 'Unsplash',
    url: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d',
    photographer: 'Unsplash photographer (confirm name)',
  },
  {
    file: 'src/assets/photos/1525182008055-f88b95ff7980.jpg',
    label: 'caller at a desk',
    use: 'Home: what we do',
    source: 'Unsplash',
    url: 'https://images.unsplash.com/photo-1525182008055-f88b95ff7980',
    photographer: 'Unsplash photographer (confirm name)',
  },
  {
    file: 'src/assets/photos/1531482615713-2afd69097998.jpg',
    label: 'team at a laptop',
    use: 'Home: closing call to action',
    source: 'Unsplash',
    url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998',
    photographer: 'Unsplash photographer (confirm name)',
  },
  {
    file: 'src/assets/photos/1520333789090-1afc82db536a.jpg',
    label: 'call at a desk',
    use: 'Book a call page',
    source: 'Unsplash',
    url: 'https://images.unsplash.com/photo-1520333789090-1afc82db536a',
    photographer: 'Unsplash photographer (confirm name)',
  },
];
