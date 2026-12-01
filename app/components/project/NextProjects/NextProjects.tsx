import { ProjectCard } from '@/components/sections/ProjectCard';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { UI } from '@/content/ui';
import type { Project } from '@/types/project';
import { getFollowingProjects } from '@/utils/projectSelectors';

const NEXT_PROJECT_COUNT = 2;

export type NextProjectsProps = {
  project: Project;
};

/** The two projects after this one in the list, as cards. */
export function NextProjects({ project }: NextProjectsProps) {
  const following = getFollowingProjects(project, NEXT_PROJECT_COUNT);
  if (following.length === 0) return null;

  return (
    <section className="flex flex-col gap-4 border-t border-border-soft pt-10">
      <Eyebrow as="h2">{UI.project.nextProjects}</Eyebrow>
      <div className="flex flex-wrap gap-6">
        {following.map((nextProject) => (
          <ProjectCard key={nextProject.slug} project={nextProject} />
        ))}
      </div>
    </section>
  );
}
