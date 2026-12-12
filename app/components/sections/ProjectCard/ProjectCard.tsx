import type { ReactNode } from 'react';
import { MediaReveal } from '@/components/media/MediaReveal';
import { ProjectMedia } from '@/components/media/ProjectMedia';
import { Badge } from '@/components/ui/Badge';
import { CardFrame } from '@/components/ui/CardFrame';
import { MonoCaption } from '@/components/ui/MonoCaption';
import { StickyNote } from '@/components/ui/StickyNote';
import { UI } from '@/content/ui';
import { classNames } from '@/utils/classNames';
import type { Project } from '@/types/project';
import { getProjectHref, getProjectMetaLine, getProjectNumber } from '@/utils/projectSelectors';

/** Cards share a row two at a time and wrap below 440px each. */
const CARD_LAYOUT_CLASSES = 'flex min-w-0 grow basis-110 flex-col';

/** Projects that are not out yet sit a little further back. */
const COMING_SOON_CLASSES = 'opacity-70';

function getLoopDuration(project: Project): string | undefined {
  const { media } = project;
  return media.type === 'mock' || media.type === 'video' ? media.loopDuration : undefined;
}

export type ProjectCardProps = {
  project: Project;
};

/** Project teaser: media, number, title, category and year, summary. Links to the case study. */
export function ProjectCard({ project }: ProjectCardProps) {
  const href = getProjectHref(project);
  const loopDuration = getLoopDuration(project);

  const content: ReactNode = (
    <>
      <div className="relative overflow-hidden rounded-media bg-border-soft">
        <MediaReveal>
          <ProjectMedia media={project.media} />
        </MediaReveal>
        {project.status === 'coming-soon' ? (
          <div className="absolute top-4 left-4 -rotate-3">
            <StickyNote size="label">
              <p className="m-0 font-mono text-body-lg leading-none font-medium tracking-label uppercase">
                {UI.media.comingSoonLabel}
              </p>
            </StickyNote>
          </div>
        ) : (
          loopDuration && (
            <div className="absolute bottom-2.5 left-2.5">
              <Badge
                idleLabel={UI.media.loopLabel(loopDuration)}
                activeLabel={UI.media.playingLabel}
              />
            </div>
          )
        )}
      </div>
      <div className="flex items-baseline gap-2.5 px-2 pt-3 pb-0.5">
        <MonoCaption>{getProjectNumber(project)}</MonoCaption>
        <h3 className="m-0 flex-1 text-body font-medium">{project.title}</h3>
        <MonoCaption>{getProjectMetaLine(project)}</MonoCaption>
      </div>
      <p className="m-0 px-2 pb-2.5 text-small text-muted">{project.summary}</p>
    </>
  );

  return href ? (
    <CardFrame variant="link" to={href} className={CARD_LAYOUT_CLASSES}>
      {content}
    </CardFrame>
  ) : (
    <CardFrame
      variant="static"
      className={classNames(
        CARD_LAYOUT_CLASSES,
        project.status === 'coming-soon' && COMING_SOON_CLASSES,
      )}
    >
      {content}
    </CardFrame>
  );
}
