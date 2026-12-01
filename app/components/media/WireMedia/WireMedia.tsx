import type { ComponentType } from 'react';
import { ASPECT_CLASSES } from '@/components/media/aspect';
import { WIRE_MEDIA_LABELS } from '@/content/media';
import type { MediaAspect, WireKind } from '@/types/media';
import { classNames } from '@/utils/classNames';
import { WireFlow } from './WireFlow';
import { WireFlows } from './WireFlows';
import { WireHero } from './WireHero';
import { WireNotice } from './WireNotice';
import { WireShop } from './WireShop';

const TINT_CLASSES: Record<WireKind, string> = {
  hero: 'bg-placeholder-app',
  shop: 'bg-placeholder-mobile',
  notice: 'bg-placeholder-web',
  flow: 'bg-placeholder-app',
  flows: 'bg-placeholder-mobile',
};

const WIRE_DRAWINGS: Record<WireKind, ComponentType> = {
  hero: WireHero,
  shop: WireShop,
  notice: WireNotice,
  flow: WireFlow,
  flows: WireFlows,
};

export type WireMediaProps = {
  kind: WireKind;
  aspect: MediaAspect;
};

/** CSS-drawn wireframe placeholder. Its layers animate while the surrounding card is hovered. */
export function WireMedia({ kind, aspect }: WireMediaProps) {
  const Drawing = WIRE_DRAWINGS[kind];
  return (
    <div
      role="img"
      aria-label={WIRE_MEDIA_LABELS[kind]}
      data-ascii="media"
      className={classNames(
        'relative w-full overflow-hidden font-sans text-ink',
        ASPECT_CLASSES[aspect],
        TINT_CLASSES[kind],
      )}
    >
      <Drawing />
    </div>
  );
}
