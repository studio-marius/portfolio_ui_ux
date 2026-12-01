import { CardFrame } from '@/components/ui/CardFrame';
import { MonoCaption } from '@/components/ui/MonoCaption';
import { ABOUT } from '@/content/about';

/** Tilted portrait card beside the About text. Straightens a little on hover. */
export function PortraitCard() {
  const { portrait } = ABOUT;
  return (
    <div className="box-border w-66 max-w-full flex-none rotate-3 transition-transform duration-200 ease-standard hover:-translate-y-0.75 hover:-rotate-tilt">
      <CardFrame variant="static">
        {/* TODO(content): replace with the real portrait image (with width, height and alt text). */}
        <div
          role="img"
          aria-label={portrait.placeholderLabel}
          data-ascii="media"
          className="flex aspect-portrait items-center justify-center rounded-media bg-placeholder-web font-mono text-label font-medium tracking-label text-muted uppercase"
        >
          {portrait.placeholderText}
        </div>
        <MonoCaption as="p" className="px-1.5 pt-2.5 pb-1.5">
          {portrait.caption}
        </MonoCaption>
      </CardFrame>
    </div>
  );
}
