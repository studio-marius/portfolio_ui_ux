import { useEffect, type RefObject } from 'react';

/** How far the box may follow the pointer, in px, when the pointer is at the area's edge. */
const MAX_PULL_X = 10;
const MAX_PULL_Y = 6;

/** Only for a mouse or trackpad, and only when the visitor allows motion. */
const CAN_PULL_QUERY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

function clamp(value: number): number {
  return Math.max(-1, Math.min(1, value));
}

/**
 * Makes an element slightly magnetic: while the pointer is over `areaRef`, `--tb-pull-x` and
 * `--tb-pull-y` on it move towards the pointer, and back to 0 when it leaves. The CSS decides
 * what moves and how smoothly. Writes custom properties directly, so moving the pointer never
 * re-renders the component.
 */
export function useMagneticPull(areaRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const area = areaRef.current;
    if (!area) return;
    const canPull = window.matchMedia(CAN_PULL_QUERY);
    let frame = 0;
    let pointer: { x: number; y: number } | undefined;

    const setPull = (x: number, y: number) => {
      area.style.setProperty('--tb-pull-x', `${x.toFixed(2)}px`);
      area.style.setProperty('--tb-pull-y', `${y.toFixed(2)}px`);
    };

    const applyPull = () => {
      frame = 0;
      if (!pointer) return;
      const rect = area.getBoundingClientRect();
      // -1 at the left or top edge of the area, 1 at the right or bottom edge.
      const offsetX = clamp((pointer.x - rect.left) / (rect.width / 2) - 1);
      const offsetY = clamp((pointer.y - rect.top) / (rect.height / 2) - 1);
      setPull(offsetX * MAX_PULL_X, offsetY * MAX_PULL_Y);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !canPull.matches) return;
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(applyPull);
    };

    const handlePointerLeave = () => {
      pointer = undefined;
      cancelAnimationFrame(frame);
      frame = 0;
      setPull(0, 0);
    };

    area.addEventListener('pointermove', handlePointerMove);
    area.addEventListener('pointerleave', handlePointerLeave);
    canPull.addEventListener('change', handlePointerLeave);
    return () => {
      area.removeEventListener('pointermove', handlePointerMove);
      area.removeEventListener('pointerleave', handlePointerLeave);
      canPull.removeEventListener('change', handlePointerLeave);
      cancelAnimationFrame(frame);
    };
  }, [areaRef]);
}
