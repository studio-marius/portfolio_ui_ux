import { SITE_OWNER } from '@/content/site';
import type { AboutContent } from '@/types/about';

export const ABOUT: AboutContent = {
  heading: `Hi, I am ${SITE_OWNER.firstName}.`,
  // TODO(content): intro text from the sketch's sample persona
  intro:
    'I design products people have to use every day, so I try to make them calm. Before screens I studied printmaking, which is why I still care a bit too much about paper.',
  // TODO(content): facts from the sketch's sample persona
  facts: [
    { term: 'Currently', description: 'Learning to throw pots. Badly.' },
    { term: 'Fuel', description: 'Flat white, one sugar' },
    { term: 'Off screen', description: 'Bouldering and slow trains' },
    { term: 'Unpopular opinion', description: 'Dark mode is overrated' },
  ],
  portrait: {
    placeholderLabel: 'Portrait placeholder',
    placeholderText: '[Your portrait]', // TODO(content): real portrait
    caption: `${SITE_OWNER.firstName}, ${SITE_OWNER.location}, 2026`,
  },
  contactPrompt: 'Building something? Tell me about it.',
};
