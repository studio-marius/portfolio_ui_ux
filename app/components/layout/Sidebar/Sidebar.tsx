import { type MouseEvent, useEffect, useRef, useState } from 'react';
import { RailTooltip } from '@/components/layout/RailTooltip';
import { SidebarRailItem } from '@/components/layout/SidebarRailItem';
import { SidebarTree } from '@/components/layout/SidebarTree';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Monogram } from '@/components/ui/Monogram';
import { SITE_OWNER } from '@/content/site';
import { UI } from '@/content/ui';
import { useHasOverflowBelow } from '@/hooks/useHasOverflowBelow';
import { useSectionScroll } from '@/hooks/useSectionScroll';
import type { NavSectionId, SidebarTreeItem } from '@/types/navigation';
import type { ProjectCategory, ProjectFilter } from '@/types/project';
import { classNames } from '@/utils/classNames';
import { buildSidebarTree, getInitiallyOpenItemIds, RAIL_SECTIONS } from '@/utils/navigation';
import { HOME_PATH } from '@/utils/paths';

const SIDEBAR_TREE = buildSidebarTree();
const MENU_BODY_ID = 'site-menu';

export type SidebarProps = {
  isHomePage: boolean;
  activeItemId: string | undefined;
  activeSection: NavSectionId | undefined;
  /** Category of the project page that is open, so its group starts expanded. */
  activeCategory: ProjectCategory | undefined;
  /** Called by Projects and its categories before they lead to the project grid. */
  onSelectProjectFilter: (filter: ProjectFilter) => void;
};

/* "Get in touch" writes an email for now. The contact sheet (business card) is parked in
   components/contact until it comes back. */
const CONTACT_HREF = `mailto:${SITE_OWNER.email}`;

export function Sidebar({
  isHomePage,
  activeItemId,
  activeSection,
  activeCategory,
  onSelectProjectFilter,
}: SidebarProps) {
  // Desktop starts with the collapsed icon rail; the toggle opens the full sidebar.
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const scrollToSection = useSectionScroll();
  const treeScrollerRef = useRef<HTMLDivElement>(null);
  const hasMoreItemsBelow = useHasOverflowBelow(treeScrollerRef);

  // Escape closes the open mobile menu.
  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  /** Closes the mobile menu. On the home page, section links scroll smoothly instead of navigating. */
  const handleNavigate = (event: MouseEvent<HTMLAnchorElement>, to: string) => {
    setIsMenuOpen(false);
    const [path, sectionId] = to.split('#');
    if (!isHomePage || path !== HOME_PATH || !sectionId) return;
    if (scrollToSection(sectionId)) event.preventDefault();
  };

  /** Tree items may also filter the project grid, then navigate like any link. */
  const handleTreeNavigate = (event: MouseEvent<HTMLAnchorElement>, item: SidebarTreeItem) => {
    if (item.projectFilter) onSelectProjectFilter(item.projectFilter);
    handleNavigate(event, item.to);
  };

  const homeMonogram = (
    <Monogram
      initials={SITE_OWNER.initials}
      size="sm"
      to={HOME_PATH}
      label={UI.sidebar.homeLabel}
    />
  );

  return (
    <nav
      aria-label={UI.sidebar.navLabel}
      className={classNames(
        'flex flex-col rounded-b-2xl bg-shell-paper-top font-sans text-body text-on-shell **:focus-visible:outline-on-shell',
        // Phones: closed it is the top bar, open it covers the page.
        isMenuOpen ? 'absolute inset-x-0 top-0 h-shell shadow-float' : 'h-18',
        // Desktop: the sidebar column, on the shell's own paper.
        'desktop:static desktop:h-shell desktop:gap-6 desktop:rounded-none desktop:bg-transparent desktop:bg-none desktop:pt-6 desktop:pb-5 desktop:shadow-none desktop:transition-all desktop:duration-200 desktop:ease-out',
        isCollapsed
          ? 'desktop:w-rail desktop:items-center desktop:px-3'
          : 'desktop:w-sidebar desktop:items-stretch desktop:px-4',
      )}
    >
      <div
        className={classNames(
          'flex h-18 flex-none items-center gap-3 self-stretch px-5 desktop:h-auto desktop:border-b-0 desktop:px-0',
          isMenuOpen && 'border-b border-shell-raised',
          isCollapsed ? 'desktop:flex-col' : 'desktop:pl-2',
        )}
      >
        {/* In the rail the initials are the only way home, so they get a tooltip there. */}
        {isCollapsed ? (
          <RailTooltip label={UI.sidebar.homeTooltip} tone="home">
            {homeMonogram}
          </RailTooltip>
        ) : (
          homeMonogram
        )}
        <span
          className={classNames('flex min-w-0 flex-1 flex-col', isCollapsed && 'desktop:hidden')}
        >
          <span className="pt-1 text-lead leading-4 font-medium desktop:text-body">
            {SITE_OWNER.name}
          </span>
          <span className="text-body leading-4 text-on-shell-muted desktop:text-small">
            {SITE_OWNER.jobTitle}
          </span>
        </span>

        {/* Desktop: collapse the sidebar to an icon rail. */}
        <button
          type="button"
          aria-label={UI.sidebar.toggleLabel}
          aria-expanded={!isCollapsed}
          onClick={() => setIsCollapsed((collapsed) => !collapsed)}
          className="hidden size-8 flex-none cursor-pointer items-center justify-center rounded-sm border-0 bg-transparent text-on-shell-muted transition duration-120 ease-out hover:bg-shell-hover desktop:flex"
        >
          {/* Chevrons point the way the sidebar will go: right to open it, left to close it. */}
          <Icon name={isCollapsed ? 'chevronsRight' : 'chevronsLeft'} size={16} />
        </button>

        {/* Phones: open and close the menu. */}
        <button
          type="button"
          aria-label={isMenuOpen ? UI.sidebar.closeMenuLabel : UI.sidebar.openMenuLabel}
          aria-expanded={isMenuOpen}
          aria-controls={MENU_BODY_ID}
          onClick={() => setIsMenuOpen((open) => !open)}
          className="flex size-11 flex-none cursor-pointer items-center justify-center rounded-lg border-0 bg-shell-raised text-on-shell desktop:hidden"
        >
          <Icon name={isMenuOpen ? 'close' : 'menu'} size={20} />
        </button>
      </div>

      {/* The full menu: on phones only while open, on desktop whenever the sidebar is expanded. */}
      <div
        id={MENU_BODY_ID}
        className={classNames(
          'min-h-0 flex-1 flex-col gap-6 self-stretch px-4 py-5 desktop:p-0',
          isMenuOpen ? 'flex' : 'hidden',
          isCollapsed ? 'desktop:hidden' : 'desktop:flex',
        )}
      >
        <div aria-hidden="true" className="mx-2 hidden h-px bg-shell-raised desktop:block" />
        {/*
         * Only the tree scrolls; "Get in touch" stays pinned below it.
         * The wrapper reaches the sidebar's edges (-mx-4 px-4) and gets a little extra room
         * above and below (-my-1 py-1), so the section markers and focus outlines aren't clipped.
         */}
        <div
          ref={treeScrollerRef}
          className={classNames(
            '-mx-4 -my-1 min-h-0 flex-1 scrollbar-thin overflow-y-auto overscroll-contain px-4 py-1',
            // While more items are hidden below, the list fades out towards the button.
            hasMoreItemsBelow && 'mask-fade-bottom',
          )}
        >
          <SidebarTree
            items={SIDEBAR_TREE}
            activeItemId={activeItemId}
            activeSection={activeSection}
            initiallyOpenItemIds={getInitiallyOpenItemIds(activeCategory)}
            onNavigate={handleTreeNavigate}
          />
        </div>
        <div className="flex flex-none flex-col gap-4">
          <Button
            variant="light"
            size="touch"
            href={CONTACT_HREF}
            onClick={() => setIsMenuOpen(false)}
            className="w-full"
          >
            {UI.sidebar.contactButton}
          </Button>
        </div>
      </div>

      {/* Desktop only: the collapsed icon rail. */}
      {isCollapsed && (
        <div className="hidden flex-1 flex-col items-center gap-6 desktop:flex">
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
          <RailTooltip label={UI.sidebar.contactButtonTooltip} tone="contact">
            <Button
              variant="light"
              size="icon"
              href={CONTACT_HREF}
              aria-label={UI.sidebar.contactButton}
            >
              <Icon name="mail" size={18} />
            </Button>
          </RailTooltip>
        </div>
      )}
    </nav>
  );
}
