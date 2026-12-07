import { ASPECT_CLASSES } from '@/components/media/aspect';
import {
  BACKDROP_MOTION,
  HERO_PAGE_BACK,
  HERO_PAGE_FRONT,
  WIRE_MOTION,
} from '@/components/media/WireMedia/wireStyles';
import type { ImageAsset, MediaAspect } from '@/types/media';
import { classNames } from '@/utils/classNames';

/*
 * Two long page screenshots on a photo background, tilted against each other exactly like the
 * pages of the wireframe hero they replace. The pages run past the bottom of the frame. While
 * the card is hovered the background drifts back and the pages move apart.
 */
const PAGE_CLASSES = [
  classNames(HERO_PAGE_BACK, 'shadow-wire'),
  classNames(HERO_PAGE_FRONT, 'shadow-wire-deep'),
];

export type PageScreensProps = {
  background: ImageAsset;
  pages: [ImageAsset, ImageAsset];
  alt: string;
  aspect: MediaAspect;
  loading: 'lazy' | 'eager';
};

/** A background with two tilted page screenshots that move apart while their card is hovered. */
export function PageScreens({ background, pages, alt, aspect, loading }: PageScreensProps) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={classNames('relative w-full overflow-hidden', ASPECT_CLASSES[aspect])}
    >
      {/* Decorative inside the frame: the frame carries the description. */}
      <img
        src={background.src}
        alt=""
        width={background.width}
        height={background.height}
        loading={loading}
        decoding="async"
        className={classNames(
          'absolute inset-0 size-full object-cover',
          WIRE_MOTION,
          BACKDROP_MOTION,
        )}
      />
      {pages.map((page, index) => (
        <div
          key={page.src}
          className={classNames('overflow-hidden', PAGE_CLASSES[index], WIRE_MOTION)}
        >
          <img
            src={page.src}
            alt=""
            width={page.width}
            height={page.height}
            loading={loading}
            decoding="async"
            className="block h-auto w-full"
          />
        </div>
      ))}
    </div>
  );
}
