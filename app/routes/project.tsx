import { useRef } from 'react';
import { ProjectMedia } from '@/components/media/ProjectMedia';
import { AchievementNote } from '@/components/project/AchievementNote';
import { Breadcrumbs } from '@/components/project/Breadcrumbs';
import { CaseStudySection } from '@/components/project/CaseStudySection';
import { FloatingBackButton } from '@/components/project/FloatingBackButton';
import { NextProjects } from '@/components/project/NextProjects';
import { OutcomeList } from '@/components/project/OutcomeList';
import { ProblemSolution } from '@/components/project/ProblemSolution';
import { ProjectHeader } from '@/components/project/ProjectHeader';
import { ProjectMeta } from '@/components/project/ProjectMeta';
import { NotFoundContent } from '@/components/sections/NotFoundContent';
import { Button } from '@/components/ui/Button';
import { CardFrame } from '@/components/ui/CardFrame';
import { Icon } from '@/components/ui/Icon';
import { UI } from '@/content/ui';
import { padNumber } from '@/utils/format';
import { getHomeSectionPath, getProjectPath } from '@/utils/paths';
import { getProjectBySlug } from '@/utils/projectSelectors';
import { buildPageMeta } from '@/utils/seo';
import type { Route } from './+types/project';

export const meta: Route.MetaFunction = ({ params }) => {
  const project = getProjectBySlug(params.slug);
  if (!project?.caseStudy) {
    return buildPageMeta({
      title: UI.meta.notFoundTitle,
      description: UI.meta.notFoundDescription,
    });
  }
  return buildPageMeta({
    title: UI.meta.projectTitle(project.title),
    description: project.caseStudy.intro,
    path: getProjectPath(project.slug),
    type: 'article',
  });
};

/** Case study page. One template for every project that has a case study. */
export default function ProjectRoute({ params }: Route.ComponentProps) {
  const project = getProjectBySlug(params.slug);
  const caseStudy = project?.caseStudy;
  const heroRef = useRef<HTMLDivElement>(null);

  // Unknown slugs render the same content as 404.html, which GitHub Pages serves for them.
  if (!project || !caseStudy) return <NotFoundContent />;

  return (
    <>
      <FloatingBackButton revealAfterRef={heroRef} />
      <div className="mx-auto flex w-full max-w-content flex-col gap-10">
        <Breadcrumbs project={project} />
        <ProjectHeader title={project.title} intro={caseStudy.intro} />

        {/* The achievements note lies over the hero's corner, breaking out of the column. */}
        <div ref={heroRef} className="relative">
          {/* Static: on this page the hero stays still; only the note reacts to hover. */}
          <CardFrame variant="static">
            <div className="overflow-hidden rounded-media">
              <ProjectMedia media={caseStudy.heroMedia} aspect="wide" loading="eager" />
            </div>
          </CardFrame>
          <AchievementNote achievements={caseStudy.achievements} />
        </div>

        <ProjectMeta year={project.year} caseStudy={caseStudy} />
        <ProblemSolution problem={caseStudy.problem} solution={caseStudy.solution} />
        {/* The sections below have no rules of their own; this one closes the overview. */}
        <hr className="m-0 border-0 border-t border-border-soft" />

        {caseStudy.sections.map((section, index) => (
          <CaseStudySection
            key={section.label}
            section={section}
            number={padNumber(index + 1)}
            mediaSide={index % 2 === 1 ? 'start' : 'end'}
          />
        ))}

        <OutcomeList rows={caseStudy.outcome} />

        <div className="flex flex-wrap items-center gap-4">
          {caseStudy.liveUrl && (
            <Button variant="dark" href={caseStudy.liveUrl}>
              <span className="mr-2">{UI.project.visitLiveSite}</span>
              <Icon name="arrowUpRight" size={13} className="flex-none" />
            </Button>
          )}
          <Button variant="line" to={getHomeSectionPath('projects')}>
            {UI.project.backToProjects}
          </Button>
        </div>

        <NextProjects project={project} />
      </div>
    </>
  );
}
