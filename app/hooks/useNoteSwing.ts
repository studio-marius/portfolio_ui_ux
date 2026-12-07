import { useRef } from 'react';

const SWING_ID = 'note-swing';

/* A nudge, then a swing that loses a bit of height each way until the note hangs still. */
const SWING_KEYFRAMES: Keyframe[] = [
  { rotate: '0deg', easing: 'ease-out' },
  { rotate: '1.8deg', offset: 0.16, easing: 'ease-in-out' },
  { rotate: '-1.1deg', offset: 0.38, easing: 'ease-in-out' },
  { rotate: '0.6deg', offset: 0.58, easing: 'ease-in-out' },
  { rotate: '-0.25deg', offset: 0.76, easing: 'ease-in-out' },
  { rotate: '0deg' },
];
const SWING_DURATION = 1300;

/**
 * Swings an element around its transform origin when the pointer arrives, like a sheet hanging
 * from a strip of tape. Plays once per arrival and is not restarted while it still swings.
 * Does nothing when the user prefers reduced motion.
 */
export function useNoteSwing<Element extends HTMLElement>() {
  const ref = useRef<Element>(null);

  const handlePointerEnter = () => {
    const element = ref.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const isSwinging = element
      .getAnimations()
      .some((animation) => animation.id === SWING_ID && animation.playState === 'running');
    if (isSwinging) return;
    const animation = element.animate(SWING_KEYFRAMES, { duration: SWING_DURATION });
    animation.id = SWING_ID;
  };

  return { ref, handlePointerEnter };
}
