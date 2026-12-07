import type { RichText } from '@/types/link';
import type { ImageAsset, MockKind } from '@/types/media';

export type SkillGroupId = 'work' | 'education' | 'courses';

/**
 * `topic`: the lead cell is the topic name in medium weight (Toolkit).
 * `timeline`: the lead cell is a date in mono and the main cell is the title (Work, Education, Courses).
 */
export type SkillRowLayout = 'topic' | 'timeline';

/** Example card for a toolkit row: placeholder media plus "title | source". */
export type SkillPreview = {
  title: string;
  source: string;
  mediaKind: MockKind;
};

/** Screenshot of a linked page, shown in the tooltip with the title and the derived domain. */
export type LinkPreview = {
  title: string;
  /** Imported image from app/assets/skills. */
  image: ImageAsset;
};

/**
 * Where a row leads. The whole row becomes the link.
 * `external`: another site, opens in a new tab, the tooltip shows a screenshot.
 * `project`: a project on this site by slug, the tooltip shows that project's media.
 */
export type SkillRowLink =
  { kind: 'external'; href: string; preview: LinkPreview } | { kind: 'project'; slug: string };

export type SkillRow = {
  lead: string;
  main: string;
  /**
   * Right-hand column. Plain text, or segments where some parts are links,
   * e.g. ['from ', { text, href }]. Left out, the row has no right-hand column (Toolkit).
   */
  trailing?: RichText;
  /** What came out of it, under the title: what improved or was achieved, not the tasks. */
  description?: string;
  /** Example card shown while hovering the row (toolkit rows). */
  preview?: SkillPreview;
  /** Makes the row a link and shows a preview of the target while hovering. */
  link?: SkillRowLink;
};

export type SkillGroup = {
  id: SkillGroupId;
  title: string;
  /** Noun for the derived count in the table header, e.g. "5 areas". */
  unit: { singular: string; plural: string };
  layout: SkillRowLayout;
  rows: SkillRow[];
};
