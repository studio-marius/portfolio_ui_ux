import { WIRE_SHOP_NOTICE } from '@/content/media';
import { classNames } from '@/utils/classNames';
import { WireProductGrid } from './WireProductGrid';
import { WIRE_LABEL, WIRE_MOTION } from './wireStyles';

/** A shop overview with filters and a login notice above the products. */
export function WireShop() {
  return (
    <div
      className={classNames(
        'absolute inset-x-8/100 top-11/100 flex h-full -rotate-2 flex-col gap-3 rounded-xl border border-border bg-card p-3.5 shadow-wire',
        WIRE_MOTION,
        'group-hover/card:-translate-y-3 group-hover/card:rotate-0',
      )}
    >
      <div className="flex items-center gap-2">
        <span className="size-4.5 rounded-sm bg-ink" />
        <span className="flex-1" />
        <span className="h-1.5 w-11 rounded-full bg-border-mid" />
        <span className="h-1.5 w-11 rounded-full bg-border-mid" />
        <span className="h-1.5 w-11 rounded-full bg-border-mid" />
      </div>
      <div className="flex gap-3.5">
        <div className="flex flex-none basis-1/5 flex-col gap-2 pt-1">
          <span className="h-5 rounded-sm border border-border" />
          <span className="mt-1.5 h-1.5 w-1/2 rounded-full bg-border" />
          <span className="h-1.5 w-7/10 rounded-full bg-border-soft" />
          <span className="h-1.5 w-3/5 rounded-full bg-border-soft" />
          <span className="mt-1.5 h-1.5 w-1/2 rounded-full bg-border" />
          <span className="h-1.5 w-16/25 rounded-full bg-border-soft" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2.5">
          <div className="flex items-center gap-2 rounded-sm border-l-3 border-accent bg-surface px-2.5 py-2">
            <span
              className={classNames(
                WIRE_LABEL,
                'rounded-xs border border-border px-1.25 py-0.5 text-muted',
              )}
            >
              {WIRE_SHOP_NOTICE.chip}
            </span>
            <span className="text-label font-medium">{WIRE_SHOP_NOTICE.title}</span>
          </div>
          <WireProductGrid size="tall" />
        </div>
      </div>
    </div>
  );
}
