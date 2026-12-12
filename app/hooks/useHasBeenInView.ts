import { useEffect, useState, type RefObject } from 'react';

/**
 * True from the moment the given share of the element is in view, and stays true.
 * Starts false, so the prerendered HTML matches the first render in the browser.
 */
export function useHasBeenInView(ref: RefObject<HTMLElement | null>, threshold = 0.25): boolean {
  const [hasBeenInView, setHasBeenInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setHasBeenInView(true);
        observer.disconnect();
      },
      { threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return hasBeenInView;
}
