import { WIRE_NOTICES } from '@/content/media';
import { classNames } from '@/utils/classNames';
import { WIRE_LABEL, WIRE_MOTION } from './wireStyles';

/** Position, tilt and accent stripe of each notice card, in the order of WIRE_NOTICES. */
const NOTICE_LAYOUTS = [
  'top-9/100 left-1/10 -rotate-3 border-l-accent',
  'top-36/100 left-24/100 rotate-2 border-l-ink',
  'top-63/100 left-14/100 -rotate-tilt border-l-placeholder-positive',
];

/** The three access notices, stacked and tilted. They straighten on hover. */
export function WireNotice() {
  return (
    <>
      {WIRE_NOTICES.map((notice, index) => (
        <div
          key={notice.chip}
          className={classNames(
            'absolute flex w-62/100 flex-col gap-2 rounded-lg border border-l-3 border-border bg-card px-3.5 py-3 shadow-wire-sm',
            NOTICE_LAYOUTS[index],
            WIRE_MOTION,
            'group-hover/card:rotate-0',
          )}
        >
          <div className="flex items-center gap-2">
            <span
              className={classNames(
                WIRE_LABEL,
                'rounded-xs border border-border px-1.25 py-0.5 text-muted',
              )}
            >
              {notice.chip}
            </span>
            <span className="text-caption font-medium">{notice.title}</span>
          </div>
          <span className="h-1.5 w-92/100 rounded-full bg-border-soft" />
          <span className="h-1.5 w-7/10 rounded-full bg-border-soft" />
          <span className="font-mono text-micro text-ink underline">{notice.link}</span>
        </div>
      ))}
    </>
  );
}
