import everfoundImage from '@/assets/skills/everfound.jpg';
import gsapMasterclassImage from '@/assets/skills/gsap-masterclass.jpg';
import htlKremsImage from '@/assets/skills/htl-krems.jpg';
import refactoringUiImage from '@/assets/skills/refactoring-ui.jpg';
import claudeLogo from '@/assets/tools/claude.svg';
import figjamLogo from '@/assets/tools/figjam.svg';
import figmaLogo from '@/assets/tools/figma.svg';
import gsapLogo from '@/assets/tools/gsap.svg';
import githubLogo from '@/assets/tools/github.svg';
import illustratorLogo from '@/assets/tools/illustrator.svg';
import indesignLogo from '@/assets/tools/indesign.svg';
import javascriptLogo from '@/assets/tools/javascript.svg';
import photoshopLogo from '@/assets/tools/photoshop.svg';
import reactLogo from '@/assets/tools/react.svg';
import shopifyLogo from '@/assets/tools/shopify.svg';
import tailwindLogo from '@/assets/tools/tailwind.svg';
import typescriptLogo from '@/assets/tools/typescript.svg';
import webflowLogo from '@/assets/tools/webflow.svg';
import wordpressLogo from '@/assets/tools/wordpress.svg';
import whimsicalAnimationsImage from '@/assets/skills/whimsical-animations.jpg';
import type { Tool, ToolboxNote } from '@/components/ui/ToolBox';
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
        lead: 'Dec 2025 to now',
        main: 'Lead Webdesign and UI UX Designer',
        trailing: 'everfound.io',
        description:
          'Projects ship faster than ever since I reshaped how the team works, with employees and freelancers. The agency grew from small sites for local sole traders to complex online shops for a large company in Germany.',
        link: {
          kind: 'external',
          href: 'https://everfound.io',
          preview: { title: 'Everfound', image: everfoundShot },
        },
      },
      {
        lead: 'Jun to Dec 2025',
        main: 'Freelancing',
        trailing: 'Webdesign & Graphic Design',
        description:
          'Learned to plan projects and lead clients from first call to launch. Langfelder, for example: since launch the farm gets enquiries from several Austrian states.',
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
        lead: 'Sep 2020 to Jun 2025',
        main: 'HTL Krems (Informationstechnologie)',
        trailing: 'Graduated with merit',
        description:
          'Finished with a diploma project in cooperation with WVNET, a large regional internet provider, and four months of work experience from internships.',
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
];

/**
 * The most important tools, shown as logo cards in the toolbox at the end of Skills: design
 * first, then site builders, then code, then AI. HTML, CSS and WooCommerce are implied by
 * React, Tailwind and WordPress.
 * Logos from Simple Icons (CC0). Drawn stand-ins: the three Adobe tiles (in Adobe's style) and
 * FigJam (Figma's mark on purple); replace them with the official icons when available.
 */
const TOOLBOX_TOOLS = [
  { name: 'Figma', icon: figmaLogo },
  { name: 'FigJam', icon: figjamLogo },
  { name: 'Illustrator', icon: illustratorLogo },
  { name: 'Photoshop', icon: photoshopLogo },
  { name: 'InDesign', icon: indesignLogo },
  { name: 'Webflow', icon: webflowLogo },
  { name: 'WordPress', icon: wordpressLogo },
  { name: 'Shopify', icon: shopifyLogo },
  { name: 'JavaScript', icon: javascriptLogo },
  { name: 'React', icon: reactLogo },
  { name: 'TypeScript', icon: typescriptLogo },
  { name: 'Tailwind', icon: tailwindLogo },
  { name: 'GSAP', icon: gsapLogo },
  { name: 'GitHub', icon: githubLogo, href: 'https://github.com/studio-marius' },
  { name: 'Claude', icon: claudeLogo },
] as const satisfies readonly Tool[];

type ToolboxToolName = (typeof TOOLBOX_TOOLS)[number]['name'];

/**
 * The ways of working that do not fit in a box, on the note beside it. Each method names the
 * tools from the box it is done with; hovering the method lifts those cards.
 */
const TOOLBOX_METHODS = [
  { name: 'User flows', tools: ['FigJam', 'Figma'] },
  { name: 'Wireframing', tools: ['Figma', 'FigJam'] },
  { name: 'Prototyping', tools: ['Figma'] },
  { name: 'Design systems', tools: ['Figma', 'Tailwind'] },
  { name: 'Branding', tools: ['Illustrator', 'InDesign', 'Photoshop'] },
  { name: 'Responsive web', tools: ['Webflow', 'WordPress', 'Shopify', 'React', 'Tailwind'] },
  { name: 'Motion & interaction', tools: ['GSAP', 'React'] },
] satisfies { name: string; tools: ToolboxToolName[] }[];

export const TOOLBOX = {
  title: 'Toolkit',
  ownerLabel: 'Property of',
  hint: 'check out my toolset',
  tools: TOOLBOX_TOOLS,
  note: { title: 'Methods', methods: TOOLBOX_METHODS } satisfies ToolboxNote,
};
