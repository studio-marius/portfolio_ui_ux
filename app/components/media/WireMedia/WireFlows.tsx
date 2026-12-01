import { WIRE_FLOW_LANES } from '@/content/media';
import { classNames } from '@/utils/classNames';
import { WIRE_LABEL, WIRE_MOTION } from './wireStyles';

/**
 * Screen thumbnails per lane, in the order of WIRE_FLOW_LANES.
 * Each lane highlights one screen in the accent colour.
 */
const LANES = [
  {
    heights: ['h-16', 'h-16', 'h-22', 'h-16', 'h-26', 'h-16', 'h-19', 'h-16', 'h-16'],
    highlight: 4,
  },
  {
    heights: ['h-18', 'h-24', 'h-18', 'h-18', 'h-27.5', 'h-18', 'h-21', 'h-18', 'h-18'],
    highlight: 1,
  },
  {
    heights: ['h-15', 'h-15', 'h-21', 'h-15', 'h-15', 'h-24', 'h-15', 'h-15', 'h-15'],
    highlight: 5,
  },
];

/** Overview sheet of all designed screens, grouped by flow. */
export function WireFlows() {
  return (
    <div
      className={classNames(
        'absolute -inset-x-3/100 top-1/10 flex -rotate-4 flex-col gap-4 border border-border bg-card px-8 pt-4.5 pb-6.5 shadow-wire',
        WIRE_MOTION,
        'group-hover/card:-translate-y-2.5 group-hover/card:-rotate-tilt',
      )}
    >
      {WIRE_FLOW_LANES.map((laneLabel, laneIndex) => {
        const lane = LANES[laneIndex];
        return (
          <div key={laneLabel} className="flex flex-col gap-1.5">
            <span className={classNames(WIRE_LABEL, 'text-muted')}>{laneLabel}</span>
            <div className="flex items-start gap-2">
              {lane?.heights.map((heightClass, screenIndex) => (
                <span
                  key={screenIndex}
                  className={classNames(
                    'flex-1 rounded-xs',
                    heightClass,
                    screenIndex === lane.highlight ? 'bg-accent' : 'bg-ink',
                  )}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
