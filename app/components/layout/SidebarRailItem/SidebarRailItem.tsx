import type { MouseEvent } from 'react';
import { Link } from 'react-router';
import { RailTooltip } from '@/components/layout/RailTooltip';
import { SECTION_MARKER_CLASSES } from '@/components/layout/sidebarStyles';
import { Icon } from '@/components/ui/Icon';
import type { NavSectionId } from '@/types/navigation';
import { classNames } from '@/utils/classNames';

export type SidebarRailItemProps = {
  section: NavSectionId;
  label: string;
  to: string;
  isActive: boolean;
  onNavigate: (event: MouseEvent<HTMLAnchorElement>) => void;
};

/** Icon link in the collapsed sidebar, with its name in a tooltip in the section's colour. */
export function SidebarRailItem({
  section,
  label,
  to,
  isActive,
  onNavigate,
}: SidebarRailItemProps) {
  return (
    <RailTooltip label={label} tone={section}>
      <Link
        to={to}
        onClick={onNavigate}
        aria-label={label}
        aria-current={isActive ? 'true' : undefined}
        className={classNames(
          'relative flex size-10 items-center justify-center rounded-md text-border transition duration-120 ease-out hover:bg-shell-hover hover:text-border',
          isActive && 'bg-shell-raised',
        )}
      >
        <span
          aria-hidden="true"
          className={classNames(
            'absolute top-2.25 -left-3 h-5.5 w-1 rounded-r-xs transition-opacity duration-200 ease-out',
            SECTION_MARKER_CLASSES[section],
            isActive ? 'opacity-100' : 'opacity-0',
          )}
        />
        <Icon name={section} size={18} />
      </Link>
    </RailTooltip>
  );
}
