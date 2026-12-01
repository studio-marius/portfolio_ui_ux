import { useEffect, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { UI } from '@/content/ui';
import { classNames } from '@/utils/classNames';

/** Elements that show the "View" cursor while hovered. Set by linked cards. */
const VIEW_CURSOR_SELECTOR = '[data-cursor="view"]';
const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';

/**
 * Decorative "View" cursor that replaces the pointer over linked cards.
 * Fine pointers only. Keyboard and touch users get every function without it.
 */
export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isOverTarget, setIsOverTarget] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    if (!window.matchMedia(FINE_POINTER_QUERY).matches) return;

    const handlePointerMove = (event: PointerEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
      setIsOverTarget(
        event.target instanceof Element && event.target.closest(VIEW_CURSOR_SELECTOR) !== null,
      );
    };
    const handlePointerDown = () => setIsPressed(true);
    const handlePointerUp = () => setIsPressed(false);
    const handlePointerLeave = () => setIsOverTarget(false);

    const root = document.documentElement;
    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('pointerup', handlePointerUp);
    root.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointerup', handlePointerUp);
      root.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  const innerStateClasses = isPressed
    ? 'scale-88 -rotate-6'
    : isOverTarget
      ? 'scale-100 rotate-0'
      : 'scale-50 -rotate-12';

  return (
    <div
      aria-hidden="true"
      className={classNames(
        'pointer-events-none fixed top-0 left-0 z-50 hidden transition-opacity duration-120 ease-out will-change-transform pointer-fine:block',
        isOverTarget ? 'opacity-100' : 'opacity-0',
      )}
      style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
    >
      <div
        className={classNames(
          'absolute top-0 left-0 origin-top-left transition-transform duration-300 ease-spring',
          innerStateClasses,
        )}
      >
        <svg
          width="24"
          height="26"
          viewBox="0 0 24 26"
          className="absolute -top-0.5 -left-0.75 drop-shadow-cursor"
        >
          <path
            d="M3.5 2.5 L20 11 L12.6 13.3 L9.4 20.6 Z"
            className="fill-accent stroke-card"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
        <span className="absolute top-5 left-4 inline-flex -rotate-3 items-center gap-1.25 rounded-lg rounded-tl-xs bg-accent px-2.25 pt-1 pb-1.25 font-mono text-label font-medium tracking-label whitespace-nowrap text-card uppercase shadow-lip-sm shadow-accent-deep">
          {UI.cursor.viewLabel}
          <Icon name="arrowUpRight" size={11} strokeWidth={3} />
        </span>
      </div>
    </div>
  );
}
