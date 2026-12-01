import type { ReactNode } from 'react';
import { classNames } from '@/utils/classNames';

export type MonoCaptionElement = 'span' | 'p';

export type MonoCaptionProps = {
  as?: MonoCaptionElement;
  children: ReactNode;
  /** Layout or colour overrides from the parent. */
  className?: string;
};

/** Small mono text for numbers, dates and metadata, e.g. "01", "Product | 2026". */
export function MonoCaption({ as: Element = 'span', children, className }: MonoCaptionProps) {
  return (
    <Element className={classNames('m-0 font-mono text-caption text-subtle', className)}>
      {children}
    </Element>
  );
}
