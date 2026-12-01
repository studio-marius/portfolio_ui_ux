import type { RichText } from '@/types/link';
import type { MockKind } from '@/types/media';

export type SkillGroupId = 'toolkit' | 'work' | 'education' | 'courses';

/**
 * `topic`: the lead cell is the topic name in medium weight (Toolkit).
 * `timeline`: the lead cell is a date in mono and the main cell is the title (Work, Education, Courses).
 */
export type SkillRowLayout = 'topic' | 'timeline';

export type SkillPreview = {
  title: string;
  source: string;
  mediaKind: MockKind;
};

export type SkillRow = {
  lead: string;
  main: string;
  /** Plain text, or segments where some parts are links, e.g. ['from ', { text, href }]. */
  trailing: RichText;
  /** Example card shown while hovering the row. Rows without it show nothing. */
  preview?: SkillPreview;
};

export type SkillGroup = {
  id: SkillGroupId;
  title: string;
  /** Noun for the derived count in the table header, e.g. "5 areas". */
  unit: { singular: string; plural: string };
  layout: SkillRowLayout;
  rows: SkillRow[];
};
