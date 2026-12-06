import { ASPECT_CLASSES } from '@/components/media/aspect';
import { WIRE_MOTION } from '@/components/media/WireMedia/wireStyles';
import type { ImageAsset, MediaAspect } from '@/types/media';
import { classNames } from '@/utils/classNames';

/*
 * A photo split into two layers: a background and a cut-out subject in front of it. Both images
 * have the same proportions and are cropped the same way, so they line up. While the card is
 * hovered they move apart like the layers of the wireframe hero: the background drifts back a
 * little, the subject comes forward from its bottom right corner, where it is cut off by the
 * frame, so no edge ever shows.
 */
const LAYER_CLASSES = 'absolute inset-0 size-full object-cover';

const BACKGROUND_MOTION = 'group-hover/card:scale-104 group-hover/card:-translate-x-1.5';
const SUBJECT_MOTION = 'origin-bottom-right group-hover/card:scale-107 group-hover/card:-rotate-1';

type LayerProps = {
  image: ImageAsset;
  loading: 'lazy' | 'eager';
  className: string;
};

/** Decorative inside the frame: the frame carries the description. */
function Layer({ image, loading, className }: LayerProps) {
  return (
    <img
      src={image.src}
      alt=""
      width={image.width}
      height={image.height}
      loading={loading}
      decoding="async"
      className={classNames(LAYER_CLASSES, WIRE_MOTION, className)}
    />
  );
}

export type LayeredMediaProps = {
  background: ImageAsset;
  subject: ImageAsset;
  alt: string;
  aspect: MediaAspect;
  loading: 'lazy' | 'eager';
};

/** A background and a cut-out subject that move apart while their card is hovered. */
export function LayeredMedia({ background, subject, alt, aspect, loading }: LayeredMediaProps) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={classNames('relative w-full overflow-hidden', ASPECT_CLASSES[aspect])}
    >
      <Layer image={background} loading={loading} className={BACKGROUND_MOTION} />
      <Layer image={subject} loading={loading} className={SUBJECT_MOTION} />
    </div>
  );
}
