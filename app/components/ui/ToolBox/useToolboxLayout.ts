import { useLayoutEffect, useRef, useState } from 'react';
import { isSamePacking, packToolRows } from './packToolRows';

/** Space between cards in a row, in px. Also passed to the CSS so both always agree. */
export const CARD_GAP = 8;

/**
 * Used before anything is measured (the prerendered HTML): a phone-sized box, so no row can
 * be wider than the real box. Wider boxes get fewer rows once measured.
 */
const ESTIMATED_INNER_WIDTH = 270;
const ESTIMATED_CHARACTER_WIDTH = 6.8;
const CARD_PADDING_X = 20;
const CARD_MIN_WIDTH = 64;

function estimateCardWidth(name: string): number {
  return Math.max(
    CARD_MIN_WIDTH,
    Math.ceil(name.length * ESTIMATED_CHARACTER_WIDTH) + CARD_PADDING_X,
  );
}

/**
 * Decides which cards share a row. The first render uses estimated widths, so the server and
 * the browser render the same HTML. Before the first paint in the browser the real widths are
 * measured and the rows packed again, and again whenever the box or a card changes size
 * (fonts loading, resizing).
 */
export function useToolboxLayout(names: string[]) {
  const toolsRef = useRef<HTMLDivElement>(null);
  const [rows, setRows] = useState(() =>
    packToolRows(names.map(estimateCardWidth), ESTIMATED_INNER_WIDTH, CARD_GAP),
  );

  useLayoutEffect(() => {
    const toolsElement = toolsRef.current;
    if (!toolsElement) return;
    const cardElements = Array.from(
      toolsElement.querySelectorAll<HTMLElement>('[data-card-index]'),
    );

    const measure = () => {
      const widths: number[] = [];
      for (const cardElement of cardElements) {
        widths[Number(cardElement.dataset.cardIndex)] = cardElement.offsetWidth;
      }
      const packed = packToolRows(widths, toolsElement.clientWidth, CARD_GAP);
      setRows((current) => (isSamePacking(current, packed) ? current : packed));
    };

    // Measured right away too: ResizeObserver reports only at the next rendering step, which a
    // browser may paint first (Safari did), showing the estimated rows for a frame.
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(toolsElement);
    for (const cardElement of cardElements) observer.observe(cardElement);
    return () => observer.disconnect();
  }, [rows, names.length]);

  return { rows, toolsRef };
}
