import { classNames } from '@/utils/classNames';

const BASE_CLASSES =
  'inline-flex h-9 flex-none cursor-pointer items-center gap-2 rounded-md border px-3 pb-0.5 font-sans text-small whitespace-nowrap transition duration-120 ease-out active:translate-y-px';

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
      data-ascii="fade"
      onClick={onSelect}
      className={classNames(BASE_CLASSES, isPressed ? PRESSED_CLASSES : IDLE_CLASSES)}
    >
      {label}
      <span className="font-mono text-caption text-subtle">{count}</span>
    </button>
  );
}
