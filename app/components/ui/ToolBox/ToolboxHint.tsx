export type ToolboxHintProps = {
  text: string;
};

/**
 * A handwritten note above the closed box, on its left, with two drawn arrows pointing at it
 * (stopping short of it). Decorative: the box's own button already says what it is. It lies
 * behind the box, so the open lid and the cards cover it where they reach it.
 */
export function ToolboxHint({ text }: ToolboxHintProps) {
  return (
    <div className="tb-hint" aria-hidden="true">
      <span className="tb-hint__text">{text}</span>
      <svg className="tb-hint__arrows" viewBox="0 0 130 120" fill="none">
        {/* Long arrow with a loop, from under the writing down to the box. */}
        <g className="tb-hint__arrow">
          <path d="M9 13c24-8 50 4 54 27 4 21-21 26-17 8 4-17 34-2 46 16 10 15 19 29 26 43" />
          <path d="M118 107l-11-6.5M118 107l2.6-13" />
        </g>
        {/* A shorter one beside it, drawn quicker. */}
        <g className="tb-hint__arrow tb-hint__arrow--short">
          <path d="M17 42c-1 27 11 47 34 61" />
          <path d="M51 103l-11.5 0.5M51 103l-4-10" />
        </g>
      </svg>
    </div>
  );
}
