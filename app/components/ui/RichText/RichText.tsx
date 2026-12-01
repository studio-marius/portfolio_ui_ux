import { Fragment } from 'react';
import { UI } from '@/content/ui';
import type { InlineLink, RichText as RichTextContent } from '@/types/link';

/** Links to other sites open in a new tab. */
function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

function TextLink({ link }: { link: InlineLink }) {
  const external = isExternal(link.href);
  return (
    <a
      href={link.href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="text-inherit underline underline-offset-2 transition-colors duration-120 ease-out hover:text-ink"
    >
      {link.text}
      {external && <span className="sr-only"> {UI.newTabHint}</span>}
    </a>
  );
}

export type RichTextProps = {
  content: RichTextContent;
};

/**
 * Renders plain text, or text with inline links such as "from Josh W. Comeau".
 * Links take their font and colour from the surrounding text and darken on hover.
 */
export function RichText({ content }: RichTextProps) {
  if (typeof content === 'string') return content;

  return content.map((segment, index) => (
    <Fragment key={index}>
      {typeof segment === 'string' ? segment : <TextLink link={segment} />}
    </Fragment>
  ));
}
