import { DataRow } from '@/components/ui/DataRow';
import { MonoCaption } from '@/components/ui/MonoCaption';
import { RichText } from '@/components/ui/RichText';
import { TableHeader } from '@/components/ui/TableHeader';
import type { SkillGroup, SkillRow } from '@/types/skills';
import { formatCount } from '@/utils/format';

function renderLead(row: SkillRow, layout: SkillGroup['layout']) {
  return layout === 'topic' ? (
    <span className="font-medium">{row.lead}</span>
  ) : (
    <MonoCaption>{row.lead}</MonoCaption>
  );
}

function renderMain(row: SkillRow, layout: SkillGroup['layout']) {
  return layout === 'topic' ? (
    <span className="text-muted">{row.main}</span>
  ) : (
    <span className="font-medium">{row.main}</span>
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
        {group.rows.map((row, index) => (
          <DataRow
            key={row.main}
            variant="table"
            // Only rows with an example card take part in the hover preview.
            dataIndex={row.preview ? firstRowIndex + index : undefined}
            lead={renderLead(row, group.layout)}
            main={renderMain(row, group.layout)}
            trailing={
              // From the desktop breakpoint long text wraps right-aligned, also on its own line.
              <MonoCaption className="desktop:ml-auto desktop:text-right">
                <RichText content={row.trailing} />
              </MonoCaption>
            }
          />
        ))}
      </div>
    </section>
  );
}
