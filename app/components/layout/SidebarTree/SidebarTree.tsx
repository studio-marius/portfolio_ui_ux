import { type MouseEvent, useState } from 'react';
import { SidebarNavItem } from '@/components/layout/SidebarNavItem';
import type { NavSectionId, SidebarTreeItem } from '@/types/navigation';
import { classNames } from '@/utils/classNames';

export type SidebarTreeProps = {
  items: SidebarTreeItem[];
  /** Id of the highlighted item (current section or project). */
  activeItemId: string | undefined;
  /** Area whose colour marker shows. */
  activeSection: NavSectionId | undefined;
  initiallyOpenItemIds: string[];
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, item: SidebarTreeItem) => void;
};

/** The expanded sidebar navigation as nested lists with expandable groups. */
export function SidebarTree({
  items,
  activeItemId,
  activeSection,
  initiallyOpenItemIds,
  onNavigate,
}: SidebarTreeProps) {
  const [openItemIds, setOpenItemIds] = useState<string[]>(initiallyOpenItemIds);

  const toggleItem = (itemId: string) => {
    setOpenItemIds((current) =>
      current.includes(itemId) ? current.filter((id) => id !== itemId) : [...current, itemId],
    );
  };

  const renderItems = (levelItems: SidebarTreeItem[]) => (
    <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
      {levelItems.map((item, index) => {
        const hasChildren = item.children.length > 0;
        const isExpanded = openItemIds.includes(item.id);
        return (
          <li
            key={item.id}
            className={classNames('flex flex-col gap-0.5', item.level === 0 && index > 0 && 'mt-2')}
          >
            <SidebarNavItem
              item={item}
              isActive={item.id === activeItemId}
              isMarked={item.section !== undefined && item.section === activeSection}
              isExpanded={hasChildren ? isExpanded : undefined}
              onToggle={hasChildren ? () => toggleItem(item.id) : undefined}
              onNavigate={onNavigate}
            />
            {hasChildren && isExpanded && renderItems(item.children)}
          </li>
        );
      })}
    </ul>
  );

  return <div className="self-stretch">{renderItems(items)}</div>;
}
