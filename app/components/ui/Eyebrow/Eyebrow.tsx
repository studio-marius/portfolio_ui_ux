import type { ReactNode } from 'react';
import { classNames } from '@/utils/classNames';

/** `h2` for labels that head a page section, e.g. "Outcome" or "Next project". */
export type EyebrowElement = 'span' | 'p' | 'dt' | 'h2';

/** `paper`: on the light panel. `shell`: on dark surfaces like the business card. */
export type EyebrowTone = 'paper' | 'shell';

const TONE_CLASSES: Record<EyebrowTone, string> = {
  paper: 'text-muted',
  shell: 'text-on-shell-subtle',
};

export type EyebrowProps = {
  as?: EyebrowElement;
  tone?: EyebrowTone;
  children: ReactNode;
  /** Spacing classes from the parent. */
  className?: string;
};

/** Small uppercase mono label, e.g. "Problem", "01 | Access model", "Year". */
export function Eyebrow({
  as: Element = 'span',
  tone = 'paper',
  children,
  className,
}: EyebrowProps) {
  return (
    <Element
      className={classNames(
        'm-0 font-mono text-label font-medium tracking-label uppercase',
        TONE_CLASSES[tone],
        className,
      )}
    >
      {children}
    </Element>
  );
}
