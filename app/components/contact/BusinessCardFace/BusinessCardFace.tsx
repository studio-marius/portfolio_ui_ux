import type { ReactNode } from 'react';
import { classNames } from '@/utils/classNames';

/** `front`: business card proportions. `back`: grows with its content. */
export type BusinessCardSide = 'front' | 'back';

const SIDE_CLASSES: Record<BusinessCardSide, string> = {
  front: 'aspect-business-card',
  back: 'min-h-67.5 gap-3.5',
};

export type BusinessCardFaceProps = {
  side: BusinessCardSide;
  children: ReactNode;
};

/** Dark textured card face. Flips in each time it is shown. */
export function BusinessCardFace({ side, children }: BusinessCardFaceProps) {
  return (
    <div
      className={classNames(
        'relative box-border flex w-full flex-col rounded-sheet border-b-3 border-shell-edge bg-shell bg-business-card-texture px-6 py-5.5 text-on-shell shadow-sheet motion-safe:animate-card-flip',
        SIDE_CLASSES[side],
      )}
    >
      {children}
    </div>
  );
}
