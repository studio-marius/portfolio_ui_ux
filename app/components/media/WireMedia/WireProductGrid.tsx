import { classNames } from '@/utils/classNames';

const PRODUCT_CELL_COUNT = 6;

export type WireProductGridProps = {
  /** `compact` for the hero wireframe, `tall` for the shop wireframe. */
  size: 'compact' | 'tall';
};

/** Three-column grid of product tiles: image, price, name and order button. */
export function WireProductGrid({ size }: WireProductGridProps) {
  return (
    <div className="grid grid-cols-3 gap-2.5">
      {Array.from({ length: PRODUCT_CELL_COUNT }, (_, index) => (
        <div
          key={index}
          className="flex flex-col gap-1.5 rounded-md border border-border-soft p-1.5"
        >
          <span
            className={classNames(
              'rounded-sm bg-border-soft',
              size === 'compact' ? 'h-11' : 'h-13',
            )}
          />
          <span className="h-1.5 w-2/5 rounded-full bg-accent" />
          <span className="h-1.5 w-4/5 rounded-full bg-border" />
          <span className={classNames('rounded-xs bg-ink', size === 'compact' ? 'h-3' : 'h-3.5')} />
        </div>
      ))}
    </div>
  );
}
