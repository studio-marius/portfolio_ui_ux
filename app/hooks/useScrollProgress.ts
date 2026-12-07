import { useEffect, type RefObject } from 'react';
import { prefersReducedMotion } from '@/utils/motion';

/**
 * Writes `--scroll-p` on the element: -1 while its centre is at the top of the viewport, 0 in
 * the middle, 1 at the bottom. The parallax-* utilities read it. Listens to every scroll on the
 * page, so it works in the desktop panel (which scrolls itself) and on the scrolling mobile page.
 * Does nothing when the user prefers reduced motion.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const halfView = window.innerHeight / 2;
      const progress = (rect.top + rect.height / 2 - halfView) / (halfView + rect.height / 2);
      element.style.setProperty('--scroll-p', Math.max(-1, Math.min(1, progress)).toFixed(3));
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    document.addEventListener('scroll', scheduleUpdate, { capture: true, passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      document.removeEventListener('scroll', scheduleUpdate, { capture: true });
      window.removeEventListener('resize', scheduleUpdate);
      cancelAnimationFrame(frame);
      element.style.removeProperty('--scroll-p');
    };
  }, [ref]);
}
