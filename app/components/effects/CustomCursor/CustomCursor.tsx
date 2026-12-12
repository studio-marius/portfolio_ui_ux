import { useEffect, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { UI } from '@/content/ui';
import { classNames } from '@/utils/classNames';

/**
 * Elements opt in with `data-cursor="<kind>"`: linked cards show "View",
 * the closed toolbox invites a look inside.
 */
export type CursorKind = 'view' | 'toolbox';

const CURSOR_SELECTOR = '[data-cursor]';
const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';

const CURSOR_KINDS: Record<CursorKind, { label: string; hasArrow: boolean; colorClasses: string }> =
  {
    view: {
      label: UI.cursor.viewLabel,
      hasArrow: true,
      colorClasses: 'bg-accent shadow-accent-deep',
    },
    toolbox: {
      label: UI.cursor.toolboxLabel,
      hasArrow: false,
      colorClasses: 'bg-shell shadow-shell-edge',
    },
  };

function isCursorKind(value: string | undefined): value is CursorKind {
  return value !== undefined && value in CURSOR_KINDS;
}

/** The cursor kind asked for by the hovered element or its nearest ancestor that sets one. */
function getCursorKind(target: EventTarget | null): CursorKind | undefined {
  if (!(target instanceof Element)) return undefined;
  const kind = target.closest<HTMLElement>(CURSOR_SELECTOR)?.dataset.cursor;
  return isCursorKind(kind) ? kind : undefined;
}

/**
 * Decorative label that follows the pointer over elements that ask for it. The pointer itself
 * stays the normal one (the hand over links and buttons); the label sits below and to its right.
 * Fine pointers only. Keyboard and touch users get every function without it.
 */
export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isOverTarget, setIsOverTarget] = useState(false);
  // Kept after leaving a target, so the label doesn't change while the cursor fades out.
  const [cursorKind, setCursorKind] = useState<CursorKind>('view');
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    if (!window.matchMedia(FINE_POINTER_QUERY).matches) return;

    const handlePointerMove = (event: PointerEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
      const kind = getCursorKind(event.target);
      setIsOverTarget(kind !== undefined);
      if (kind) setCursorKind(kind);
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

  const cursor = CURSOR_KINDS[cursorKind];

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
        <span
          className={classNames(
            'absolute top-6 left-5 inline-flex -rotate-3 items-center gap-1.25 rounded-lg rounded-tl-xs px-2.25 pt-1 pb-1.25 font-mono text-label font-medium tracking-label whitespace-nowrap text-card uppercase shadow-lip-sm',
            cursor.colorClasses,
          )}
        >
          {cursor.label}
          {cursor.hasArrow && <Icon name="arrowUpRight" size={11} strokeWidth={3} />}
        </span>
      </div>
    </div>
  );
}
