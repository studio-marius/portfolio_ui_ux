import type { ImageAsset } from '@/types/media';
import { classNames } from '@/utils/classNames';
import { FloatingImage } from './FloatingScreens';

/** Transparent images get a shadow that follows their shape. */
const CUTOUT_CLASSES = 'block h-auto drop-shadow-cutout';

export type FloatingCutoutProps = {
  image: ImageAsset;
  loading: 'lazy' | 'eager';
};

/* Most objects (a laptop) fill the column; tall, narrow ones (a phone) stay narrow and
   centred, so they don't grow taller than the screen. */
const CUTOUT_WIDTH_CLASSES = {
  regular: 'w-full',
  tall: 'mx-auto w-2/5',
} as const;

/** Taller than this many times its width counts as tall (a phone is about 2). */
const TALL_CUTOUT_RATIO = 1.5;

/** One cut-out object: as wide as its column, or narrower if it is tall like a phone. */
export function FloatingCutout({ image, loading }: FloatingCutoutProps) {
  const orientation = image.height > image.width * TALL_CUTOUT_RATIO ? 'tall' : 'regular';
  return (
    <FloatingImage
      image={image}
      loading={loading}
      className={classNames(CUTOUT_CLASSES, CUTOUT_WIDTH_CLASSES[orientation], 'parallax-drift')}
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

export type FloatingMockupsProps = {
  images: [ImageAsset, ImageAsset];
  loading: 'lazy' | 'eager';
};

/** Two mockups overlapping a little: the first in front and lower, the second behind it. */
export function FloatingMockups({ images, loading }: FloatingMockupsProps) {
  const [front, back] = images;
  return (
    <div className="flex items-start justify-center pb-6">
      <FloatingImage
        image={front}
        loading={loading}
        className={classNames(CUTOUT_CLASSES, 'relative z-10 mt-16 w-2/5 min-w-0 parallax-front')}
      />
      <FloatingImage
        image={back}
        loading={loading}
        className={classNames(CUTOUT_CLASSES, '-ml-12 w-2/5 min-w-0 parallax-back')}
      />
    </div>
  );
}

/* Like the wireframe notices: each strip turned its own way and shifted sideways, their corners
   just touching, so they lie loosely rather than neatly in a column. */
const STACK_LAYOUTS = [
  '-rotate-3',
  'z-10 mt-2 ml-14 rotate-2 desktop:ml-24',
  'mt-2 ml-6 -rotate-tilt desktop:ml-12',
];

export type FloatingStackProps = {
  images: ImageAsset[];
  loading: 'lazy' | 'eager';
};

/**
 * Wide strips stacked loosely like cards, drifting together on scroll. Hovering one straightens
 * it and brings it to the front.
 */
export function FloatingStack({ images, loading }: FloatingStackProps) {
  return (
    <div className="flex parallax-drift flex-col items-start py-4">
      {images.map((image, index) => (
        <FloatingImage
          key={image.src}
          image={image}
          loading={loading}
          className={classNames(
            'relative block h-auto w-4/5 rounded-md shadow-float-high hover:z-20 motion-safe:transition motion-safe:duration-300 motion-safe:ease-standard motion-safe:hover:scale-102 motion-safe:hover:rotate-0',
            STACK_LAYOUTS[index % STACK_LAYOUTS.length],
          )}
        />
      ))}
    </div>
  );
}

/* Prints lie slightly turned, each its own way, like sheets put down by hand. */
const PRINT_TURNS = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', 'rotate-1', '-rotate-2'];

/** One print large in the middle; two or three in a row; four in two rows of two; five or six
 *  in two rows of three. */
const PRINT_LAYOUT_CLASSES = {
  single: 'flex justify-center *:w-3/5',
  row: 'flex items-center gap-4 *:min-w-0 *:flex-1 desktop:gap-6',
  pairs: 'grid grid-cols-2 gap-4 desktop:gap-6',
  grid: 'grid grid-cols-3 gap-4 desktop:gap-6',
} as const;

function printLayout(count: number): keyof typeof PRINT_LAYOUT_CLASSES {
  if (count === 1) return 'single';
  if (count === 4) return 'pairs';
  return count <= 3 ? 'row' : 'grid';
}

export type FloatingPrintsProps = {
  images: ImageAsset[];
  loading: 'lazy' | 'eager';
};

/**
 * Posters and posts as paper prints on the page. Hovering one straightens and lifts it. On
 * scroll the prints drift together as one sheet, so a whole grid of them stays calm.
 */
export function FloatingPrints({ images, loading }: FloatingPrintsProps) {
  return (
    <div className={classNames(PRINT_LAYOUT_CLASSES[printLayout(images.length)], 'parallax-drift')}>
      {images.map((image, index) => (
        <FloatingImage
          key={image.src}
          image={image}
          loading={loading}
          className={classNames(
            'relative block h-auto w-full rounded-xs shadow-float-high hover:z-10 motion-safe:transition motion-safe:duration-300 motion-safe:ease-standard motion-safe:hover:scale-104 motion-safe:hover:rotate-0',
            PRINT_TURNS[index % PRINT_TURNS.length],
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
