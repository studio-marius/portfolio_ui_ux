import { type PointerEvent, useState } from 'react';
import { randomBetween, randomSign } from '@/utils/motion';

/** Rows opt in with this attribute. Its value is the row's index. */
export const HOVER_PREVIEW_INDEX_ATTRIBUTE = 'data-row-index';

/** The preview sits slightly below and right of the pointer. */
const POINTER_OFFSET_X = 18;
const POINTER_OFFSET_Y = 14;
const DEFAULT_ROTATION = -3;
const MIN_TILT = 2;
const MAX_TILT = 7;

export type HoverPreviewState = {
  activeIndex: number | undefined;
  isVisible: boolean;
  x: number;
  y: number;
  /** Tilt in degrees, picked at random each time a new row is entered. */
  rotation: number;
  handlePointerMove: (event: PointerEvent<HTMLElement>) => void;
  handlePointerLeave: () => void;
};

/** A preview card that follows the mouse over rows marked with `data-row-index`. */
export function useHoverPreview(): HoverPreviewState {
  const [activeIndex, setActiveIndex] = useState<number | undefined>(undefined);
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState(DEFAULT_ROTATION);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    const row =
      event.target instanceof Element
        ? event.target.closest(`[${HOVER_PREVIEW_INDEX_ATTRIBUTE}]`)
        : null;

    if (!row) {
      setIsVisible(false);
      return;
    }

    const index = Number(row.getAttribute(HOVER_PREVIEW_INDEX_ATTRIBUTE));
    if (!isVisible || index !== activeIndex) {
      const tilt = Math.round(randomSign() * randomBetween(MIN_TILT, MAX_TILT) * 10) / 10;
      setRotation(tilt);
    }
    setActiveIndex(index);
    setIsVisible(true);
    setPosition({ x: event.clientX + POINTER_OFFSET_X, y: event.clientY + POINTER_OFFSET_Y });
  };

  const handlePointerLeave = () => {
    setIsVisible(false);
  };

  return {
    activeIndex,
    isVisible,
    x: position.x,
    y: position.y,
    rotation,
    handlePointerMove,
    handlePointerLeave,
  };
}
