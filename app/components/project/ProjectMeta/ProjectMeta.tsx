import { Eyebrow } from '@/components/ui/Eyebrow';
import { UI } from '@/content/ui';
import type { CaseStudy } from '@/types/project';

export type ProjectMetaProps = {
  year: number;
  caseStudy: CaseStudy;
};

/** Year, Role, Scope and Tools in four columns that wrap on small screens. */
export function ProjectMeta({ year, caseStudy }: ProjectMetaProps) {
  const columns = [
    { label: UI.project.metaYear, values: [String(year)] },
    { label: UI.project.metaRole, values: caseStudy.roles },
    { label: UI.project.metaScope, values: caseStudy.scope },
    { label: UI.project.metaTools, values: caseStudy.tools },
  ];

  return (
    <dl className="m-0 flex flex-wrap gap-x-8">
      {columns.map((column) => (
        <div
          key={column.label}
          className="flex shrink grow basis-45 flex-col gap-2 border-t border-border-soft py-4"
        >
          <Eyebrow as="dt">{column.label}</Eyebrow>
          <dd className="m-0 flex flex-col text-body">
            {column.values.map((value) => (
              <span key={value}>{value}</span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
