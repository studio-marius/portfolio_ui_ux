import { FilterChip } from '@/components/ui/FilterChip';
import { PROJECTS } from '@/content/projects';
import { UI } from '@/content/ui';
import type { ProjectFilter } from '@/types/project';
import { classNames } from '@/utils/classNames';
import { getCategoriesWithProjects, getProjectsInCategory } from '@/utils/projectSelectors';

const FILTER_OPTIONS: Array<{ filter: ProjectFilter; label: string; count: number }> = [
  { filter: 'all', label: UI.projects.allLabel, count: PROJECTS.length },
  ...getCategoriesWithProjects().map((category) => ({
    filter: category.id,
    label: category.pluralLabel,
    count: getProjectsInCategory(category.id).length,
  })),
];

export type ProjectFilterBarProps = {
  activeFilter: ProjectFilter;
  onSelect: (filter: ProjectFilter) => void;
  /** Grid placement classes from the section. */
  className?: string;
};

/** Sticky, frosted bar of category chips beside the projects heading, sunk into the page. */
export function ProjectFilterBar({ activeFilter, onSelect, className }: ProjectFilterBarProps) {
  return (
    <div
      role="group"
      aria-label={UI.projects.filterLabel}
      className={classNames(
        'sticky top-20 z-10 box-border flex flex-wrap items-center gap-0.5 self-start rounded-sheet bg-surface/80 p-1 inset-shadow-well backdrop-blur-md backdrop-saturate-120 desktop:-top-4 desktop:h-12 desktop:flex-nowrap desktop:p-1.25 desktop:py-0',
        className,
      )}
    >
      {FILTER_OPTIONS.map((option) => (
        <FilterChip
          key={option.filter}
          label={option.label}
          count={option.count}
          isPressed={activeFilter === option.filter}
          onSelect={() => onSelect(option.filter)}
        />
      ))}
    </div>
  );
}
