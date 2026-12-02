import { ProjectMedia } from '@/components/media/ProjectMedia';
import { CardFrame } from '@/components/ui/CardFrame';
import { DefinitionList } from '@/components/ui/DefinitionList';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { UI } from '@/content/ui';
import type { CaseStudySection as CaseStudySectionData } from '@/types/project';
import { joinMeta } from '@/utils/format';

export type CaseStudySectionProps = {
  section: CaseStudySectionData;
  /** Derived two-digit number, e.g. "01". */
  number: string;
};

/** Numbered text block with an optional decision list, beside its media. */
export function CaseStudySection({ section, number }: CaseStudySectionProps) {
  const { decision } = section;

  return (
    <section className="flex flex-wrap gap-x-12 gap-y-8 border-t border-border-soft pt-10">
      <div className="flex max-w-95 shrink grow basis-75 flex-col gap-3">
        <Eyebrow>{joinMeta([number, section.label])}</Eyebrow>
        <h2 className="m-0 font-heading text-title">{section.heading}</h2>
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph} className="m-0 text-muted">
            {paragraph}
          </p>
        ))}
        {decision && (
          <DefinitionList
            spacing="compact"
            className="mt-2 border-t border-border-soft pt-4"
            items={[
              { term: UI.project.considered, description: decision.considered },
              { term: UI.project.chosen, description: decision.chosen, isEmphasized: true },
              { term: UI.project.why, description: decision.why },
            ]}
          />
        )}
      </div>

      <div className="flex min-w-0 shrink grow-2 basis-120 flex-col gap-4">
        <CardFrame variant="hoverable">
          <div className="overflow-hidden rounded-media">
            <ProjectMedia media={section.media} />
          </div>
        </CardFrame>
      </div>
    </section>
  );
}
