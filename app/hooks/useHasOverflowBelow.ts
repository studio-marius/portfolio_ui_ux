import { type RefObject, useEffect, useState } from 'react';

/** Below this many pixels of hidden content the list counts as scrolled to the end. */
const END_TOLERANCE = 2;

/**
 * Whether a scroll container has more content below what is visible.
 * Updates on scroll and when the container or its content changes size (a group opening).
 * Starts as false, so the prerendered HTML and the first browser render match.
 */
export function useHasOverflowBelow(scrollerRef: RefObject<HTMLElement | null>): boolean {
  const [hasOverflowBelow, setHasOverflowBelow] = useState(false);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const update = () => {
      const hiddenBelow = scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop;
      setHasOverflowBelow(hiddenBelow > END_TOLERANCE);
    };

    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(scroller);
    for (const child of scroller.children) resizeObserver.observe(child);

    scroller.addEventListener('scroll', update, { passive: true });
    update();

    return () => {
      resizeObserver.disconnect();
      scroller.removeEventListener('scroll', update);
    };
  }, [scrollerRef]);

  return hasOverflowBelow;
}
