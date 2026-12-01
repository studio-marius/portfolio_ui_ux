import type { MouseEvent } from 'react';
import { Link } from 'react-router';
import { SECTION_MARKER_CLASSES } from '@/components/layout/sidebarStyles';
import { Icon } from '@/components/ui/Icon';
import { UI } from '@/content/ui';
import type { SidebarTreeItem } from '@/types/navigation';
import { classNames } from '@/utils/classNames';

const PADDING_LEFT_CLASSES: Record<SidebarTreeItem['level'], string> = {
  0: 'pl-2',
  1: 'pl-8',
  2: 'pl-12',
};

export type SidebarNavItemProps = {
  item: SidebarTreeItem;
  /** The item matches the current page or section: highlighted background. */
  isActive: boolean;
  /** The item's area is current: its colour marker shows. Top-level items only. */
  isMarked: boolean;
  /** Set for items with children. */
  isExpanded?: boolean;
  onToggle?: () => void;
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, item: SidebarTreeItem) => void;
};

/** One row of the sidebar tree: link, count and an optional expand toggle. */
export function SidebarNavItem({
  item,
  isActive,
  isMarked,
  isExpanded,
  onToggle,
  onNavigate,
}: SidebarNavItemProps) {
  const isTopLevel = item.level === 0;
  const hasToggle = onToggle !== undefined;

  return (
    <div
      className={classNames(
        'relative flex min-h-8.5 items-center gap-1 rounded-sm transition duration-120 ease-out hover:bg-shell-hover',
        PADDING_LEFT_CLASSES[item.level],
        hasToggle ? 'pr-1' : 'pr-2',
        isActive && 'bg-shell-raised',
      )}
    >
      {item.section && (
        <span
          aria-hidden="true"
          className={classNames(
            'absolute top-1.5 -left-4 h-5.5 w-1 rounded-r-xs transition-opacity duration-200 ease-out',
            SECTION_MARKER_CLASSES[item.section],
            isMarked ? 'opacity-100' : 'opacity-0',
          )}
        />
      )}
      <Link
        to={item.to}
        onClick={(event) => onNavigate(event, item)}
        aria-current={isActive ? 'true' : undefined}
        className={classNames(
          'flex min-h-8.5 min-w-0 flex-1 items-center gap-2 no-underline',
          isActive || isTopLevel ? 'text-on-shell' : 'text-on-shell-muted',
          item.level === 2 ? 'text-small' : 'text-body',
          isTopLevel && 'font-medium',
        )}
      >
        {item.section && (
          <Icon name={item.section} size={16} className="flex-none text-on-shell-muted" />
        )}
        <span className="flex-1">{item.label}</span>
        {item.count !== undefined && (
          <span className="font-mono text-caption font-normal text-on-shell-subtle">
            {item.count}
          </span>
        )}
      </Link>
      {hasToggle && (
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isExpanded}
          aria-label={
            isExpanded ? UI.sidebar.collapseLabel(item.label) : UI.sidebar.expandLabel(item.label)
          }
          className="flex size-6.5 flex-none cursor-pointer items-center justify-center rounded-xs border-0 bg-transparent p-0 text-on-shell-subtle"
        >
          <Icon
            name="chevronDown"
            size={14}
            className={classNames(
              'transition-transform duration-200 ease-out',
              isExpanded ? 'rotate-0' : '-rotate-90',
            )}
          />
        </button>
      )}
    </div>
  );
}
