import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { Project, ProjectFilter } from '@/types/project';

/** How many cards are shown at first and added per "Load more". */
export const PROJECTS_PAGE_SIZE = 6;

export type ProjectFilterState = {
  activeFilter: ProjectFilter;
  selectFilter: (filter: ProjectFilter) => void;
  visibleProjects: Project[];
  /** Number of projects that match the active filter. */
  matchingCount: number;
  /** How many cards the next "Load more" adds. Zero when everything is shown. */
  nextBatchSize: number;
  loadMore: () => void;
};

/** Category filter and "Load more" paging for the project grid. */
export function useProjectFilter(projects: Project[]): ProjectFilterState {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const [visibleLimit, setVisibleLimit] = useState(PROJECTS_PAGE_SIZE);

  const selectFilter = useCallback((filter: ProjectFilter) => {
    setActiveFilter(filter);
    setVisibleLimit(PROJECTS_PAGE_SIZE);
  }, []);

  const loadMore = useCallback(() => {
    setVisibleLimit((limit) => limit + PROJECTS_PAGE_SIZE);
  }, []);

  // Stable while nothing changes, so the grid doesn't re-render with the shell around it.
  return useMemo(() => {
    const matchingProjects =
      activeFilter === 'all'
        ? projects
        : projects.filter((project) => project.category === activeFilter);
    const visibleProjects = matchingProjects.slice(0, visibleLimit);
    const remainingCount = matchingProjects.length - visibleProjects.length;

    return {
      activeFilter,
      selectFilter,
      visibleProjects,
      matchingCount: matchingProjects.length,
      nextBatchSize: Math.min(PROJECTS_PAGE_SIZE, remainingCount),
      loadMore,
    };
  }, [projects, activeFilter, visibleLimit, selectFilter, loadMore]);
}

/**
 * The filter lives in the shell, so the sidebar's category links can set it,
 * also from a project page before the home page opens.
 */
export const ProjectFilterContext = createContext<ProjectFilterState | null>(null);

export function useSharedProjectFilter(): ProjectFilterState {
  const projectFilter = useContext(ProjectFilterContext);
  if (!projectFilter) throw new Error('useSharedProjectFilter needs a ProjectFilterContext.');
  return projectFilter;
}
