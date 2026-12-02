/*
 * All projects, in display order. The order sets the project numbers (01, 02, ...),
 * the "Next" links and the sidebar tree.
 * Adding a project only needs a new entry here plus its media files.
 *
 * This file is also imported by react-router.config.ts (to list the pages to prerender).
 * React Router loads that config through Vite but without the `@/` alias, so besides types
 * this file only imports media files, with relative paths.
 */
import langfelderBusinessCard from '../assets/projects/langfelder-bio-kartoffel/business-card.jpg';
import langfelderHome from '../assets/projects/langfelder-bio-kartoffel/desktop-start.jpg';
import langfelderVarieties from '../assets/projects/langfelder-bio-kartoffel/desktop-sorten.jpg';
import langfelderAbout from '../assets/projects/langfelder-bio-kartoffel/desktop-ueber-uns.jpg';
import langfelderMobileVarieties from '../assets/projects/langfelder-bio-kartoffel/mobile-sorten.jpg';
import langfelderMobileHome from '../assets/projects/langfelder-bio-kartoffel/mobile-start.jpg';
import vellapRegistration from '../assets/projects/vellap/desktop-registration.jpg';
import vellapHome from '../assets/projects/vellap/desktop-home.jpg';
import vellapShops from '../assets/projects/vellap/desktop-shops.jpg';
import vellapMobileProduct from '../assets/projects/vellap/mobile-product.jpg';
import vellapMobileShop from '../assets/projects/vellap/mobile-shop.jpg';
import type { ProjectMedia } from '@/types/media';
import type { CaseStudy, Project, ProjectCategoryInfo } from '@/types/project';

/* Screenshot sizes: desktop at 1440x900 saved at 1200x750, mobile at 390x844 saved 480 wide. */
const DESKTOP_SCREEN = { width: 1200, height: 750 };
const MOBILE_SCREEN = { width: 480, height: 1038 };

const VELLAP_HOME: ProjectMedia = {
  type: 'browser',
  screen: { src: vellapHome, ...DESKTOP_SCREEN },
  alt: 'Home page of vellap.de: a rapid test cassette on a dark background, with the headline "Klarheit schaffen, wo Entscheidungen fallen."',
};

const LANGFELDER_HOME: ProjectMedia = {
  type: 'browser',
  screen: { src: langfelderHome, ...DESKTOP_SCREEN },
  alt: 'Home page of langfelder-biokartoffel.at: a pond and fields under a blue sky, with the headline "Langfelder Bio Erdäpfel".',
};

export const PROJECT_CATEGORIES: ProjectCategoryInfo[] = [
  { id: 'product', label: 'Product', pluralLabel: 'Product' },
  { id: 'web', label: 'Web', pluralLabel: 'Web' },
  { id: 'experiment', label: 'Experiment', pluralLabel: 'Experiments' },
];

/** Placeholder case study for projects whose real write-up is not written yet. */
// TODO(content): replace each use with the real case study.
function createPlaceholderCaseStudy(media: CaseStudy['heroMedia']): CaseStudy {
  return {
    intro:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    heroMedia: media,
    roles: ['Lorem ipsum dolor'],
    scope: ['Lorem ipsum, dolor sit amet'],
    tools: ['Lorem ipsum'],
    problem:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    solution:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.',
    sections: [
      {
        label: 'Lorem ipsum',
        heading: 'Lorem ipsum dolor sit amet.',
        paragraphs: [
          'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.',
          'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
        ],
        media,
      },
      {
        label: 'Dolor sit',
        heading: 'Sed do eiusmod tempor incididunt.',
        paragraphs: [
          'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
          'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
        ],
        media,
      },
    ],
    outcome: [
      { label: 'Shipped', value: 'Lorem ipsum dolor sit amet' },
      { label: 'Result', value: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt.' },
      { label: 'Worked with', value: 'Lorem ipsum, dolor and sit amet' },
    ],
  };
}

export const PROJECTS: Project[] = [
  {
    slug: 'vellap',
    title: 'VELLAP',
    category: 'product',
    year: 2026,
    summary:
      'One shop for private and professional customers of a diagnostics manufacturer. Access model, UI and build.',
    media: VELLAP_HOME,
    caseStudy: {
      intro:
        'One shop for private and professional customers of a diagnostics manufacturer, where only verified professionals can order professional products.',
      heroMedia: VELLAP_HOME,
      roles: ['Strategy and design lead', 'Technical lead'],
      scope: ['4 shop areas, 2 account groups', '4 account states'],
      tools: ['Figma', 'WordPress, WooCommerce, Bricks'],
      problem:
        'VELLAP sells rapid tests to private people, practices, pharmacies, labs and resellers. The old shop was open to professionals only. It had to welcome private customers too, without letting anyone unverified order professional products or see B2B terms.',
      solution:
        'Everyone can browse everything. What you can order depends on one thing, your account status. The shop explains that status at every step, so nobody hits a dead end.',
      sections: [
        {
          label: 'Access model',
          heading: 'Two groups instead of a role for everyone.',
          paragraphs: [
            'New professional customers start with a private account, so they can log in and buy home tests on day one. Their proof is checked in the background, then the account moves to the professional group.',
            'After approval the original role no longer matters. Only private or professional does.',
          ],
          decision: {
            considered: 'One role per customer type, each with its own shop access.',
            chosen: 'Two groups. Private and professional.',
            why: 'One rule a customer can understand and staff can maintain.',
          },
          media: {
            type: 'browser',
            screen: { src: vellapRegistration, ...DESKTOP_SCREEN },
            alt: 'Registration page: email, password and a customer type, with the note that professional accounts are verified within one to three days.',
          },
        },
        {
          label: 'States',
          heading: 'Every state has its own message.',
          paragraphs: [
            'A guest is led to the login. A logged-in customer without professional access is told what is missing. During the review the customer sees that the check is running and what still works in the meantime.',
            'The notice sits where the order button would be, and never looks like one.',
          ],
          media: {
            type: 'phones',
            screens: [
              { src: vellapMobileProduct, ...MOBILE_SCREEN },
              { src: vellapMobileShop, ...MOBILE_SCREEN },
            ],
            alt: 'Two phones as a guest: a product page and the shop for practices and pharmacies, each with the notice "Nur für Fachkund:innen. Bestellen kannst du nach der Anmeldung" and links to log in or create an account.',
          },
        },
        {
          label: 'Shop structure',
          heading: 'Four shops, one account.',
          paragraphs: [
            'Home tests, tests for practices and pharmacies, components and reagents, and products for resellers each have their own shop with its own overview.',
            'Prices are visible to everyone. That was a deliberate change, because hidden prices made the shop feel closed.',
          ],
          media: {
            type: 'browser',
            screen: { src: vellapShops, ...DESKTOP_SCREEN },
            alt: 'The four shops on the home page: home tests, tests for practices and pharmacies, components and reagents, and products for resellers.',
          },
        },
        {
          label: 'Prototypes',
          heading: 'Decided in Figma, not in code.',
          paragraphs: [
            'Registration, login, account and checkout were designed with every state, hover and error message before development started.',
            'The verification flow went through several clickable variants that were tested together with VELLAP.',
          ],
          // TODO(content): replace with screens of the Figma prototypes (not on the live site).
          media: { type: 'wire', kind: 'flows' },
        },
      ],
      outcome: [
        { label: 'Shipped', value: 'Live at vellap.de' },
        {
          label: 'Result',
          value:
            'After the launch, management asked for the websites of three more companies in the network.',
        },
        {
          label: 'Measured',
          // TODO(content): add one real number
          value: '[ADD ONE NUMBER, for example professional registrations or approval time]',
        },
        { label: 'Worked with', value: 'Management, graphics and marketing at VELLAP' },
      ],
      liveUrl: 'https://vellap.de',
    },
  },
  {
    // The Freelancing row in skills.ts links here.
    slug: 'langfelder-bio-kartoffel',
    title: 'Langfelder Bio Kartoffel',
    category: 'web',
    year: 2025,
    summary:
      'First online presence for an organic family farm. Brand identity, photography, website design and build.',
    media: LANGFELDER_HOME,
    caseStudy: {
      intro:
        'The first website for an organic potato farm in the Waldviertel, run by one family since 1992. Brand identity, photography, design and build.',
      heroMedia: LANGFELDER_HOME,
      roles: ['Design and development', 'Brand identity and photography'],
      scope: [
        'Logo, colour and type concept',
        'Responsive website, SEO',
        'Photos of farm, family, potatoes',
      ],
      tools: ['Figma', 'React, Vite, Tailwind CSS, GSAP', 'Photoshop, Illustrator'],
      problem:
        'The Semper family has grown organic potatoes in Langfeld since 1992 and sells them from a self-service stand on the farm. They had no website and no other online presence, so nobody outside the region could find them.',
      solution:
        'A complete visual identity with logo, colours and type, and a responsive website built on it. Photos of the farm, the family and the potatoes do most of the talking, so the farm comes across as close, trustworthy and proud of its quality.',
      sections: [
        {
          label: 'The family business',
          heading: 'Real people, real quality.',
          paragraphs: [
            'Handwritten accents and a bright potato yellow are used sparingly, to bring out the family character of the farm.',
            'Photos of the farm and the family, taken for the project, make the site feel personal and honest.',
          ],
          media: {
            type: 'browser',
            screen: { src: langfelderAbout, ...DESKTOP_SCREEN },
            alt: 'About section: two children with a sack of potatoes beside the heading "Wir sind die Familie Semper", with a handwritten welcome and a yellow highlight.',
          },
        },
        {
          label: 'The logo',
          heading: 'A mark that tells where it comes from.',
          paragraphs: [
            'The mark combines three symbols: the village chapel of Langfeld for the bond with home, three waves for the river Lainsitz that runs past the village, and the fields where the potatoes grow.',
            'An arched frame holds them together and stands for openness, trust and a family that works side by side.',
          ],
          media: {
            type: 'image',
            src: langfelderBusinessCard,
            alt: 'Business card with the Langfelder logo: the chapel, waves and fields inside an arched frame.',
            width: 1200,
            height: 900,
          },
        },
        {
          label: 'Varieties',
          heading: 'Regional. Organic. Fresh from the field.',
          paragraphs: [
            'The potatoes got their own product photos that show their quality and freshness. The arch from the logo returns behind each variety and ties the site to the brand.',
            'Each variety lists how it cooks and which dishes it suits, from salads to mash and chips.',
          ],
          media: {
            type: 'browser',
            screen: { src: langfelderVarieties, ...DESKTOP_SCREEN },
            alt: 'Varieties section: Ditta potatoes on a wooden board in front of a yellow arch, marked as the most popular variety.',
          },
        },
        {
          label: 'Concept and build',
          heading: 'From Figma prototype to React.',
          paragraphs: [
            'I planned the site in Figma with wireframes and prototypes, then built it with React and Tailwind CSS.',
            'The focus was a clear page structure that works on every screen size, and an atmosphere that reflects the family farm and its region.',
          ],
          media: {
            type: 'phones',
            screens: [
              { src: langfelderMobileHome, ...MOBILE_SCREEN },
              { src: langfelderMobileVarieties, ...MOBILE_SCREEN },
            ],
            alt: 'The site on two phones: the home page with its headline, and the Agria variety with its matching dishes highlighted.',
          },
        },
      ],
      outcome: [
        { label: 'Shipped', value: 'Live at langfelder-biokartoffel.at' },
        {
          label: 'Result',
          value:
            'Since the launch, enquiries come not only from the region but from several Austrian states.',
        },
        { label: 'Delivered', value: 'Logo, colour and type concept, photography, website' },
        { label: 'Worked with', value: 'The Semper family' },
      ],
      liveUrl: 'https://langfelder-biokartoffel.at',
    },
  },
  {
    // TODO(content): sample project from the sketch
    slug: 'northwind-studio',
    title: 'Northwind Studio',
    category: 'web',
    year: 2026,
    summary: 'Website for an architecture office. Structure, design and Webflow build.',
    media: { type: 'mock', kind: 'web', loopDuration: '0:12' },
    caseStudy: createPlaceholderCaseStudy({ type: 'mock', kind: 'web' }),
  },
  {
    // TODO(content): sample project from the sketch
    slug: 'tandem',
    title: 'Tandem',
    category: 'product',
    year: 2025,
    summary: 'Shared calendar for small teams. Redesign of scheduling on mobile.',
    media: { type: 'mock', kind: 'mobile', loopDuration: '0:12' },
    caseStudy: createPlaceholderCaseStudy({ type: 'mock', kind: 'mobile' }),
  },
  {
    // TODO(content): sample project from the sketch
    slug: 'halo',
    title: 'Halo',
    category: 'product',
    year: 2025,
    summary: 'Design system for a health startup. Tokens, components, documentation.',
    media: { type: 'mock', kind: 'app', loopDuration: '0:12' },
    caseStudy: createPlaceholderCaseStudy({ type: 'mock', kind: 'app' }),
  },
  {
    // TODO(content): sample project from the sketch
    slug: 'kiln',
    title: 'Kiln',
    category: 'web',
    year: 2024,
    summary: 'Online shop for a ceramics studio. Product pages and checkout.',
    media: { type: 'mock', kind: 'web', loopDuration: '0:12' },
    caseStudy: createPlaceholderCaseStudy({ type: 'mock', kind: 'web' }),
  },
  {
    // TODO(content): sample project from the sketch
    slug: 'fieldnotes',
    title: 'Fieldnotes',
    category: 'experiment',
    year: 2024,
    summary: 'Reading app concept. Motion studies for page turns and highlights.',
    media: { type: 'mock', kind: 'mobile', loopDuration: '0:12' },
    caseStudy: createPlaceholderCaseStudy({ type: 'mock', kind: 'mobile' }),
  },
];
