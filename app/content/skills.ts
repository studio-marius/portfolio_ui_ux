import type { SkillGroup } from '@/types/skills';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'toolkit',
    title: 'Toolkit',
    unit: { singular: 'area', plural: 'areas' },
    layout: 'topic',
    rows: [
      {
        lead: 'Research',
        main: 'Interviews, usability tests, journey mapping, analytics reviews',
        trailing: '8 years',
        preview: { title: 'Verification flow', source: 'VELLAP', mediaKind: 'app' },
      },
      {
        lead: 'Interaction',
        main: 'User flows, wireframes, prototypes, design systems',
        trailing: '8 years',
        preview: { title: 'Flow map', source: 'Tandem', mediaKind: 'mobile' },
      },
      {
        lead: 'Visual',
        main: 'Typography, layout, iconography, motion',
        trailing: '10 years',
        preview: { title: 'Type system', source: 'Halo', mediaKind: 'app' },
      },
      {
        lead: 'Tools',
        main: 'Figma, Framer, Webflow, Rive, After Effects',
        trailing: 'Daily',
        preview: { title: 'Webflow', source: 'Northwind Studio', mediaKind: 'web' },
      },
      {
        lead: 'Code',
        main: 'HTML, CSS, basic React. Enough to prototype and to talk to engineers',
        trailing: 'Weekly',
        preview: { title: 'Shop build', source: 'VELLAP', mediaKind: 'app' },
      },
    ],
  },
  {
    id: 'work',
    title: 'Work',
    unit: { singular: 'role', plural: 'roles' },
    layout: 'timeline',
    rows: [
      {
        lead: '2025 to now',
        main: 'Lead Webdesign and UI UX Designer',
        trailing: [{ text: 'everfound.io', href: 'https://everfound.io' }],
      },
      {
        lead: '2025',
        main: 'Freelancing',
        trailing: 'Webdesign & Graphic Design',
      },
    ],
  },
  {
    id: 'education',
    title: 'Education',
    unit: { singular: 'degree', plural: 'degrees' },
    layout: 'timeline',
    rows: [
      {
        lead: '2020 to 2025',
        main: 'HTL Krems (Informationstechnologie)',
        trailing: 'Graduated with merit',
      },
    ],
  },
  {
    id: 'courses',
    title: 'Courses',
    unit: { singular: 'course', plural: 'courses' },
    layout: 'timeline',
    rows: [
      {
        lead: '2026',
        main: 'Whimsical Animations',
        trailing: ['from ', { text: 'Josh W. Comeau', href: 'https://whimsy.joshwcomeau.com/' }],
      },
      {
        lead: '2026',
        main: 'Refactoring UI',
        trailing: [
          'from the creators of ',
          { text: 'Tailwind CSS', href: 'https://www.refactoringui.com/' },
        ],
      },
      {
        lead: '2026',
        main: 'GSAP Interactions Masterclass',
        // TODO(content): replace with the exact course URL
        trailing: ['from ', { text: 'Formburg', href: 'https://formburg.com' }],
      },
    ],
  },
];
