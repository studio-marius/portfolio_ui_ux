import { useCallback } from 'react';
import { prefersReducedMotion } from '@/utils/motion';

/** Hash targets that scroll to a different element, as in the sketch: Contact shows the whole About section. */
const SCROLL_TARGET_OVERRIDES: Record<string, string> = {
  contact: 'about',
};

/**
 * Returns a function that scrolls a home page section into view.
 * Smooth unless the visitor prefers reduced motion. The offset comes from each
 * section's `scroll-margin-top`, so it works for the scrolling panel and the window.
 * Returns false when the section is not on the current page.
 */
export function useSectionScroll(): (sectionId: string) => boolean {
  return useCallback((sectionId: string) => {
    const targetId = SCROLL_TARGET_OVERRIDES[sectionId] ?? sectionId;
    const target = document.getElementById(targetId);
    if (!target) return false;
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    return true;
  }, []);
}
