import { type ReactNode, useRef } from 'react';
import { useLocation, useParams } from 'react-router';
import { CustomCursor } from '@/components/effects/CustomCursor';
import { Sidebar } from '@/components/layout/Sidebar';
import { MonoCaption } from '@/components/ui/MonoCaption';
import { PROJECTS } from '@/content/projects';
import { SITE_OWNER } from '@/content/site';
import { UI } from '@/content/ui';
import { ProjectFilterContext, useProjectFilter } from '@/hooks/useProjectFilter';
import { useScrollReset } from '@/hooks/useScrollReset';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { getProjectItemId } from '@/utils/navigation';
import { HOME_PATH } from '@/utils/paths';
import { getProjectBySlug } from '@/utils/projectSelectors';

export const MAIN_CONTENT_ID = 'main';

export type AppShellProps = {
  children: ReactNode;
};

/**
 * Dark outer shell shared by every page: sidebar, the light paper panel and the custom cursor.
 * The contact sheet (business card) is parked for now; "Get in touch" opens an email instead.
 * On desktop the shell fills the viewport and the panel scrolls. At 860px and
 * below it becomes a normal scrolling page.
 */
export function AppShell({ children }: AppShellProps) {
  const { pathname } = useLocation();
  const { slug } = useParams();
  const scrollerRef = useRef<HTMLElement>(null);
  const projectFilter = useProjectFilter(PROJECTS);

  const isHomePage = pathname === HOME_PATH;
  const project = getProjectBySlug(slug);
  const spySection = useScrollSpy(scrollerRef, isHomePage);
  useScrollReset(scrollerRef);

  const activeSection = isHomePage ? spySection : project ? 'projects' : undefined;
  const activeItemId = isHomePage
    ? spySection
    : project
      ? getProjectItemId(project.slug)
      : undefined;

  return (
    <div className="flex flex-wrap bg-shell-paper pr-2 pb-2 font-sans text-body text-ink desktop:h-screen desktop:overflow-hidden desktop:pt-2 desktop:pr-4">
      <a
        href={`#${MAIN_CONTENT_ID}`}
        className="sr-only rounded-md bg-card px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
      >
        {UI.skipLink}
      </a>

      <div className="sticky top-0 z-30 flex h-18 w-full flex-none flex-col self-start *:min-h-0 desktop:top-2 desktop:z-20 desktop:h-shell desktop:w-auto desktop:*:flex-1">
        <Sidebar
          isHomePage={isHomePage}
          activeItemId={activeItemId}
          activeSection={activeSection}
          activeCategory={project?.category}
          onSelectProjectFilter={projectFilter.selectFilter}
        />
      </div>

      <main
        id={MAIN_CONTENT_ID}
        ref={scrollerRef}
        tabIndex={-1}
        className="@container min-w-0 grow-999 basis-140 scrollbar-thin rounded-2xl bg-paper px-10 pt-8 pb-8 focus:outline-none desktop:h-shell desktop:overflow-x-hidden desktop:overflow-y-auto"
      >
        <ProjectFilterContext value={projectFilter}>{children}</ProjectFilterContext>
        {/* Site name, copyright and email in three columns. Stacked and centred on phones. */}
        <footer className="mx-auto mt-24 flex w-full max-w-content flex-col items-center gap-2 border-t border-border-soft pt-6 text-center desktop:grid desktop:grid-cols-3 desktop:items-baseline">
          <MonoCaption as="p" className="desktop:text-left">
            {UI.footer.siteLabel}
          </MonoCaption>
          <MonoCaption as="p">{UI.footer.copyright}</MonoCaption>
          <MonoCaption as="p" className="desktop:text-right">
            <a
              href={`mailto:${SITE_OWNER.email}`}
              className="text-inherit underline underline-offset-2 transition-colors duration-120 ease-out hover:text-ink"
            >
              {SITE_OWNER.email}
            </a>
          </MonoCaption>
        </footer>
      </main>

      <CustomCursor />
    </div>
  );
}
