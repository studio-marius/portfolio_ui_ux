import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { classNames } from '@/utils/classNames';

const OUTER_CLASSES = 'rounded-2xl border border-border-soft bg-surface p-1.5';
/* flex-1: fills the outer frame when it is stretched, e.g. by a neighbouring card. */
const INNER_CLASSES =
  'block flex-1 rounded-card border border-b-2 border-border bg-card p-1 text-ink no-underline';

/*
 * group/card: every hoverable frame. Wireframe media animate on it.
 * group/link: only linked cards. Mock windows, media badges and images react to it.
 */
const LINK_CLASSES =
  'group/card group/link transition-card hover:-translate-y-0.5 hover:border-border-hover hover:text-ink hover:shadow-lift active:translate-y-px active:shadow-none pointer-fine:cursor-none pointer-fine:**:cursor-none';
const HOVERABLE_CLASSES =
  'group/card transition-card hover:-translate-y-0.5 hover:border-border-hover hover:shadow-lift';

type CardFrameBaseProps = {
  children: ReactNode;
  /** Layout classes for the outer frame, e.g. flex sizing in a grid. */
  className?: string;
};

/**
 * `link`: the whole card is a link, lifts on hover and shows the "View" cursor.
 * `hoverable`: lifts on hover and animates its media, but is not interactive.
 * `static`: no hover effect.
 */
export type CardFrameProps = CardFrameBaseProps &
  ({ variant: 'link'; to: string } | { variant: 'hoverable' | 'static'; to?: never });

/** The double-bordered card used for projects, media and the portrait. */
export function CardFrame({ children, className, ...props }: CardFrameProps) {
  return (
    <div className={classNames(OUTER_CLASSES, className)}>
      {props.variant === 'link' ? (
        <Link to={props.to} data-cursor="view" className={classNames(INNER_CLASSES, LINK_CLASSES)}>
          {children}
        </Link>
      ) : (
        <div
          className={classNames(INNER_CLASSES, props.variant === 'hoverable' && HOVERABLE_CLASSES)}
        >
          {children}
        </div>
      )}
    </div>
  );
}
