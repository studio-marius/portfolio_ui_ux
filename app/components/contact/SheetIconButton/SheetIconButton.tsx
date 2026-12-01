import { Icon } from '@/components/ui/Icon';
import { classNames } from '@/utils/classNames';

/** `close`: small filled square with a cross. `back`: bare arrow. */
export type SheetIconButtonKind = 'close' | 'back';

const KIND_CLASSES: Record<SheetIconButtonKind, string> = {
  close: 'justify-center rounded-sm bg-shell-raised',
  back: 'justify-start bg-transparent p-0',
};

export type SheetIconButtonProps = {
  kind: SheetIconButtonKind;
  label: string;
  onPress: () => void;
};

/** Icon-only button on the business card. */
export function SheetIconButton({ kind, label, onPress }: SheetIconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onPress}
      className={classNames(
        'flex size-7 flex-none cursor-pointer items-center border-0 text-on-shell',
        KIND_CLASSES[kind],
      )}
    >
      {kind === 'close' ? (
        <Icon name="close" size={12} strokeWidth={2.5} />
      ) : (
        <Icon name="arrowLeft" size={16} />
      )}
    </button>
  );
}
