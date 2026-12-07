/*
 * The sidebar tree, derived from projects, categories and skill groups.
 */
import { PROJECTS } from '@/content/projects';
import { SKILL_GROUPS } from '@/content/skills';
import { UI } from '@/content/ui';
import type { NavSectionId, SidebarTreeItem } from '@/types/navigation';
import type { ProjectCategory } from '@/types/project';
import { getHomeSectionPath, getProjectPath } from '@/utils/paths';
import { getCategoriesWithProjects, getProjectsInCategory } from '@/utils/projectSelectors';

export function getCategoryItemId(category: ProjectCategory): string {
  return `category-${category}`;
}

export function getProjectItemId(slug: string): string {
  return `project-${slug}`;
}

export function buildSidebarTree(): SidebarTreeItem[] {
  const categoryItems: SidebarTreeItem[] = getCategoriesWithProjects().map((category) => {
    const projects = getProjectsInCategory(category.id);
    return {
      id: getCategoryItemId(category.id),
      label: category.pluralLabel,
      count: projects.length,
      to: getHomeSectionPath('projects'),
      level: 1,
      projectFilter: category.id,
      children: projects.map((project) => ({
        id: getProjectItemId(project.slug),
        label: project.title,
        to: project.caseStudy ? getProjectPath(project.slug) : getHomeSectionPath('projects'),
        level: 2,
        children: [],
      })),
    };
  });

  const skillItems: SidebarTreeItem[] = SKILL_GROUPS.map((group) => ({
    id: `skills-${group.id}`,
    label: group.title,
    to: getHomeSectionPath(group.id),
    level: 1,
    children: [],
  }));

  // Same order as the sections on the home page: About (with the contact details), Projects, Skills.
  return [
    {
      id: 'contact',
      label: UI.sidebar.contactLabel,
      to: getHomeSectionPath('contact'),
      level: 0,
      section: 'contact',
      children: [],
    },
    {
      id: 'projects',
      label: UI.sidebar.projectsLabel,
      count: PROJECTS.length,
      to: getHomeSectionPath('projects'),
      level: 0,
      section: 'projects',
      projectFilter: 'all',
      children: categoryItems,
    },
    {
      id: 'skills',
      label: UI.sidebar.skillsLabel,
      count: SKILL_GROUPS.length,
      to: getHomeSectionPath('skills'),
      level: 0,
      section: 'skills',
      children: skillItems,
    },
  ];
}

/** The three entries of the collapsed icon rail, in the order of the home page sections. */
export const RAIL_SECTIONS: Array<{ section: NavSectionId; label: string; to: string }> = [
  { section: 'contact', label: UI.sidebar.contactLabel, to: getHomeSectionPath('contact') },
  { section: 'projects', label: UI.sidebar.projectsLabel, to: getHomeSectionPath('projects') },
  { section: 'skills', label: UI.sidebar.skillsLabel, to: getHomeSectionPath('skills') },
];

/** Item ids that start expanded: Projects, plus the category of the open project or the first one. */
export function getInitiallyOpenItemIds(activeCategory: ProjectCategory | undefined): string[] {
  const firstCategory = getCategoriesWithProjects()[0]?.id;
  const openCategory = activeCategory ?? firstCategory;
  return openCategory ? ['projects', getCategoryItemId(openCategory)] : ['projects'];
}
