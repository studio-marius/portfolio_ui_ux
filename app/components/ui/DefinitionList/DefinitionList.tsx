import { Fragment } from 'react';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { UI } from '@/content/ui';
import type { ExternalLink } from '@/types/link';
import { classNames } from '@/utils/classNames';

export type DefinitionListItem = {
  term: string;
  description: string;
  /** Optional link after the description. Opens in a new tab. */
  link?: ExternalLink;
  isEmphasized?: boolean;
};

/** `relaxed`: the About facts. `compact`: decisions inside a case study section. */
export type DefinitionListSpacing = 'relaxed' | 'compact';

const SPACING_CLASSES: Record<DefinitionListSpacing, string> = {
  relaxed: 'gap-x-6 gap-y-2.5',
  compact: 'gap-x-4 gap-y-2',
};

export type DefinitionListProps = {
  items: DefinitionListItem[];
  spacing: DefinitionListSpacing;
  /** Spacing or rule classes from the parent. */
  className?: string;
};

/** Two-column list with mono labels on the left, e.g. "Currently" or "Considered". */
export function DefinitionList({ items, spacing, className }: DefinitionListProps) {
  return (
    <dl
      className={classNames('m-0 grid grid-cols-definition', SPACING_CLASSES[spacing], className)}
    >
      {items.map((item) => (
        <Fragment key={item.term}>
          <Eyebrow as="dt" className="pt-0.75">
            {item.term}
          </Eyebrow>
          <dd className={classNames('m-0', item.isEmphasized && 'font-medium')}>
            {item.description}
            {item.link && (
              <>
                {' '}
                <a
                  href={item.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline"
                >
                  {item.link.label}
                  <span className="sr-only"> {UI.newTabHint}</span>
                </a>
              </>
            )}
          </dd>
        </Fragment>
      ))}
    </dl>
  );
}
