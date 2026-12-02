import { ProjectCard } from '@/components/sections/ProjectCard';
import { ProjectFilterBar } from '@/components/sections/ProjectFilterBar';
import { Button } from '@/components/ui/Button';
import { MonoCaption } from '@/components/ui/MonoCaption';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectionTab } from '@/components/ui/SectionTab';
import { UI } from '@/content/ui';
import { useSharedProjectFilter } from '@/hooks/useProjectFilter';

/** Projects heading, sticky category filter, card grid and "Load more". */
export function ProjectsSection() {
  // Shared with the sidebar, whose category links set the filter.
  const { activeFilter, selectFilter, visibleProjects, matchingCount, nextBatchSize, loadMore } =
    useSharedProjectFilter();

  return (
    <section
      id="projects"
      className="relative flex scroll-mt-22 flex-col gap-x-12 gap-y-8 desktop:grid desktop:scroll-mt-9.25 desktop:grid-projects"
    >
      <SectionTab tone="projects" placement="heading-row" />

      <div className="flex min-w-0 items-center desktop:col-start-1 desktop:row-start-1">
        <SectionHeading as="h2">{UI.projects.heading}</SectionHeading>
      </div>

      <ProjectFilterBar
        activeFilter={activeFilter}
        onSelect={selectFilter}
        className="desktop:col-start-2 desktop:row-span-full desktop:justify-self-end"
      />

      <div className="flex flex-wrap gap-6 desktop:col-span-full desktop:row-start-2">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pb-1 desktop:col-span-full desktop:row-start-3">
        <MonoCaption>
          <span aria-live="polite">
            {UI.projects.showingCount(visibleProjects.length, matchingCount)}
          </span>
        </MonoCaption>
        {nextBatchSize > 0 && (
          <Button variant="line" onClick={loadMore}>
            {UI.projects.loadMore(nextBatchSize)}
          </Button>
        )}
      </div>
    </section>
  );
}
