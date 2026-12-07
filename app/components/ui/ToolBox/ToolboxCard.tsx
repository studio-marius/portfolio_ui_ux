import type { CSSProperties } from 'react';
import { cardScatter } from './cardScatter';
import type { Tool } from './Toolbox';

export type ToolboxCardProps = {
  tool: Tool;
  /** The tool's position in the `tools` prop, used to measure the card. */
  index: number;
  /** While a method on the note is active: lifted if the method uses this tool, else dimmed. */
  highlight?: 'match' | 'dim';
};

const ICON_SIZE = 44;

function ToolIcon({ icon }: { icon: NonNullable<Tool['icon']> }) {
  if (typeof icon !== 'string') return <span className="tb-card__icon">{icon}</span>;
  return (
    <span className="tb-card__icon">
      <img
        src={icon}
        alt=""
        width={ICON_SIZE}
        height={ICON_SIZE}
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    </span>
  );
}

/**
 * One card in the box, slightly tilted and shifted. With a logo the card shows only the logo,
 * and the name appears in a tooltip on hover and keyboard focus (screen readers read the
 * hidden name). Without a logo the card shows the name. A link when the tool has `href`.
 */
export function ToolboxCard({ tool, index, highlight }: ToolboxCardProps) {
  const faceClassName = tool.icon ? 'tb-card__face' : 'tb-card__face tb-card__face--text-only';
  const scatter = cardScatter(tool.name);
  const scatterStyle = {
    '--card-tilt': `${scatter.tilt}deg`,
    '--card-shift-x': `${scatter.shiftX}px`,
    '--card-shift-y': `${scatter.shiftY}px`,
  } as CSSProperties;
  const content = tool.icon ? (
    <>
      <ToolIcon icon={tool.icon} />
      <span className="tb-visually-hidden">{tool.name}</span>
      <span className="tb-card__tip" aria-hidden="true">
        {tool.name}
      </span>
    </>
  ) : (
    <span className="tb-card__name">{tool.name}</span>
  );

  return (
    <div
      role="listitem"
      className="tb-card"
      data-card-index={index}
      data-highlight={highlight}
      style={scatterStyle}
    >
      {tool.href ? (
        <a className={faceClassName} href={tool.href} target="_blank" rel="noreferrer">
          {content}
        </a>
      ) : (
        <div className={faceClassName}>{content}</div>
      )}
    </div>
  );
}
