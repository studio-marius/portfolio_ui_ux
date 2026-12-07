import type { ReactNode } from 'react';
import { useNoteSwing } from '@/hooks/useNoteSwing';
import { classNames } from '@/utils/classNames';

/** `note`: a note with a title and a list, e.g. "Achieved". `label`: one short word or two. */
export type StickyNoteSize = 'note' | 'label';

const PAPER_SIZE_CLASSES: Record<StickyNoteSize, string> = {
  note: 'px-4 pt-5 pb-3',
  label: 'px-3.5 pt-4 pb-2.5',
};

const TAPE_SIZE_CLASSES: Record<StickyNoteSize, string> = {
  note: '-top-2.5 h-5 w-16',
  label: '-top-2 h-4 w-12',
};

export type StickyNoteProps = {
  size: StickyNoteSize;
  children: ReactNode;
};

/**
 * Yellow sticky note with a strip of tape over its top edge. When the pointer arrives, the paper
 * swings gently from the tape. Position and tilt come from the parent.
 */
export function StickyNote({ size, children }: StickyNoteProps) {
  const { ref: paperRef, handlePointerEnter } = useNoteSwing<HTMLDivElement>();

  return (
    <div className="relative" onPointerEnter={handlePointerEnter}>
      {/* The paper hangs from the tape, so it swings around its top edge. */}
      <div
        ref={paperRef}
        className={classNames(
          'origin-top rounded-xs bg-sticky-note text-ink shadow-note',
          PAPER_SIZE_CLASSES[size],
        )}
      >
        {children}
      </div>
      {/* The tape lies outside the paper, so it never moves. */}
      <span
        aria-hidden="true"
        className={classNames(
          'absolute left-1/2 -translate-x-1/2 -rotate-3 bg-note-tape',
          TAPE_SIZE_CLASSES[size],
        )}
      />
    </div>
  );
}
