import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectionTab } from '@/components/ui/SectionTab';

export type ProjectHeaderProps = {
  title: string;
  intro: string;
};

/** Project title (the page's h1) with the intro beside it. */
export function ProjectHeader({ title, intro }: ProjectHeaderProps) {
  return (
    <header className="relative flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
      <SectionTab tone="projects" placement="bottom" />
      <SectionHeading as="h1">{title}</SectionHeading>
      <p className="m-0 max-w-110 text-lead text-muted">{intro}</p>
    </header>
  );
}
