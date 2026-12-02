import { CardFrame } from '@/components/ui/CardFrame';
import { MonoCaption } from '@/components/ui/MonoCaption';
import { ABOUT } from '@/content/about';

/**
 * Portrait card. Desktop: tilted beside the About text, straightens a little on hover.
 * Phones: straight and as wide as the text column above it.
 */
export function PortraitCard() {
  const { portrait } = ABOUT;
  return (
    <div className="box-border w-full max-w-150 flex-none transition-transform duration-200 ease-standard desktop:w-66 desktop:max-w-full desktop:rotate-3 desktop:hover:-translate-y-0.75 desktop:hover:-rotate-tilt">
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
  );
}
