import { Link } from 'react-router';
import { Icon } from '@/components/ui/Icon';
import { MonoCaption } from '@/components/ui/MonoCaption';
import { UI } from '@/content/ui';
import type { Project } from '@/types/project';
import { classNames } from '@/utils/classNames';
import { joinMeta } from '@/utils/format';
import { getHomeSectionPath, getProjectPath } from '@/utils/paths';
import {
  getNextProjectWithCaseStudy,
  getProjectNumber,
  getProjectTotalLabel,
} from '@/utils/projectSelectors';

const CRUMB_LINK_CLASSES = 'group/crumb inline-flex min-h-8 items-center gap-2 no-underline';
const LINK_TEXT_CLASSES = 'font-mono text-caption text-subtle hover:text-subtle';
const ARROW_MOTION = 'flex-none transition-transform duration-200 ease-standard';

export type BreadcrumbsProps = {
  project: Project;
};

/** Link back to all projects on the left, position and next project on the right. */
export function Breadcrumbs({ project }: BreadcrumbsProps) {
  const nextProject = getNextProjectWithCaseStudy(project);
  const position = UI.project.position(getProjectNumber(project), getProjectTotalLabel());

  return (
    <nav
      aria-label={UI.project.navLabel}
      // Desktop only: on phones the menu already covers this navigation.
      className="hidden flex-wrap items-center justify-between gap-3 desktop:flex"
    >
      <Link
        to={getHomeSectionPath('projects')}
        className={classNames(CRUMB_LINK_CLASSES, LINK_TEXT_CLASSES)}
      >
        <Icon
          name="arrowLeft"
          size={14}
          className={classNames(ARROW_MOTION, 'group-hover/crumb:-translate-x-0.75')}
        />
        <span>{UI.project.allProjects}</span>
      </Link>

      {nextProject ? (
        <Link
          to={getProjectPath(nextProject.slug)}
          className={classNames(CRUMB_LINK_CLASSES, LINK_TEXT_CLASSES)}
        >
          <span>{joinMeta([position, UI.project.nextLabel(nextProject.title)])}</span>
          <Icon
            name="arrowRight"
            size={14}
            className={classNames(ARROW_MOTION, 'group-hover/crumb:translate-x-0.75')}
          />
        </Link>
      ) : (
        <MonoCaption>{position}</MonoCaption>
      )}
    </nav>
  );
}
