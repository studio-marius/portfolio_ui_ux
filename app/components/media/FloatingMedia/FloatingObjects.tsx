import type { ImageAsset } from '@/types/media';
import { classNames } from '@/utils/classNames';
import { FloatingImage } from './FloatingScreens';

/** Transparent images get a shadow that follows their shape. */
const CUTOUT_CLASSES = 'block h-auto drop-shadow-cutout';

export type FloatingCutoutProps = {
  image: ImageAsset;
  loading: 'lazy' | 'eager';
};

/** One cut-out object, as wide as its column. */
export function FloatingCutout({ image, loading }: FloatingCutoutProps) {
  return (
    <FloatingImage
      image={image}
      loading={loading}
      className={classNames(CUTOUT_CLASSES, 'w-full parallax-drift')}
    />
  );
}

export type FloatingRowProps = {
  images: ImageAsset[];
  loading: 'lazy' | 'eager';
};

/** Cut-outs side by side at their own proportions, every other one a little further forward. */
export function FloatingRow({ images, loading }: FloatingRowProps) {
  return (
    <div className="flex items-end justify-center gap-6 desktop:gap-10">
      {images.map((image, index) => (
        <FloatingImage
          key={image.src}
          image={image}
          loading={loading}
          className={classNames(
            CUTOUT_CLASSES,
            'min-w-0 shrink',
            index % 2 === 0 ? 'parallax-back' : 'parallax-front',
          )}
        />
      ))}
    </div>
  );
}

/* Prints lie slightly turned, each its own way, like sheets put down by hand. */
const PRINT_TURNS = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', 'rotate-1', '-rotate-2'];

/** One print large in the middle; up to four in a row; five or six in two rows of three. */
const PRINT_LAYOUT_CLASSES = {
  single: 'flex justify-center *:w-3/5',
  row: 'flex items-center gap-4 *:min-w-0 *:flex-1 desktop:gap-6',
  grid: 'grid grid-cols-3 gap-4 desktop:gap-6',
} as const;

function printLayout(count: number): keyof typeof PRINT_LAYOUT_CLASSES {
  if (count === 1) return 'single';
  return count <= 4 ? 'row' : 'grid';
}

export type FloatingPrintsProps = {
  images: ImageAsset[];
  loading: 'lazy' | 'eager';
};

/**
 * Posters and posts as paper prints on the page. Hovering one straightens and lifts it; the
 * prints alternate between moving a little faster and slower on scroll.
 */
export function FloatingPrints({ images, loading }: FloatingPrintsProps) {
  return (
    <div className={PRINT_LAYOUT_CLASSES[printLayout(images.length)]}>
      {images.map((image, index) => (
        <FloatingImage
          key={image.src}
          image={image}
          loading={loading}
          className={classNames(
            'relative block h-auto w-full rounded-xs shadow-float-high hover:z-10 motion-safe:transition motion-safe:duration-300 motion-safe:ease-standard motion-safe:hover:scale-104 motion-safe:hover:rotate-0',
            PRINT_TURNS[index % PRINT_TURNS.length],
            index % 2 === 0 ? 'parallax-back' : 'parallax-front',
          )}
        />
      ))}
    </div>
  );
}

export type FloatingPrintProps = {
  image: ImageAsset;
  loading: 'lazy' | 'eager';
};

/** A photo lying on the page like a print, slightly turned. */
export function FloatingPrint({ image, loading }: FloatingPrintProps) {
  return (
    <FloatingImage
      image={image}
      loading={loading}
      className="block h-auto w-full parallax-drift rotate-tilt rounded-md shadow-float-high"
    />
  );
}
