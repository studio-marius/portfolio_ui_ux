import everfoundImage from '@/assets/skills/everfound.jpg';
import gsapMasterclassImage from '@/assets/skills/gsap-masterclass.jpg';
import htlKremsImage from '@/assets/skills/htl-krems.jpg';
import refactoringUiImage from '@/assets/skills/refactoring-ui.jpg';
import whimsicalAnimationsImage from '@/assets/skills/whimsical-animations.jpg';
import type { ImageAsset } from '@/types/media';
import type { SkillGroup } from '@/types/skills';

/* Link preview screenshots: the top of each page at 1280x800, saved at 640x400. */
const SCREENSHOT_SIZE = { width: 640, height: 400 };

function screenshot(src: string): ImageAsset {
  return { src, ...SCREENSHOT_SIZE };
}

const everfoundShot = screenshot(everfoundImage);
const htlKremsShot = screenshot(htlKremsImage);
const whimsicalAnimationsShot = screenshot(whimsicalAnimationsImage);
const refactoringUiShot = screenshot(refactoringUiImage);
const gsapMasterclassShot = screenshot(gsapMasterclassImage);

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'work',
    title: 'Work',
    unit: { singular: 'role', plural: 'roles' },
    layout: 'timeline',
    rows: [
      {
        lead: '2025 to now',
        main: 'Lead Webdesign and UI UX Designer',
        trailing: 'everfound.io',
        link: {
          kind: 'external',
          href: 'https://everfound.io',
          preview: { title: 'Everfound', image: everfoundShot },
        },
      },
      {
        lead: '2025',
        main: 'Freelancing',
        trailing: 'Webdesign & Graphic Design',
        link: { kind: 'project', slug: 'langfelder-bio-kartoffel' },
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
        link: {
          kind: 'external',
          href: 'https://www.htlkrems.ac.at',
          preview: { title: 'HTL Krems', image: htlKremsShot },
        },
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
        trailing: 'from Josh W. Comeau',
        link: {
          kind: 'external',
          href: 'https://whimsy.joshwcomeau.com/',
          preview: { title: 'Whimsical Animations', image: whimsicalAnimationsShot },
        },
      },
      {
        lead: '2026',
        main: 'Refactoring UI',
        trailing: 'from the creators of Tailwind CSS',
        link: {
          kind: 'external',
          href: 'https://www.refactoringui.com/',
          preview: { title: 'Refactoring UI', image: refactoringUiShot },
        },
      },
      {
        lead: '2026',
        main: 'GSAP Interactions Masterclass',
        trailing: 'from Formburg',
        link: {
          kind: 'external',
          href: 'https://www.formburg.com/en/product/webflow-gsap-masterclass',
          preview: { title: 'GSAP Masterclass', image: gsapMasterclassShot },
        },
      },
    ],
  },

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
];
