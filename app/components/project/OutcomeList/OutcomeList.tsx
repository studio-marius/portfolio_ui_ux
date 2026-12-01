import { DataRow } from '@/components/ui/DataRow';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MonoCaption } from '@/components/ui/MonoCaption';
import { UI } from '@/content/ui';
import type { OutcomeRow } from '@/types/project';

export type OutcomeListProps = {
  rows: OutcomeRow[];
};

/** "Outcome" heading and its labelled rows. */
export function OutcomeList({ rows }: OutcomeListProps) {
  return (
    <section className="flex flex-col border-t border-border-soft pt-10">
      <Eyebrow as="h2" className="pb-4">
        {UI.project.outcome}
      </Eyebrow>
      <div className="border-b border-border-soft">
        {rows.map((row) => (
          <DataRow
            key={row.label}
            variant="list"
            lead={<MonoCaption>{row.label}</MonoCaption>}
            main={<span>{row.value}</span>}
          />
        ))}
      </div>
    </section>
  );
}
