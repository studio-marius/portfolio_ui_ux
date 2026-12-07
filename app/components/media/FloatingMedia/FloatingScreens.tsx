import type { ImageAsset } from '@/types/media';

type FloatingImageProps = {
  image: ImageAsset;
  loading: 'lazy' | 'eager';
  className?: string;
};

/** Decorative inside a composition: the composition carries the description. */
export function FloatingImage({ image, loading, className }: FloatingImageProps) {
  return (
    <img
      src={image.src}
      alt=""
      width={image.width}
      height={image.height}
      loading={loading}
      decoding="async"
      draggable={false}
      className={className}
    />
  );
}

export type FloatingBrowserProps = {
  screen: ImageAsset;
  loading: 'lazy' | 'eager';
};

/** A desktop screenshot in a browser window floating above the page. */
export function FloatingBrowser({ screen, loading }: FloatingBrowserProps) {
  return (
    <div className="parallax-drift overflow-hidden rounded-xl border border-border bg-card shadow-float-high">
      <div aria-hidden="true" className="flex gap-1.5 px-3.5 py-2.5">
        <span className="size-2 rounded-full bg-border-mid" />
        <span className="size-2 rounded-full bg-border-mid" />
        <span className="size-2 rounded-full bg-border-mid" />
      </div>
      <FloatingImage image={screen} loading={loading} className="block h-auto w-full" />
    </div>
  );
}

export type FloatingPhonesProps = {
  screens: [ImageAsset, ImageAsset];
  loading: 'lazy' | 'eager';
};

/** Two phones overlapping: the first further back, the second in front and lower. */
export function FloatingPhones({ screens, loading }: FloatingPhonesProps) {
  const [back, front] = screens;
  return (
    <div className="flex items-start justify-center pb-6">
      <div className="w-2/5 parallax-back overflow-hidden rounded-device border-4 border-ink bg-ink shadow-float-high">
        <FloatingImage image={back} loading={loading} className="block h-auto w-full" />
      </div>
      <div className="mt-16 -ml-8 w-2/5 parallax-front overflow-hidden rounded-device border-4 border-ink bg-ink shadow-float-high">
        <FloatingImage image={front} loading={loading} className="block h-auto w-full" />
      </div>
    </div>
  );
}
