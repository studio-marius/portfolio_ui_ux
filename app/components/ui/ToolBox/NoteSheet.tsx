import type { CSSProperties, MouseEvent, Ref } from 'react';
import type { ToolboxNote } from './Toolbox';

export type NoteSheetProps = {
  note: ToolboxNote;
  /** The method pinned by a click or tap, if any. */
  pinnedMethod: string | undefined;
  /** 0 = tucked behind the box, 1 = beside it. Animated by useToolboxAnimation. */
  initialProgress: number;
  noteRef: Ref<HTMLDivElement>;
  onPreviewMethod: (method: string | undefined) => void;
  onPinMethod: (method: string) => void;
  /** A click on the paper itself (not on a method), used to open the closed box. */
  onPaperClick: () => void;
};

/**
 * A job sheet taped beside the toolbox, listing the methods that do not fit in the box. Each
 * method is a button: hovering or focusing it lifts the tools it is done with, a click or tap
 * pins that. Screen readers hear the tools along with the method's name.
 */
export function NoteSheet({
  note,
  pinnedMethod,
  initialProgress,
  noteRef,
  onPreviewMethod,
  onPinMethod,
  onPaperClick,
}: NoteSheetProps) {
  const handlePaperClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.closest('button')) return;
    onPaperClick();
  };

  return (
    // A click on the paper is a shortcut for pointer users; keyboard users open the box with
    // its button or with a method.
    <div
      ref={noteRef}
      className="tb-note"
      style={{ '--note-p': initialProgress } as CSSProperties}
      onClick={handlePaperClick}
    >
      <div className="tb-note__paper">
        <p className="tb-note__title" aria-hidden="true">
          {note.title}
        </p>
        <ul className="tb-note__list" aria-label={note.title}>
          {note.methods.map((method) => (
            <li key={method.name}>
              <button
                type="button"
                className="tb-note__method"
                aria-pressed={pinnedMethod === method.name}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') onPreviewMethod(method.name);
                }}
                onPointerLeave={() => onPreviewMethod(undefined)}
                onFocus={() => onPreviewMethod(method.name)}
                onBlur={() => onPreviewMethod(undefined)}
                onClick={() => onPinMethod(method.name)}
              >
                <span className="tb-note__check" aria-hidden="true" />
                {method.name}
                <span className="tb-visually-hidden">: {method.tools.join(', ')}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
