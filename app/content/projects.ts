/*
 * All projects, in display order. The order sets the project numbers (01, 02, ...),
 * the "Next" links and the sidebar tree.
 * Adding a project only needs a new entry here plus its media files.
 *
 * This file is also imported by react-router.config.ts (to list the pages to prerender),
 * so it must only import types.
 */
import type { CaseStudy, Project, ProjectCategoryInfo } from '@/types/project';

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
    media: { type: 'wire', kind: 'hero' },
    caseStudy: {
      intro:
        'One shop for private and professional customers of a diagnostics manufacturer, where only verified professionals can order professional products.',
      heroMedia: { type: 'wire', kind: 'hero' },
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
          media: { type: 'wire', kind: 'flow' },
        },
        {
          label: 'States',
          heading: 'Every state has its own message.',
          paragraphs: [
            'A guest is led to the login. A logged-in customer without professional access is told what is missing. During the review the customer sees that the check is running and what still works in the meantime.',
            'The notice sits where the order button would be, and never looks like one.',
          ],
          media: { type: 'wire', kind: 'notice' },
        },
        {
          label: 'Shop structure',
          heading: 'Four shops, one account.',
          paragraphs: [
            'Home tests, tests for practices and pharmacies, components and reagents, and products for resellers each have their own shop with its own overview.',
            'Prices are visible to everyone. That was a deliberate change, because hidden prices made the shop feel closed.',
          ],
          media: { type: 'wire', kind: 'shop' },
        },
        {
          label: 'Prototypes',
          heading: 'Decided in Figma, not in code.',
          paragraphs: [
            'Registration, login, account and checkout were designed with every state, hover and error message before development started.',
            'The verification flow went through several clickable variants that were tested together with VELLAP.',
          ],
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
