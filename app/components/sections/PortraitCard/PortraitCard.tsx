import { CardFrame } from '@/components/ui/CardFrame';
import { MonoCaption } from '@/components/ui/MonoCaption';
import { ABOUT } from '@/content/about';

/**
 * Portrait card. Desktop: tilted beside the About text, straightens a little on hover.
 * Phones: straight and as wide as the text column above it, the signature small in the photo's
 * top right corner. Desktop: the signature is written over the card's lower left corner.
 */
export function PortraitCard() {
  const { portrait, signature } = ABOUT;
  return (
    <div className="relative isolate w-full max-w-150 flex-none desktop:w-66 desktop:max-w-full">
      <img
        src={signature.src}
        alt=""
        width={signature.width}
        height={signature.height}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="pointer-events-none absolute -top-16 -right-3 z-10 h-auto w-3/5 -rotate-6 select-none desktop:top-auto desktop:right-auto desktop:-bottom-28 desktop:-left-44 desktop:w-88 desktop:rotate-6"
      />
      <div className="box-border transition-transform duration-200 ease-standard desktop:rotate-3 desktop:hover:-translate-y-0.75 desktop:hover:-rotate-tilt">
        <CardFrame variant="static">
          <img
            src={portrait.src}
            alt={portrait.alt}
            width={portrait.width}
            height={portrait.height}
            loading="lazy"
            decoding="async"
            className="block aspect-portrait h-auto w-full rounded-media object-cover"
          />
          <MonoCaption as="p" className="hidden px-1.5 pt-2.5 pb-1.5">
            {portrait.caption}
          </MonoCaption>
        </CardFrame>
      </div>
    </div>
  );
}
