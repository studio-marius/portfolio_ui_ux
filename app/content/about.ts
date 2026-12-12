import portraitImage from '@/assets/about-me/portrait.jpeg';
import signatureImage from '@/assets/about-me/signature.webp';
import { SITE_OWNER } from '@/content/site';
import type { AboutContent } from '@/types/about';

export const ABOUT: AboutContent = {
  heading: `Hey, I am ${SITE_OWNER.firstName}.`,
  intro: [
    'I ',
    { highlight: 'design everyday interfaces', tone: 'projects' },
    ' and ',
    { highlight: 'websites', tone: 'contact' },
    " with clear direction and none of the visual nonsense. My background is technical, but I still like a playful touch where it doesn't get in the way, so I'm currently taking a course on whimsical animation.",
  ],
  facts: [
    {
      term: 'Latest highlight',
      description: 'Publishing my own calendar:',
      link: {
        label: 'studio.marius-lassl.com',
        href: 'https://studio.marius-lassl.com/#/calendar-2027',
      },
    },
      { term: 'Off screen', description: 'Sport climbing and photographing birds' },
      { term: 'Currently', description: 'Learning how to paint miniatures' },
  ],
  portrait: {
    src: portraitImage,
    alt: `${SITE_OWNER.name} outdoors on a sunny day, checking a camera`,
    width: 1185,
    height: 1389,
    caption: `${SITE_OWNER.firstName}, ${SITE_OWNER.location}, 2026`,
  },
  signature: { src: signatureImage, width: 1372, height: 1000 },
  contactPrompt: 'Building something? Tell me about it.',
};
