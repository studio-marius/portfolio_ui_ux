import { ASPECT_CLASSES } from '@/components/media/aspect';
import type { ImageAsset, MediaAspect } from '@/types/media';
import { classNames } from '@/utils/classNames';

/*
 * Real screenshots in the same frames as the MockMedia placeholders: a browser window on a
 * tinted background, or two phones. The frames slide up while their card is hovered,
 * on project cards and on the hoverable frames of a case study.
 */
const SLIDE_MOTION =
  'transition-transform duration-700 ease-standard group-hover/card:-translate-y-2.5';

const STAGE_CLASSES = 'relative w-full overflow-hidden';

const SCREENSHOT_CLASSES = 'block h-auto w-full';

type ScreenshotProps = {
  screen: ImageAsset;
  loading: 'lazy' | 'eager';
  className?: string;
};

/** Decorative inside the frame: the frame carries the description. */
function Screenshot({ screen, loading, className }: ScreenshotProps) {
  return (
    <img
      src={screen.src}
      alt=""
      width={screen.width}
      height={screen.height}
      loading={loading}
      decoding="async"
      className={classNames(SCREENSHOT_CLASSES, className)}
    />
  );
}

export type BrowserScreenProps = {
  screen: ImageAsset;
  alt: string;
  aspect: MediaAspect;
  loading: 'lazy' | 'eager';
};

/** A desktop screenshot in a browser window with three dots in its top bar. */
export function BrowserScreen({ screen, alt, aspect, loading }: BrowserScreenProps) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={classNames(STAGE_CLASSES, ASPECT_CLASSES[aspect], 'bg-placeholder-web')}
    >
      <div
        className={classNames(
          'absolute inset-x-9/100 top-13/100 flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-window',
          SLIDE_MOTION,
        )}
      >
        <div aria-hidden="true" className="flex flex-none gap-1 px-2.5 py-1.5">
          <span className="size-1.5 rounded-full bg-border-mid" />
          <span className="size-1.5 rounded-full bg-border-mid" />
          <span className="size-1.5 rounded-full bg-border-mid" />
        </div>
        <Screenshot screen={screen} loading={loading} />
      </div>
    </div>
  );
}

/** The second phone sits a little lower, as in the placeholder. */
const PHONE_OFFSET_CLASSES = ['', 'translate-y-1/7'];

export type PhoneScreensProps = {
  screens: [ImageAsset, ImageAsset];
  alt: string;
  aspect: MediaAspect;
  loading: 'lazy' | 'eager';
};

/** Two mobile screenshots side by side in phone frames. */
export function PhoneScreens({ screens, alt, aspect, loading }: PhoneScreensProps) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={classNames(STAGE_CLASSES, ASPECT_CLASSES[aspect], 'bg-placeholder-mobile')}
    >
      <div
        className={classNames(
          'absolute inset-x-0 top-16/100 flex h-full items-start justify-center gap-4',
          SLIDE_MOTION,
        )}
      >
        {screens.map((screen, index) => (
          <div
            key={screen.src}
            className={classNames(
              'w-28/100 overflow-hidden rounded-device border border-border bg-card shadow-window',
              PHONE_OFFSET_CLASSES[index],
            )}
          >
            <Screenshot screen={screen} loading={loading} />
          </div>
        ))}
      </div>
    </div>
  );
}
