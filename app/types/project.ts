import type { ProjectMedia } from '@/types/media';

export type ProjectCategory = 'product' | 'web' | 'graphic' | 'experiment';

/** The project grid shows all projects or one category. */
export type ProjectFilter = 'all' | ProjectCategory;

export type ProjectCategoryInfo = {
  id: ProjectCategory;
  /** Used on cards and in breadcrumbs, e.g. "Experiment | 2024". */
  label: string;
  /** Used on filter chips and in the sidebar, e.g. "Experiments". */
  pluralLabel: string;
};

export type Decision = {
  considered: string;
  chosen: string;
  why: string;
};

export type CaseStudySection = {
  /** Short label shown after the derived number, e.g. "01 | Access model". */
  label: string;
  heading: string;
  paragraphs: string[];
  decision?: Decision;
  media: ProjectMedia;
};

export type OutcomeRow = {
  label: string;
  value: string;
};

/** One line on the achievements note. The object form sets the line in bold. */
export type Achievement = string | { text: string; isEmphasized: true };

export type CaseStudy = {
  intro: string;
  heroMedia: ProjectMedia;
  /** What the project achieved, a few short lines on the note over the hero image. */
  achievements: Achievement[];
  roles: string[];
  scope: string[];
  tools: string[];
  problem: string;
  solution: string;
  sections: CaseStudySection[];
  outcome: OutcomeRow[];
  /** Shows the "Visit live site" button when set. */
  liveUrl?: string;
};

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  year: number;
  summary: string;
  media: ProjectMedia;
  /** Projects without a case study get no detail page and their card is not a link. */
  caseStudy?: CaseStudy;
  /** `coming-soon`: shown with a "Coming soon" badge on its card. */
  status?: 'coming-soon';
};
