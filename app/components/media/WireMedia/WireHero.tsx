import { classNames } from '@/utils/classNames';
import { WireProductGrid } from './WireProductGrid';
import { HERO_PAGE_BACK, HERO_PAGE_FRONT, WIRE_MOTION } from './wireStyles';

/** A light shop page and a dark home page, tilted against each other. */
export function WireHero() {
  return (
    <>
      <div
        className={classNames(
          'flex flex-col gap-3 border border-border bg-card p-3.5 shadow-wire',
          HERO_PAGE_BACK,
          WIRE_MOTION,
        )}
      >
        <div className="flex items-center gap-2">
          <span className="size-4.5 rounded-sm bg-ink" />
          <span className="flex-1" />
          <span className="h-1.5 w-9 rounded-full bg-border-mid" />
          <span className="h-1.5 w-9 rounded-full bg-border-mid" />
          <span className="h-1.5 w-9 rounded-full bg-border-mid" />
        </div>
        <div className="h-6.5 rounded-sm border-l-3 border-accent bg-surface" />
        <WireProductGrid size="compact" />
      </div>

      <div
        className={classNames(
          'flex flex-col gap-3 bg-ink p-4 shadow-wire-deep',
          HERO_PAGE_FRONT,
          WIRE_MOTION,
        )}
      >
        <div className="flex items-center gap-2">
          <span className="size-4.5 rounded-sm bg-on-shell" />
          <span className="flex-1" />
          <span className="h-1.5 w-9 rounded-full bg-shell-line" />
          <span className="h-1.5 w-9 rounded-full bg-shell-line" />
        </div>
        <div className="flex h-46/100 flex-none flex-col justify-center gap-2.5 pl-2.5">
          <span className="h-5 w-62/100 rounded-sm bg-on-shell" />
          <span className="h-5 w-44/100 rounded-sm bg-on-shell" />
          <span className="mt-1.5 h-1.75 w-52/100 rounded-full bg-muted" />
          <span className="mt-2 flex gap-2">
            <span className="h-5.5 w-19 rounded-sm bg-accent" />
            <span className="h-5.5 w-19 rounded-sm border border-muted" />
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          <span className="h-17.5 rounded-md bg-shell-raised" />
          <span className="h-17.5 rounded-md bg-shell-raised" />
          <span className="h-17.5 rounded-md bg-shell-raised" />
        </div>
      </div>
    </>
  );
}
