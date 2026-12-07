import { FloatingMedia } from '@/components/media/FloatingMedia';
import { DefinitionList } from '@/components/ui/DefinitionList';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { UI } from '@/content/ui';
import type { CaseStudySection as CaseStudySectionData } from '@/types/project';
import { classNames } from '@/utils/classNames';
import { joinMeta } from '@/utils/format';

/** `end`: media on the right on desktop. `start`: media on the left. */
export type CaseStudyMediaSide = 'end' | 'start';

const SIDE_CLASSES: Record<CaseStudyMediaSide, string> = {
  end: '',
  start: 'desktop:flex-row-reverse',
};

/* The media stick out past the column on their outer side, into the page's margin. */
const MEDIA_BLEED_CLASSES: Record<CaseStudyMediaSide, string> = {
  end: 'desktop:-mr-10',
  start: 'desktop:-ml-10',
};

export type CaseStudySectionProps = {
  section: CaseStudySectionData;
  /** Derived two-digit number, e.g. "01". */
  number: string;
  mediaSide?: CaseStudyMediaSide;
};

/**
 * Numbered text block with an optional decision list, beside its media. The media float on the
 * page without frame and rise in on scroll; pages alternate the side they sit on.
 */
export function CaseStudySection({ section, number, mediaSide = 'end' }: CaseStudySectionProps) {
  const { decision } = section;

  return (
    <section
      className={classNames(
        'flex flex-wrap items-center gap-x-16 gap-y-12 py-8 desktop:py-16',
        SIDE_CLASSES[mediaSide],
      )}
    >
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

      <div
        className={classNames(
          'flex min-w-0 shrink grow-2 basis-120 flex-col gap-4',
          MEDIA_BLEED_CLASSES[mediaSide],
        )}
      >
        <FloatingMedia media={section.media} />
      </div>
    </section>
  );
}
