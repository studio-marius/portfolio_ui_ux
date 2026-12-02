import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { UI } from '@/content/ui';

/*
 * The link's invisible ::after layer covers its nearest positioned ancestor (e.g. a DataRow),
 * so the whole row is clickable while the link text stays the accessible name.
 * The focus outline is drawn around that layer, so keyboard focus outlines the whole row.
 */
const STRETCHED_CLASSES =
  'text-inherit no-underline after:absolute after:inset-y-0 after:-inset-x-3 after:rounded-md focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ink';

export type StretchedLinkProps = {
  /** An app path (router link, same tab) or a full URL (new tab). */
  href: string;
  isExternal: boolean;
  children: ReactNode;
};

/** A link whose click area stretches over its positioned container. */
export function StretchedLink({ href, isExternal, children }: StretchedLinkProps) {
  if (!isExternal) {
    return (
      <Link to={href} className={STRETCHED_CLASSES}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={STRETCHED_CLASSES}>
      {children}
      <span className="sr-only"> {UI.newTabHint}</span>
    </a>
  );
}
