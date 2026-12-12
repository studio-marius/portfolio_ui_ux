import { useRef, type ReactNode } from 'react';
import { useHasBeenInView } from '@/hooks/useHasBeenInView';
import type { HighlightTone } from '@/types/link';
import { classNames } from '@/utils/classNames';

/** A flat gradient of one tint: the mark is a background image so it can grow in width. */
const TONE_CLASSES: Record<HighlightTone, string> = {
  projects: 'from-highlight-projects to-highlight-projects',
  skills: 'from-highlight-skills to-highlight-skills',
  contact: 'from-highlight-contact to-highlight-contact',
};

export type HighlightTextProps = {
  tone: HighlightTone;
  /** Wait before the mark starts drawing, in milliseconds. */
  delay?: number;
  children: ReactNode;
};

/**
 * Marks a phrase like a highlighter: once a quarter of it has scrolled into view, a band in a
 * light section tint draws across it and stays. The padding is taken back with a negative
 * margin, so the text around it does not move.
 */
export function HighlightText({ tone, delay = 0, children }: HighlightTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useHasBeenInView(ref);

  return (
    <span
      ref={ref}
      data-view={isInView ? 'in' : 'out'}
      className={classNames(
        '-mx-0.5 highlight-mark rounded-xs bg-linear-to-r px-0.5',
        TONE_CLASSES[tone],
      )}
      // The delay comes from the text's order, so it is set per element.
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </span>
  );
}
