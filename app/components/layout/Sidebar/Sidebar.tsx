import { type MouseEvent, useState } from 'react';
import { SidebarRailItem } from '@/components/layout/SidebarRailItem';
import { SidebarTree } from '@/components/layout/SidebarTree';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Monogram } from '@/components/ui/Monogram';
import { SITE_OWNER } from '@/content/site';
import { UI } from '@/content/ui';
import { useSectionScroll } from '@/hooks/useSectionScroll';
import type { NavSectionId } from '@/types/navigation';
import type { ProjectCategory } from '@/types/project';
import { classNames } from '@/utils/classNames';
import { buildSidebarTree, getInitiallyOpenItemIds, RAIL_SECTIONS } from '@/utils/navigation';
import { HOME_PATH } from '@/utils/paths';

const SIDEBAR_TREE = buildSidebarTree();

export type SidebarProps = {
  isHomePage: boolean;
  activeItemId: string | undefined;
  activeSection: NavSectionId | undefined;
  /** Category of the project page that is open, so its group starts expanded. */
  activeCategory: ProjectCategory | undefined;
  onContact: () => void;
};

/** Dark navigation column. Collapses to an icon rail. */
export function Sidebar({
  isHomePage,
  activeItemId,
  activeSection,
  activeCategory,
  onContact,
}: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const scrollToSection = useSectionScroll();

  /** On the home page, section links scroll smoothly instead of navigating. */
  const handleNavigate = (event: MouseEvent<HTMLAnchorElement>, to: string) => {
    const [path, sectionId] = to.split('#');
    if (!isHomePage || path !== HOME_PATH || !sectionId) return;
    if (scrollToSection(sectionId)) event.preventDefault();
  };

  return (
    <nav
      aria-label={UI.sidebar.navLabel}
      className={classNames(
        'flex h-shell flex-col gap-6 bg-shell-texture pt-6 pb-5 font-sans text-body text-on-shell transition-all duration-200 ease-out **:focus-visible:outline-on-shell',
        isCollapsed ? 'w-rail items-center px-3' : 'w-sidebar items-stretch px-4',
      )}
    >
      <div
        className={classNames(
          'flex items-center gap-3 self-stretch',
          isCollapsed ? 'flex-col' : 'flex-row pl-2',
        )}
      >
        <Monogram
          initials={SITE_OWNER.initials}
          size="sm"
          to={HOME_PATH}
          label={UI.sidebar.homeLabel}
        />
        {!isCollapsed && (
          <span className="flex flex-1 flex-col">
            <span className="font-medium">{SITE_OWNER.name}</span>
            <span className="text-small text-on-shell-muted">{SITE_OWNER.jobTitle}</span>
          </span>
        )}
        <button
          type="button"
          aria-label={UI.sidebar.toggleLabel}
          aria-expanded={!isCollapsed}
          onClick={() => setIsCollapsed((collapsed) => !collapsed)}
          className="flex size-8 flex-none cursor-pointer items-center justify-center rounded-sm border-0 bg-transparent text-on-shell-muted transition duration-120 ease-out hover:bg-shell-hover"
        >
          <Icon name="sidebar" size={16} />
        </button>
      </div>

      {isCollapsed ? (
        <>
          <div className="flex flex-col gap-1">
            {RAIL_SECTIONS.map((railItem) => (
              <SidebarRailItem
                key={railItem.section}
                section={railItem.section}
                label={railItem.label}
                to={railItem.to}
                isActive={railItem.section === activeSection}
                onNavigate={(event) => handleNavigate(event, railItem.to)}
              />
            ))}
          </div>
          <div className="min-h-6 flex-1" />
          <Button
            variant="light"
            size="icon"
            onClick={onContact}
            aria-label={UI.sidebar.contactButton}
            title={UI.sidebar.contactButton}
          >
            <Icon name="contact" size={18} />
          </Button>
        </>
      ) : (
        <>
          <div aria-hidden="true" className="mx-2 h-px self-stretch bg-shell-raised" />
          <SidebarTree
            items={SIDEBAR_TREE}
            activeItemId={activeItemId}
            activeSection={activeSection}
            initiallyOpenItemIds={getInitiallyOpenItemIds(activeCategory)}
            onNavigate={(event, item) => handleNavigate(event, item.to)}
          />
          <div className="min-h-6 flex-1" />
          <div className="flex flex-col gap-4 self-stretch">
            <div className="flex gap-4 pl-2 font-mono text-caption">
              <a
                href={SITE_OWNER.cvUrl}
                className="inline-flex items-center gap-1.5 text-on-shell-muted no-underline hover:text-on-shell-muted"
              >
                <span>{UI.sidebar.cvLabel}</span>
                <Icon name="arrowUpRight" size={13} className="flex-none" />
              </a>
            </div>
            <Button variant="light" onClick={onContact} className="w-full">
              {UI.sidebar.contactButton}
            </Button>
          </div>
        </>
      )}
    </nav>
  );
}
