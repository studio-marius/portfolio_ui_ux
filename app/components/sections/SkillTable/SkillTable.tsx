import { DataRow } from '@/components/ui/DataRow';
import { Icon } from '@/components/ui/Icon';
import { MonoCaption } from '@/components/ui/MonoCaption';
import { RichText } from '@/components/ui/RichText';
import { StretchedLink } from '@/components/ui/StretchedLink';
import { TableHeader } from '@/components/ui/TableHeader';
import type { SkillGroup, SkillRow } from '@/types/skills';
import { formatCount } from '@/utils/format';
import { getSkillLinkTarget, type SkillLinkTarget } from '@/utils/skillLinks';

function renderLead(row: SkillRow, layout: SkillGroup['layout']) {
  return layout === 'topic' ? (
    <span className="font-medium">{row.lead}</span>
  ) : (
    <MonoCaption>{row.lead}</MonoCaption>
  );
}

function renderMain(
  row: SkillRow,
  layout: SkillGroup['layout'],
  target: SkillLinkTarget | undefined,
) {
  if (layout === 'topic') return <span className="text-muted">{row.main}</span>;

  const title = (
    <span className="font-medium">
      {target ? (
        // The title is the link's name; its click area covers the whole row.
        <StretchedLink href={target.href} isExternal={target.isExternal}>
          {row.main}
        </StretchedLink>
      ) : (
        row.main
      )}
    </span>
  );
  if (row.description === undefined) return title;

  return (
    <span className="flex flex-col gap-1">
      {title}
      <span className="max-w-120 text-small text-muted">{row.description}</span>
    </span>
  );
}

function renderTrailing(row: SkillRow, target: SkillLinkTarget | undefined) {
  if (row.trailing === undefined && !target) return undefined;

  return (
    // From the desktop breakpoint long text wraps right-aligned, also on its own line.
    <MonoCaption className="flex items-center gap-2 desktop:ml-auto desktop:justify-end desktop:text-right">
      {row.trailing !== undefined && (
        <span>
          <RichText content={row.trailing} />
        </span>
      )}
      {target && (
        // Marks the row as a link; darkens and nudges while the row is hovered or focused.
        <Icon
          name={target.isExternal ? 'arrowUpRight' : 'arrowRight'}
          size={14}
          className="flex-none text-subtle transition duration-120 ease-out group-focus-within/row:text-ink group-hover/row:translate-x-0.5 group-hover/row:text-ink"
        />
      )}
    </MonoCaption>
  );
}

export type SkillTableProps = {
  group: SkillGroup;
  /** Index of the first row across all tables, used to look up its hover preview. */
  firstRowIndex: number;
};

/** One skill group: tinted header with a derived count, then its rows. */
export function SkillTable({ group, firstRowIndex }: SkillTableProps) {
  return (
    <section id={group.id} className="flex scroll-mt-22 flex-col desktop:scroll-mt-9.25">
      <TableHeader title={group.title} countLabel={formatCount(group.rows.length, group.unit)} />
      <div className="border-b border-border-soft">
        {group.rows.map((row, index) => {
          const target = row.link ? getSkillLinkTarget(row.link) : undefined;
          const hasTooltip = row.preview !== undefined || row.link !== undefined;
          return (
            <DataRow
              key={row.main}
              variant="table"
              // Only rows with something to preview take part in the hover tooltip.
              dataIndex={hasTooltip ? firstRowIndex + index : undefined}
              lead={renderLead(row, group.layout)}
              main={renderMain(row, group.layout, target)}
              trailing={renderTrailing(row, target)}
            />
          );
        })}
      </div>
    </section>
  );
}
