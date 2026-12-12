import { ContactBlock } from '@/components/sections/ContactBlock';
import { PortraitCard } from '@/components/sections/PortraitCard';
import { DefinitionList } from '@/components/ui/DefinitionList';
import { RichText } from '@/components/ui/RichText';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectionTab } from '@/components/ui/SectionTab';
import { ABOUT } from '@/content/about';

const FACT_ITEMS = ABOUT.facts.map((fact) => ({ ...fact, isEmphasized: true }));

/** Greeting, intro, facts and contact details, with the portrait card beside them. */
export function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex scroll-mt-22 flex-wrap items-start justify-between gap-x-18 gap-y-12 desktop:scroll-mt-9.25"
    >
      <SectionTab tone="contact" placement="top" />

      <div className="flex max-w-150 min-w-0 shrink grow basis-105 flex-col gap-7">
        <div className="flex flex-col gap-4">
          <SectionHeading as="h2">{ABOUT.heading}</SectionHeading>
          <p className="m-0 text-body-lg text-muted">
            <RichText content={ABOUT.intro} />
          </p>
        </div>
        <DefinitionList items={FACT_ITEMS} spacing="relaxed" />
        <ContactBlock />
      </div>

      <PortraitCard />
    </section>
  );
}
