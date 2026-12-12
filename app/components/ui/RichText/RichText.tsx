import { Fragment } from 'react';
import { HighlightText } from '@/components/ui/HighlightText';
import { UI } from '@/content/ui';
import type { InlineHighlight, InlineLink, RichText as RichTextContent } from '@/types/link';

/** Each further highlight in the same text starts this much later, so they draw one by one. */
const HIGHLIGHT_STAGGER_MS = 600;

function isHighlight(segment: InlineLink | InlineHighlight): segment is InlineHighlight {
  return 'highlight' in segment;
}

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
 * Renders plain text, or text with inline links such as "from Josh W. Comeau" and highlighted
 * phrases. Links take their font and colour from the surrounding text and darken on hover.
 */
export function RichText({ content }: RichTextProps) {
  if (typeof content === 'string') return content;

  let highlightCount = 0;
  return content.map((segment, index) => {
    if (typeof segment === 'string') return <Fragment key={index}>{segment}</Fragment>;
    if (!isHighlight(segment)) return <TextLink key={index} link={segment} />;

    const delay = highlightCount * HIGHLIGHT_STAGGER_MS;
    highlightCount += 1;
    return (
      <HighlightText key={index} tone={segment.tone} delay={delay}>
        {segment.highlight}
      </HighlightText>
    );
  });
}
