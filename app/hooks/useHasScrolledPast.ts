import { useEffect, useState, type RefObject } from 'react';

/**
 * True once the element has scrolled out of view upwards, false while it is visible or still
 * below. Works for the desktop panel that scrolls on its own as well as the scrolling page on
 * phones, since the observer sees what the scroll container clips. Starts false, so the
 * prerendered HTML matches the first render in the browser.
 */
export function useHasScrolledPast(ref: RefObject<HTMLElement | null>): boolean {
  const [hasScrolledPast, setHasScrolledPast] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      // Out of view with its top above the viewport: it lies above, not below.
      setHasScrolledPast(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return hasScrolledPast;
}
