import { Link } from 'react-router';
import { classNames } from '@/utils/classNames';

export type MonogramSize = 'sm' | 'md';

const BASE_CLASSES =
  'flex flex-none items-center justify-center rounded-md bg-on-shell font-mono font-medium tracking-wide text-shell no-underline shadow-lip-sm shadow-on-shell-muted';

const SIZE_CLASSES: Record<MonogramSize, string> = {
  sm: 'size-8 text-caption',
  md: 'size-10 text-small',
};

export type MonogramProps = {
  initials: string;
  size: MonogramSize;
} & ({ to: string; label: string } | { to?: never; label?: never });

/** The owner's initials on a light tile. Optionally a link, e.g. home in the sidebar. */
export function Monogram({ initials, size, to, label }: MonogramProps) {
  const classes = classNames(BASE_CLASSES, SIZE_CLASSES[size]);

  if (to !== undefined) {
    return (
      <Link to={to} aria-label={label} className={classNames(classes, 'hover:text-shell')}>
        {initials}
      </Link>
    );
  }

  return <span className={classes}>{initials}</span>;
}
