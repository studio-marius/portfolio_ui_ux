import { type RefObject, useEffect } from 'react';
import { useLocation } from 'react-router';

/**
 * Scrolls the paper panel back to the top when the page changes.
 * React Router's ScrollRestoration only handles the window, but on desktop the
 * panel is the scroll container. Links with a hash are left to the router,
 * which scrolls the target element into view.
 */
export function useScrollReset(scrollerRef: RefObject<HTMLElement | null>): void {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    scrollerRef.current?.scrollTo({ top: 0 });
  }, [pathname, hash, scrollerRef]);
}
