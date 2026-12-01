import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Link } from 'react-router';
import { classNames } from '@/utils/classNames';

export type ButtonVariant = 'dark' | 'light' | 'line';
/** `touch`: taller with larger text on phones, the default size from the desktop breakpoint. */
export type ButtonSize = 'default' | 'icon' | 'touch';

const BASE_CLASSES =
  'inline-flex cursor-pointer items-center justify-center rounded-md font-mono font-medium tracking-wide uppercase no-underline shadow-lip transition duration-120 ease-out hover:brightness-108 active:translate-y-0.75 active:shadow-lip-pressed';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  dark: 'border-0 bg-shell-raised text-card shadow-shell-edge',
  light: 'border-0 bg-on-shell text-shell shadow-on-shell-muted',
  line: 'border border-border bg-card text-ink shadow-border',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  default: 'min-h-11 px-4.5 text-caption',
  icon: 'h-11 w-10 p-0 text-caption',
  touch: 'min-h-14 px-4.5 text-body desktop:min-h-11 desktop:text-caption',
};

type ButtonOwnProps = {
  variant: ButtonVariant;
  size?: ButtonSize;
  /** Layout classes from the parent, e.g. `w-full`. */
  className?: string;
  children: ReactNode;
};

type NativeButtonProps = Omit<ComponentPropsWithoutRef<'button'>, 'className' | 'children'>;
type NativeAnchorProps = Omit<ComponentPropsWithoutRef<'a'>, 'className' | 'children' | 'href'>;

/** Renders a `button`, an internal router link (`to`) or an external link (`href`). */
export type ButtonProps = ButtonOwnProps &
  (
    | ({ to?: never; href?: never } & NativeButtonProps)
    | ({ to: string; href?: never } & NativeAnchorProps)
    | ({ href: string; to?: never } & NativeAnchorProps)
  );

export function Button(props: ButtonProps) {
  const classes = classNames(
    BASE_CLASSES,
    VARIANT_CLASSES[props.variant],
    SIZE_CLASSES[props.size ?? 'default'],
    props.className,
  );

  if (props.to !== undefined) {
    const { variant, size, className, to, children, ...anchorProps } = props;
    return (
      <Link to={to} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  if (props.href !== undefined) {
    const { variant, size, className, href, children, ...anchorProps } = props;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { variant, size, className, children, type = 'button', ...buttonProps } = props;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
