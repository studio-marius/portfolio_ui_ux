import { ASPECT_CLASSES } from '@/components/media/aspect';
import { WIRE_MOTION } from '@/components/media/WireMedia/wireStyles';
import type { ImageAsset, MediaAspect } from '@/types/media';
import { classNames } from '@/utils/classNames';

/*
 * Whole images on a light surface, never cropped, for work that is not a screen: posters,
 * social posts, packaging. Each image fits its grid cell; while the card is hovered they lift
 * a little.
 */
type GalleryLook = 'print' | 'cutout';

const LOOK_CLASSES: Record<GalleryLook, string> = {
  print: 'rounded-xs shadow-window',
  cutout: 'drop-shadow-cutout',
};

/** Up to four images in one row, five or six in two rows of three. */
const GRID_CLASSES: Record<number, string> = {
  1: 'grid-cols-1 grid-rows-1',
  2: 'grid-cols-2 grid-rows-1',
  3: 'grid-cols-3 grid-rows-1',
  4: 'grid-cols-4 grid-rows-1',
  5: 'grid-cols-3 grid-rows-2',
  6: 'grid-cols-3 grid-rows-2',
};

export type GalleryMediaProps = {
  images: ImageAsset[];
  look: GalleryLook;
  alt: string;
  aspect: MediaAspect;
  loading: 'lazy' | 'eager';
};

/** Images side by side on a light surface, lifting slightly while their card is hovered. */
export function GalleryMedia({ images, look, alt, aspect, loading }: GalleryMediaProps) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={classNames('relative w-full overflow-hidden bg-surface', ASPECT_CLASSES[aspect])}
    >
      <div
        className={classNames(
          'absolute inset-0 grid gap-4 p-6 desktop:gap-6 desktop:p-10',
          GRID_CLASSES[images.length] ?? GRID_CLASSES[6],
        )}
      >
        {images.map((image) => (
          <div key={image.src} className="flex min-h-0 min-w-0 items-center justify-center">
            {/* Decorative inside the frame: the frame carries the description. */}
            <img
              src={image.src}
              alt=""
              width={image.width}
              height={image.height}
              loading={loading}
              decoding="async"
              className={classNames(
                'block h-auto max-h-full w-auto max-w-full group-hover/card:-translate-y-1.5',
                LOOK_CLASSES[look],
                WIRE_MOTION,
              )}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
