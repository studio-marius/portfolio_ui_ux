import { useEffect, type RefObject } from 'react';
import { prefersReducedMotion } from '@/utils/motion';

const REVEAL_KEYFRAMES: Keyframe[] = [
  { opacity: 0, transform: 'translateY(56px)' },
  { opacity: 1, transform: 'none' },
];
const REVEAL_TIMING: KeyframeAnimationOptions = {
  duration: 900,
  easing: 'cubic-bezier(0.2, 0, 0, 1)',
  fill: 'both',
};

/**
 * Lets the element rise into view once, the first time it scrolls into the viewport. Only
 * elements still below the fold after loading take part, so nothing on screen ever blinks, and
 * the prerendered HTML always shows everything. Does nothing when the user prefers reduced motion.
 */
export function useRevealOnScroll(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    // Paused on its first frame: hidden until it is played.
    const animation = element.animate(REVEAL_KEYFRAMES, REVEAL_TIMING);
    animation.pause();
    animation.onfinish = () => animation.cancel();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        animation.play();
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      animation.cancel();
    };
  }, [ref]);
}
