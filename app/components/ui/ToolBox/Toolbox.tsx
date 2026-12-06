import {
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { ToolboxCard } from './ToolboxCard';
import { useMagneticPull } from './useMagneticPull';
import { useToolboxAnimation } from './useToolboxAnimation';
import { CARD_GAP, useToolboxLayout } from './useToolboxLayout';
import './toolbox.css';

export type Tool = {
  name: string;
  /** URL of an SVG/PNG (e.g. an imported asset) or any React node */
  icon?: string | ReactNode;
  href?: string;
};

export type ToolboxProps = {
  tools: Tool[];
  title?: string;
  owner?: string;
  defaultOpen?: boolean;
  className?: string;
};

const TEXT = {
  ownerLabel: 'Property of',
  toolCount: (count: number) => `${count} ${count === 1 ? 'tool' : 'tools'}`,
};

/** Logo cards and name cards need different room; `mixed` leaves room for both. */
function toolsCardStyle(tools: Tool[]): 'logos' | 'names' | 'mixed' {
  if (tools.every((tool) => tool.icon)) return 'logos';
  if (tools.every((tool) => !tool.icon)) return 'names';
  return 'mixed';
}

/** Inline custom properties (React's style type does not know `--name` keys). */
function cssVariables(values: Record<`--${string}`, string | number>): CSSProperties {
  return values as CSSProperties;
}

/**
 * A red steel toolbox drawn in CSS 3D. The front of the box is the toggle button: the hasp
 * flips up, the lid swings open and the tools rise out of the box on cards showing their logo
 * (or their name, for tools without one). The box leans slightly towards the mouse pointer. Escape closes it and returns focus to the button.
 */
export function Toolbox({ tools, title = 'Toolkit', owner, defaultOpen = false, className }: ToolboxProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  // Parts start where the first render draws them; afterwards only the animation moves them.
  const [initialProgress] = useState(defaultOpen ? 1 : 0);
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const lidRef = useRef<HTMLDivElement>(null);
  const haspRef = useRef<HTMLSpanElement>(null);
  const rowElementsRef = useRef(new Map<number, HTMLElement>());
  const { rows, toolsRef } = useToolboxLayout(tools.map((tool) => tool.name));

  useMagneticPull(rootRef);
  useToolboxAnimation({
    isOpen,
    rowCount: rows.length,
    lidRef,
    haspRef,
    bumpRef: stageRef,
    rowElementsRef,
  });

  const handleToggle = () => {
    // Focus on a card would be lost when the list becomes inert, so it moves to the button.
    if (isOpen && listRef.current?.contains(document.activeElement)) buttonRef.current?.focus();
    setIsOpen(!isOpen);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Escape' || !isOpen) return;
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div
      ref={rootRef}
      className={['tb', className].filter(Boolean).join(' ')}
      data-open={isOpen || undefined}
      data-rows={rows.length}
      data-cards={toolsCardStyle(tools)}
      style={cssVariables({ '--tb-rows': Math.max(rows.length, 1), '--tb-card-gap': `${CARD_GAP}px` })}
      onKeyDown={handleKeyDown}
    >
      <div ref={stageRef} className="tb-stage" style={cssVariables({ '--bump': 0 })}>
        <div className="tb-shadow" aria-hidden="true" />
        <div className="tb-tilt">
          <div className="tb-body">
            <button
              ref={buttonRef}
              type="button"
              className="tb-face tb-front"
              aria-expanded={isOpen}
              aria-controls={listId}
              onClick={handleToggle}
            >
              <span className="tb-nameplate">{title}</span>
              <span className="tb-visually-hidden">, {TEXT.toolCount(tools.length)}</span>
            </button>
            <div className="tb-face tb-back" aria-hidden="true" />
            <div className="tb-face tb-side tb-side--left" aria-hidden="true" />
            <div className="tb-face tb-side tb-side--right" aria-hidden="true" />
            <div className="tb-face tb-floor" aria-hidden="true" />

            <div ref={toolsRef} className="tb-tools">
              <div ref={listRef} id={listId} role="list" aria-label={title} className="tb-rows" inert={!isOpen}>
                {rows.map((row, rowIndex) => (
                  <div
                    key={rowIndex}
                    role="none"
                    className="tb-row"
                    ref={(element) => {
                      if (!element) return;
                      rowElementsRef.current.set(rowIndex, element);
                      return () => {
                        rowElementsRef.current.delete(rowIndex);
                      };
                    }}
                    style={cssVariables({
                      '--row-from-front': rows.length - 1 - rowIndex,
                      '--row-p': initialProgress,
                    })}
                  >
                    {row.map((toolIndex) => {
                      const tool = tools[toolIndex];
                      return tool && <ToolboxCard key={tool.name} tool={tool} index={toolIndex} />;
                    })}
                  </div>
                ))}
              </div>
            </div>

            {/* Lid, hinged at the back edge. Pointer users can also click it to toggle. */}
            <div
              ref={lidRef}
              className="tb-lid"
              aria-hidden="true"
              onClick={handleToggle}
              style={cssVariables({ '--lid-p': initialProgress })}
            >
              <div className="tb-lid__inner">
                {owner && (
                  <span className="tb-sticker">
                    {TEXT.ownerLabel}
                    <strong>{owner}</strong>
                  </span>
                )}
              </div>
              <div className="tb-lid__outer" />
              <span className="tb-handle" />
              <span className="tb-mount tb-mount--left" />
              <span className="tb-mount tb-mount--right" />
              <div className="tb-skirt tb-skirt--front">
                <span ref={haspRef} className="tb-hasp" style={cssVariables({ '--hasp-p': initialProgress })}>
                  <span className="tb-hasp__plate" />
                  <span className="tb-hasp__tip" />
                </span>
              </div>
              <div className="tb-skirt tb-skirt--left" />
              <div className="tb-skirt tb-skirt--right" />
            </div>
          </div>
        </div>
        {/* The staple gets its own 3D layer, painted after the box, so nothing in the box (the
            lid's lip, the hasp) is ever drawn in front of it. Same tilt and bump as the box. */}
        <div className="tb-tilt tb-tilt--front" aria-hidden="true">
          <div className="tb-body">
            <span className="tb-staple" />
          </div>
        </div>
      </div>
    </div>
  );
}
