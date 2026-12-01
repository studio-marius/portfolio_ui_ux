import { type RefObject, useEffect, useState } from 'react';
import type { NavSectionId } from '@/types/navigation';

/** Section elements on the home page and the nav entry each one activates. */
const SPY_TARGETS: Array<{ elementId: string; section: NavSectionId }> = [
  { elementId: 'projects', section: 'projects' },
  { elementId: 'skills', section: 'skills' },
  { elementId: 'about', section: 'contact' },
];

/** A section counts as active once its top is this close to the top of the viewport. */
const ACTIVATION_OFFSET = 200;
const BOTTOM_TOLERANCE = 4;

/**
 * Tracks which home page section is in view.
 * On desktop the paper panel scrolls, on mobile the window does, so both are watched.
 */
export function useScrollSpy(
  scrollerRef: RefObject<HTMLElement | null>,
  isEnabled: boolean,
): NavSectionId {
  const [activeSection, setActiveSection] = useState<NavSectionId>('projects');

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!isEnabled || !scroller) return;

    const handleScroll = () => {
      const isPanelScrolling = getComputedStyle(scroller).overflowY === 'auto';
      const viewportTop = isPanelScrolling ? scroller.getBoundingClientRect().top : 0;

      let current: NavSectionId = 'projects';
      for (const target of SPY_TARGETS) {
        const element = document.getElementById(target.elementId);
        if (element && element.getBoundingClientRect().top - viewportTop <= ACTIVATION_OFFSET) {
          current = target.section;
        }
      }

      const isAtEnd = isPanelScrolling
        ? scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - BOTTOM_TOLERANCE
        : window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - BOTTOM_TOLERANCE;
      if (isAtEnd) current = 'contact';

      setActiveSection(current);
    };

    scroller.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      scroller.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [scrollerRef, isEnabled]);

  return activeSection;
}
