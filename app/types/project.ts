import type { ProjectMedia } from '@/types/media';

export type ProjectCategory = 'product' | 'web' | 'experiment';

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

export type CaseStudy = {
  intro: string;
  heroMedia: ProjectMedia;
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
};
