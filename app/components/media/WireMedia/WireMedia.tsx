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

/*
 * Drawings that rearrange themselves on phones instead of being squeezed. There they get a taller
 * box and are shown whole; from the desktop breakpoint on they use the requested aspect.
 */
const NARROW_LAYOUT_CLASSES: Partial<Record<WireKind, string>> = {
  flow: 'aspect-square desktop:aspect-wide',
};

/**
 * `tinted`: on its coloured surface, cut off at the frame (cards).
 * `none`: no surface, the drawing floats on the page (case studies). On narrow screens it is
 *   still cut off at the frame, with a soft fade.
 */
export type WireSurface = 'tinted' | 'none';

export type WireMediaProps = {
  kind: WireKind;
  aspect: MediaAspect;
  surface?: WireSurface;
};

/** CSS-drawn wireframe placeholder. Its layers animate while the surrounding card is hovered. */
export function WireMedia({ kind, aspect, surface = 'tinted' }: WireMediaProps) {
  const Drawing = WIRE_DRAWINGS[kind];
  const narrowLayoutClasses = NARROW_LAYOUT_CLASSES[kind];
  return (
    <div
      role="img"
      aria-label={WIRE_MEDIA_LABELS[kind]}
      className={classNames(
        'relative w-full font-sans text-ink',
        narrowLayoutClasses ?? ASPECT_CLASSES[aspect],
        surface === 'tinted'
          ? classNames('overflow-hidden', TINT_CLASSES[kind])
          : // Narrow screens squeeze the drawing, so there it is still cut off, softly.
            !narrowLayoutClasses &&
              'overflow-hidden mask-fade-bottom desktop:overflow-visible desktop:mask-none',
      )}
    >
      <Drawing />
    </div>
  );
}
