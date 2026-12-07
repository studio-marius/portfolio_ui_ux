/*
 * Everything derived from the project list: numbers, counts, labels, neighbours.
 * Nothing here is typed in by hand.
 */
import { PROJECT_CATEGORIES, PROJECTS } from '@/content/projects';
import type { Project, ProjectCategory, ProjectCategoryInfo } from '@/types/project';
import { joinMeta, padNumber } from '@/utils/format';
import { getProjectPath } from '@/utils/paths';

export function getProjectBySlug(slug: string | undefined): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

/** Position in the list as a two-digit number, e.g. "01". */
export function getProjectNumber(project: Project): string {
  return padNumber(PROJECTS.indexOf(project) + 1);
}

/** Number of all projects as a two-digit number, e.g. "06". */
export function getProjectTotalLabel(): string {
  return padNumber(PROJECTS.length);
}

export function getCategoryInfo(category: ProjectCategory): ProjectCategoryInfo {
  const info = PROJECT_CATEGORIES.find((entry) => entry.id === category);
  if (!info) throw new Error(`Unknown project category: ${category}`);
  return info;
}

/** Card and breadcrumb metadata, e.g. "Product | 2026". */
export function getProjectMetaLine(project: Project): string {
  return joinMeta([getCategoryInfo(project.category).label, project.year]);
}

export function getProjectsInCategory(category: ProjectCategory): Project[] {
  return PROJECTS.filter((project) => project.category === category);
}

/** The categories that have at least one project, for the filter chips and the sidebar. */
export function getCategoriesWithProjects(): ProjectCategoryInfo[] {
  return PROJECT_CATEGORIES.filter((category) => getProjectsInCategory(category.id).length > 0);
}

/** Detail page path, or undefined when the project has no case study. */
export function getProjectHref(project: Project): string | undefined {
  return project.caseStudy ? getProjectPath(project.slug) : undefined;
}

/** The next project after this one that has a detail page, wrapping around. */
export function getNextProjectWithCaseStudy(project: Project): Project | undefined {
  const startIndex = PROJECTS.indexOf(project);
  for (let offset = 1; offset < PROJECTS.length; offset += 1) {
    const candidate = PROJECTS[(startIndex + offset) % PROJECTS.length];
    if (candidate?.caseStudy) return candidate;
  }
  return undefined;
}

/** The projects that follow this one in the list, wrapping around. */
export function getFollowingProjects(project: Project, count: number): Project[] {
  const startIndex = PROJECTS.indexOf(project);
  const following: Project[] = [];
  for (let offset = 1; offset < PROJECTS.length && following.length < count; offset += 1) {
    const candidate = PROJECTS[(startIndex + offset) % PROJECTS.length];
    if (candidate) following.push(candidate);
  }
  return following;
}
