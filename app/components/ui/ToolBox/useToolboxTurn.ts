import { useEffect, type RefObject } from 'react';

/** How far the box turns, in degrees, when the pointer is at the edge of the toolbox area. */
const MAX_TURN_LEFT_RIGHT = 4;
const MAX_TURN_UP_DOWN = 2;

/** Spring that moves the angles: a quick follow with a small settle. */
const STIFFNESS = 140;
const DAMPING = 16;
/** Below these the spring counts as at rest and stops asking for frames. */
const REST_DISTANCE = 0.01;
const REST_SPEED = 0.01;
/** Longest step the spring takes, so a slow frame cannot make it jump. */
const MAX_STEP_SECONDS = 1 / 30;

/** Only for a mouse or trackpad, and only when the visitor allows motion. */
const CAN_TURN_QUERY =
  '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

type Axis = { value: number; speed: number; target: number };

function clamp(value: number): number {
  return Math.max(-1, Math.min(1, value));
}

/** One spring step; returns whether the axis is still moving. */
function stepAxis(axis: Axis, seconds: number): boolean {
  const force = STIFFNESS * (axis.target - axis.value) - DAMPING * axis.speed;
  axis.speed += force * seconds;
  axis.value += axis.speed * seconds;
  const isResting =
    Math.abs(axis.target - axis.value) < REST_DISTANCE && Math.abs(axis.speed) < REST_SPEED;
  if (isResting) {
    axis.value = axis.target;
    axis.speed = 0;
  }
  return !isResting;
}

/**
 * Turns the toolbox towards the mouse like a real object: while the pointer is over `areaRef`,
 * the box's front turns to face it (left/right and a little up/down), and when the pointer
 * leaves it swings back. Sets `--tb-turn-y` (left/right) and `--tb-turn-x` (up/down) in degrees
 * on the area; toolbox.css turns the box with them. Writes custom properties directly, so the
 * pointer never re-renders the component.
 */
export function useToolboxTurn(areaRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const area = areaRef.current;
    if (!area) return;
    const canTurn = window.matchMedia(CAN_TURN_QUERY);
    const leftRight: Axis = { value: 0, speed: 0, target: 0 };
    const upDown: Axis = { value: 0, speed: 0, target: 0 };
    let frame = 0;
    let lastTime = 0;

    const write = () => {
      area.style.setProperty('--tb-turn-y', leftRight.value.toFixed(3));
      area.style.setProperty('--tb-turn-x', upDown.value.toFixed(3));
    };

    const tick = (time: number) => {
      const seconds = lastTime ? Math.min((time - lastTime) / 1000, MAX_STEP_SECONDS) : 1 / 60;
      lastTime = time;
      const isMovingLeftRight = stepAxis(leftRight, seconds);
      const isMovingUpDown = stepAxis(upDown, seconds);
      write();
      if (isMovingLeftRight || isMovingUpDown) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
        lastTime = 0;
      }
    };

    const startSpring = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !canTurn.matches) return;
      const rect = area.getBoundingClientRect();
      // -1 at the left or top edge of the area, 1 at the right or bottom edge.
      const offsetX = clamp((event.clientX - rect.left) / (rect.width / 2) - 1);
      const offsetY = clamp((event.clientY - rect.top) / (rect.height / 2) - 1);
      leftRight.target = offsetX * MAX_TURN_LEFT_RIGHT;
      // Pointer above the middle: the front tips up towards it.
      upDown.target = -offsetY * MAX_TURN_UP_DOWN;
      startSpring();
    };

    const handlePointerLeave = () => {
      leftRight.target = 0;
      upDown.target = 0;
      startSpring();
    };

    // Reduced motion switched on mid-hover: stand still at once.
    const handlePreferenceChange = () => {
      if (canTurn.matches) return;
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      for (const axis of [leftRight, upDown])
        Object.assign(axis, { value: 0, speed: 0, target: 0 });
      write();
    };

    area.addEventListener('pointermove', handlePointerMove);
    area.addEventListener('pointerleave', handlePointerLeave);
    canTurn.addEventListener('change', handlePreferenceChange);
    return () => {
      area.removeEventListener('pointermove', handlePointerMove);
      area.removeEventListener('pointerleave', handlePointerLeave);
      canTurn.removeEventListener('change', handlePreferenceChange);
      cancelAnimationFrame(frame);
    };
  }, [areaRef]);
}
