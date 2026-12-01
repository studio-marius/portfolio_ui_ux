import type { MouseEvent } from 'react';
import { Link } from 'react-router';
import { SECTION_MARKER_CLASSES } from '@/components/layout/sidebarStyles';
import { Icon } from '@/components/ui/Icon';
import { UI } from '@/content/ui';
import type { SidebarTreeItem } from '@/types/navigation';
import { classNames } from '@/utils/classNames';

/* Phones get larger type and touch targets (the open mobile menu). Desktop keeps the sketch sizes. */
const PADDING_LEFT_CLASSES: Record<SidebarTreeItem['level'], string> = {
  0: 'pl-3.5 desktop:pl-2',
  1: 'pl-11.5 desktop:pl-8',
  2: 'pl-16 desktop:pl-12',
};

const TEXT_CLASSES: Record<SidebarTreeItem['level'], string> = {
  0: 'text-menu desktop:text-body',
  1: 'text-menu-sub desktop:text-body',
  2: 'text-menu-sub desktop:text-small',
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
        'relative flex min-h-13.5 items-center gap-1 rounded-xl transition duration-120 ease-out hover:bg-shell-hover desktop:min-h-8.5 desktop:rounded-sm',
        PADDING_LEFT_CLASSES[item.level],
        hasToggle ? 'pr-0 desktop:pr-1' : 'pr-0 desktop:pr-2',
        isActive && 'bg-shell-raised',
      )}
    >
      {item.section && (
        <span
          aria-hidden="true"
          className={classNames(
            'absolute top-4 -left-4 h-5.5 w-1 rounded-r-xs transition-opacity duration-200 ease-out desktop:top-1.5',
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
          'flex min-h-13.5 min-w-0 flex-1 items-center gap-3 no-underline desktop:min-h-8.5 desktop:gap-2',
          isActive || isTopLevel ? 'text-on-shell' : 'text-on-shell-muted',
          TEXT_CLASSES[item.level],
          isTopLevel && 'font-medium',
        )}
      >
        {item.section && (
          <Icon
            name={item.section}
            size={16}
            className="size-5 flex-none text-on-shell-muted desktop:size-4"
          />
        )}
        <span className="flex-1">{item.label}</span>
        {item.count !== undefined && (
          <span className="font-mono text-body font-normal text-on-shell-subtle desktop:text-caption">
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
          className="flex size-11 flex-none cursor-pointer items-center justify-center rounded-xs border-0 bg-transparent p-0 text-on-shell-subtle desktop:size-6.5"
        >
          <Icon
            name="chevronDown"
            size={14}
            className={classNames(
              'size-4.5 transition-transform duration-200 ease-out desktop:size-3.5',
              isExpanded ? 'rotate-0' : '-rotate-90',
            )}
          />
        </button>
      )}
    </div>
  );
}
