import type { ReactNode } from 'react';
import { classNames } from '@/utils/classNames';

export type RailTooltipTone = 'home' | 'projects' | 'skills' | 'contact';

/** Background of the label and its pointer. Sections use light tints of their colours. */
const TONE_BACKGROUND_CLASSES: Record<RailTooltipTone, string> = {
  home: 'bg-shell',
  projects: 'bg-tint-projects',
  skills: 'bg-tint-skills',
  contact: 'bg-tint-contact',
};

/** Home is dark like the shell (and the toolbox cursor), so its text is light. */
const TONE_TEXT_CLASSES: Record<RailTooltipTone, string> = {
  home: 'text-card',
  projects: 'text-ink',
  skills: 'text-ink',
  contact: 'text-ink',
};

export type RailTooltipProps = {
  /** One word, shown beside the item. Decorative: the item itself must carry an accessible name. */
  label: string;
  tone: RailTooltipTone;
  children: ReactNode;
};

/**
 * Wraps an item of the collapsed sidebar and shows its name to the right of it
 * on hover and keyboard focus. Desktop only, where the rail exists.
 */
export function RailTooltip({ label, tone, children }: RailTooltipProps) {
  return (
    // A fixed width, so every tooltip in the rail starts at the same distance from the edge.
    <span className="group/tooltip relative flex items-center justify-center desktop:w-10">
      {children}
      <span
        aria-hidden="true"
        className={classNames(
          'pointer-events-none absolute top-1/2 left-full z-10 ml-3 hidden origin-left -translate-x-1 -translate-y-1/2 scale-95 rounded-sm px-2 py-1 text-caption font-medium whitespace-nowrap opacity-0 shadow-lift transition duration-200 ease-spring desktop:block',
          'group-hover/tooltip:translate-x-0 group-hover/tooltip:scale-100 group-hover/tooltip:opacity-100',
          'group-has-focus-visible/tooltip:translate-x-0 group-has-focus-visible/tooltip:scale-100 group-has-focus-visible/tooltip:opacity-100',
          TONE_BACKGROUND_CLASSES[tone],
          TONE_TEXT_CLASSES[tone],
        )}
      >
        {/* The pointer: a small square turned on its corner, half under the label. */}
        <span
          className={classNames(
            'absolute top-1/2 -left-1 size-2.5 -translate-y-1/2 rotate-45',
            TONE_BACKGROUND_CLASSES[tone],
          )}
        />
        {label}
      </span>
    </span>
  );
}
