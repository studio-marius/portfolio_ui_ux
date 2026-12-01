import type { MockKind } from '@/types/media';

export type SkillGroupId = 'toolkit' | 'education' | 'courses';

/**
 * `topic`: the lead cell is the topic name in medium weight (Toolkit).
 * `timeline`: the lead cell is a date in mono and the main cell is the title (Education, Courses).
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
  trailing: string;
  preview: SkillPreview;
};

export type SkillGroup = {
  id: SkillGroupId;
  title: string;
  /** Noun for the derived count in the table header, e.g. "5 areas". */
  unit: { singular: string; plural: string };
  layout: SkillRowLayout;
  rows: SkillRow[];
};
