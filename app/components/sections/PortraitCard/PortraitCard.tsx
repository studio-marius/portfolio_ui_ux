import { CardFrame } from '@/components/ui/CardFrame';
import { MonoCaption } from '@/components/ui/MonoCaption';
import { ABOUT } from '@/content/about';

/** Tilted portrait card beside the About text. Straightens a little on hover. */
export function PortraitCard() {
  const { portrait } = ABOUT;
  return (
    <div className="box-border w-66 max-w-full flex-none rotate-3 transition-transform duration-200 ease-standard hover:-translate-y-0.75 hover:-rotate-tilt">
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
        <MonoCaption as="p" className="px-1.5 pt-2.5 pb-1.5">
          {portrait.caption}
        </MonoCaption>
      </CardFrame>
    </div>
  );
}
