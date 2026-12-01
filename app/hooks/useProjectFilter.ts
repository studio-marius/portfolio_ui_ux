import { useState } from 'react';
import type { Project, ProjectCategory } from '@/types/project';

export type ProjectFilter = 'all' | ProjectCategory;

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

  const matchingProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.category === activeFilter);
  const visibleProjects = matchingProjects.slice(0, visibleLimit);
  const remainingCount = matchingProjects.length - visibleProjects.length;

  const selectFilter = (filter: ProjectFilter) => {
    setActiveFilter(filter);
    setVisibleLimit(PROJECTS_PAGE_SIZE);
  };

  const loadMore = () => {
    setVisibleLimit((limit) => limit + PROJECTS_PAGE_SIZE);
  };

  return {
    activeFilter,
    selectFilter,
    visibleProjects,
    matchingCount: matchingProjects.length,
    nextBatchSize: Math.min(PROJECTS_PAGE_SIZE, remainingCount),
    loadMore,
  };
}
