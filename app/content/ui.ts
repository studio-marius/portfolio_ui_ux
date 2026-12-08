/*
 * Interface copy: headings, labels, button texts, ARIA labels and page meta texts.
 * Counts and numbers are passed in, never written here.
 */
import { SITE_OWNER } from '@/content/site';

export const UI = {
  skipLink: 'Skip to content',
  /** Read by screen readers after links that open in a new tab. */
  newTabHint: '(opens in a new tab)',

  meta: {
    homeTitle: `${SITE_OWNER.name} | ${SITE_OWNER.jobTitle}`,
    homeDescription: `${SITE_OWNER.name}, ${SITE_OWNER.jobTitle} in ${SITE_OWNER.location}. Selected projects, skills and contact.`,
    projectTitle: (projectTitle: string) => `${projectTitle} | ${SITE_OWNER.name}`,
    notFoundTitle: `Page not found | ${SITE_OWNER.name}`,
    notFoundDescription: 'This page does not exist.',
    shareImageAlt: 'The Langfelder Bio Erdäpfel website on a laptop, resting on a concrete block.',
  },

  home: {
    /** Visually hidden page heading, so the home page has one h1. */
    pageHeading: `${SITE_OWNER.name}, ${SITE_OWNER.jobTitle}`,
  },

  projects: {
    heading: 'Projects',
    filterLabel: 'Filter projects',
    allLabel: 'All',
    showingCount: (visible: number, total: number) => `Showing ${visible} of ${total}`,
    loadMore: (count: number) => `Load ${count} more`,
  },

  skills: {
    heading: 'Skills',
    intro: 'Work, education, courses and toolkit.',
  },

  media: {
    loopLabel: (duration: string) => `Loop ${duration}`,
    playingLabel: 'Playing',
    comingSoonLabel: 'Coming soon',
  },

  cursor: {
    viewLabel: 'View',
  },

  sidebar: {
    navLabel: 'Main',
    homeLabel: `${SITE_OWNER.name}, home`,
    toggleLabel: 'Toggle sidebar',
    openMenuLabel: 'Open menu',
    closeMenuLabel: 'Close menu',
    expandLabel: (itemLabel: string) => `Expand ${itemLabel}`,
    collapseLabel: (itemLabel: string) => `Collapse ${itemLabel}`,
    projectsLabel: 'Projects',
    skillsLabel: 'Skills',
    contactLabel: 'Contact',
    contactButton: 'Get in touch',
  },

  contactSheet: {
    dialogLabel: 'Contact',
    closeLabel: 'Close',
    backLabel: 'Back to the card',
    flipButton: 'Write to me',
  },

  project: {
    breadcrumbLabel: 'Breadcrumb',
    achievementsTitle: 'Achieved',
    breadcrumbRoot: 'Projects',
    position: (number: string, total: string) => `${number} of ${total}`,
    nextLabel: (title: string) => `Next: ${title}`,
    metaYear: 'Year',
    metaRole: 'Role',
    metaScope: 'Scope',
    metaTools: 'Tools',
    problem: 'Problem',
    solution: 'Solution',
    considered: 'Considered',
    chosen: 'Chosen',
    why: 'Why',
    outcome: 'Outcome',
    visitLiveSite: 'Visit live site',
    backToProjects: 'Back to projects',
    nextProjects: 'Next project',
  },

  notFound: {
    heading: 'Page not found',
    text: 'This page does not exist or has moved.',
    backHome: 'Back to the home page',
  },
} as const;
