import { classNames } from '@/utils/classNames';

export type SectionTabTone = 'projects' | 'skills' | 'contact';

/**
 * `heading-row`: next to a heading that sits in a 48px row (Projects).
 * `top`: next to a heading at the top of a section.
 * `bottom`: aligned with the bottom of a page header.
 */
export type SectionTabPlacement = 'heading-row' | 'top' | 'bottom';

const TONE_CLASSES: Record<SectionTabTone, string> = {
  projects: 'bg-marker-projects',
  skills: 'bg-marker-skills',
  contact: 'bg-marker-contact',
};

const PLACEMENT_CLASSES: Record<SectionTabPlacement, string> = {
  'heading-row': '-top-0.75',
  top: '-top-1.75',
  bottom: '-bottom-1.75',
};

export type SectionTabProps = {
  tone: SectionTabTone;
  placement: SectionTabPlacement;
};

/** Coloured marker on the paper's left edge beside a section. Desktop only. */
export function SectionTab({ tone, placement }: SectionTabProps) {
  return (
    <span
      aria-hidden="true"
      className={classNames(
        'pointer-events-none absolute left-gutter hidden h-13.5 w-4 rounded-r-sm desktop:block',
        TONE_CLASSES[tone],
        PLACEMENT_CLASSES[placement],
      )}
    />
  );
}
