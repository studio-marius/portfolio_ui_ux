import { WIRE_FLOW_STATES } from '@/content/media';
import { classNames } from '@/utils/classNames';
import { WIRE_LABEL, WIRE_MOTION } from './wireStyles';

/** Offset, tilt and colours of each state card, in the order of WIRE_FLOW_STATES. */
const NODE_STYLES = [
  {
    layout: '-translate-y-5.5 -rotate-2',
    theme: 'border-border bg-card text-ink',
    dot: 'bg-on-shell-subtle',
  },
  {
    layout: 'translate-y-4 rotate-tilt',
    theme: 'border-border bg-card text-ink',
    dot: 'bg-accent',
  },
  { layout: '-translate-y-3 -rotate-1', theme: 'border-border bg-card text-ink', dot: 'bg-accent' },
  {
    layout: 'translate-y-5 rotate-2',
    theme: 'border-shell-edge bg-ink text-on-shell',
    dot: 'bg-placeholder-approved',
  },
];

/** The four account states on a line. They line up on hover. */
export function WireFlow() {
  return (
    <>
      <div className="absolute inset-x-5/100 top-1/2 h-px bg-ink opacity-35" />
      <div className="absolute inset-x-5/100 inset-y-0 flex items-center justify-between">
        {WIRE_FLOW_STATES.map((state, index) => {
          const style = NODE_STYLES[index];
          return (
            <div
              key={state.step}
              className={classNames(
                'flex w-43/200 flex-col gap-1.5 rounded-lg border border-b-2 p-3 shadow-wire-sm',
                style?.layout,
                style?.theme,
                WIRE_MOTION,
                'group-hover/card:translate-y-0 group-hover/card:rotate-0',
              )}
            >
              <span className={classNames(WIRE_LABEL, 'flex items-center gap-1.5')}>
                <span className={classNames('size-1.5 rounded-full', style?.dot)} />
                {state.step}
              </span>
              <span className="text-small font-semibold">{state.title}</span>
              <span className="text-label opacity-75">{state.text}</span>
            </div>
          );
        })}
      </div>
    </>
  );
}
