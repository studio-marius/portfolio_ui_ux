import type { ReactNode } from 'react';
import { classNames } from '@/utils/classNames';

/**
 * `table`: skill tables. The first row has no top rule because the table header sits above it.
 * `list`: the outcome list on project pages. Slightly narrower lead column, more row gap.
 */
export type DataRowVariant = 'table' | 'list';

const ROW_CLASSES = 'relative flex flex-wrap gap-x-6 border-t border-border-soft py-4';

/*
 * Only table rows react to hover (they show a preview or link somewhere). The highlight sits
 * behind the cells (isolate + -z-10), so the cells need no positioning of their own. That lets a
 * link in a cell stretch its click area over the whole row. List rows are plain text.
 */
const VARIANT_CLASSES: Record<DataRowVariant, string> = {
  table:
    'group/row isolate gap-y-1 first:border-t-transparent before:absolute before:inset-y-0 before:-inset-x-3 before:-z-10 before:rounded-md before:transition before:duration-120 before:ease-out hover:before:bg-surface',
  list: 'gap-y-2',
};

const LEAD_CLASSES: Record<DataRowVariant, string> = {
  table: 'flex-none basis-54',
  list: 'flex-none basis-50',
};

export type DataRowProps = {
  variant: DataRowVariant;
  lead: ReactNode;
  main: ReactNode;
  trailing?: ReactNode;
  /** Index read by the hover preview (rendered as `data-row-index`). */
  dataIndex?: number;
};

/** One row of a two- or three-column list. Table rows get a soft hover highlight. */
export function DataRow({ variant, lead, main, trailing, dataIndex }: DataRowProps) {
  return (
    <div className={classNames(ROW_CLASSES, VARIANT_CLASSES[variant])} data-row-index={dataIndex}>
      {/* The cells are flex containers, so each child keeps its own line height. */}
      <span className={classNames('flex', LEAD_CLASSES[variant])}>{lead}</span>
      <span className="flex shrink grow basis-80">{main}</span>
      {trailing}
    </div>
  );
}
