import type { ReactNode } from 'react';

export type SectionHeadingLevel = 'h1' | 'h2';

export type SectionHeadingProps = {
  as: SectionHeadingLevel;
  children: ReactNode;
};

/** Large page or section heading (36/40, semibold). The level is chosen by the page outline. */
export function SectionHeading({ as: Element, children }: SectionHeadingProps) {
  return <Element className="m-0 font-heading text-display">{children}</Element>;
}
