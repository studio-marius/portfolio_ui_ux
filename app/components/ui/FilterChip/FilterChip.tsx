import { classNames } from '@/utils/classNames';

/* Phones get slightly smaller chips, so all of them fit on one line. */
const BASE_CLASSES =
  'inline-flex h-8 flex-none cursor-pointer items-center gap-1 rounded-md border px-2 pb-0.5 font-sans text-caption whitespace-nowrap transition duration-120 ease-out active:translate-y-px desktop:h-9 desktop:gap-2 desktop:px-3 desktop:text-small';

const PRESSED_CLASSES = 'border-border border-b-2 bg-card text-ink';
const IDLE_CLASSES = 'border-transparent bg-transparent text-muted hover:bg-border-soft';

export type FilterChipProps = {
  label: string;
  count: number;
  isPressed: boolean;
  onSelect: () => void;
};

export function FilterChip({ label, count, isPressed, onSelect }: FilterChipProps) {
  return (
    <button
      type="button"
      aria-pressed={isPressed}
      onClick={onSelect}
      className={classNames(BASE_CLASSES, isPressed ? PRESSED_CLASSES : IDLE_CLASSES)}
    >
      {label}
      <span className="font-mono text-label text-subtle desktop:text-caption">{count}</span>
    </button>
  );
}
