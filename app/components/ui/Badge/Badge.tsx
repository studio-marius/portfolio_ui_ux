export type BadgeProps = {
  /** Shown while the surrounding card link is idle. */
  idleLabel: string;
  /** Shown while the surrounding card link is hovered. */
  activeLabel: string;
};

/** Status pill on looping media. Reacts to hover of the nearest `group/link` card. */
export function Badge({ idleLabel, activeLabel }: BadgeProps) {
  return (
    <div
      data-ascii="fade"
      className="flex items-center gap-1.5 rounded-full border border-border bg-card px-2 py-1 font-mono text-label font-medium tracking-label text-muted uppercase"
    >
      <span
        aria-hidden="true"
        className="size-1.5 rounded-full bg-on-shell-subtle group-hover/link:bg-accent"
      />
      <span className="group-hover/link:hidden">{idleLabel}</span>
      <span className="hidden group-hover/link:inline">{activeLabel}</span>
    </div>
  );
}
