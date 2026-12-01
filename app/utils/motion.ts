export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/** Whether the visitor asked for reduced motion. Only call in effects or event handlers. */
export function prefersReducedMotion(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

/** Returns a random number between `min` (inclusive) and `max` (exclusive). Event handlers only. */
export function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

/** Returns -1 or 1 at random. Event handlers only. */
export function randomSign(): -1 | 1 {
  return Math.random() < 0.5 ? -1 : 1;
}
