import { type ReactNode, useCallback, useRef, useState } from 'react';
import { useLocation, useParams } from 'react-router';
import { ContactSheet } from '@/components/contact/ContactSheet';
import { ConfettiBurst } from '@/components/effects/ConfettiBurst';
import { CustomCursor } from '@/components/effects/CustomCursor';
import { Sidebar } from '@/components/layout/Sidebar';
import { UI } from '@/content/ui';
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
 * Dark outer shell shared by every page: sidebar, the light paper panel,
 * the contact card, the custom cursor and the confetti layer.
 * On desktop the shell fills the viewport and the panel scrolls. At 860px and
 * below it becomes a normal scrolling page.
 */
export function AppShell({ children }: AppShellProps) {
  const { pathname } = useLocation();
  const { slug } = useParams();
  const scrollerRef = useRef<HTMLElement>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contactDialog, setContactDialog] = useState<HTMLDialogElement | null>(null);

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

  const openContact = useCallback(() => setIsContactOpen(true), []);
  const closeContact = useCallback(() => setIsContactOpen(false), []);

  return (
    <div className="flex flex-wrap bg-shell-texture p-2 pl-0 font-sans text-body text-ink desktop:h-screen desktop:overflow-hidden">
      <a
        href={`#${MAIN_CONTENT_ID}`}
        className="sr-only rounded-md bg-card px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
      >
        {UI.skipLink}
      </a>

      <div className="flex flex-none flex-col self-start *:min-h-0 *:flex-1 desktop:sticky desktop:top-2 desktop:h-shell">
        <Sidebar
          isHomePage={isHomePage}
          activeItemId={activeItemId}
          activeSection={activeSection}
          activeCategory={project?.category}
          onContact={openContact}
        />
      </div>

      <main
        id={MAIN_CONTENT_ID}
        ref={scrollerRef}
        tabIndex={-1}
        className="@container min-w-0 grow-999 basis-140 scrollbar-thin rounded-2xl bg-paper bg-paper-texture px-10 pt-8 pb-16 focus:outline-none desktop:h-shell desktop:overflow-y-auto"
      >
        {children}
      </main>

      <ContactSheet
        isOpen={isContactOpen}
        onClose={closeContact}
        onDialogChange={setContactDialog}
      />
      <CustomCursor />
      <ConfettiBurst overlayContainer={isContactOpen ? contactDialog : null} />
    </div>
  );
}
