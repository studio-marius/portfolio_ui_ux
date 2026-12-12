import { useRef, type ReactNode } from 'react';
import { useImagesLoaded } from '@/hooks/useImagesLoaded';
import { classNames } from '@/utils/classNames';

export type MediaRevealProps = {
  children: ReactNode;
};

/**
 * Shows a shimmering placeholder until every image inside has loaded, then fades the media in,
 * so covers don't pop in one piece at a time. Place it inside a positioned, clipped frame.
 * Without JavaScript the media shows straight away.
 */
export function MediaReveal({ children }: MediaRevealProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const isLoaded = useImagesLoaded(contentRef);

  return (
    <>
      <div
        aria-hidden="true"
        className={classNames(
          'absolute inset-0 skeleton-shimmer bg-border-soft transition-opacity duration-500 ease-out',
          isLoaded ? 'opacity-0' : 'opacity-100 noscript:opacity-0',
        )}
      />
      <div
        ref={contentRef}
        className={classNames(
          'relative transition duration-500 ease-standard',
          isLoaded
            ? 'scale-100 opacity-100'
            : 'scale-102 opacity-0 noscript:scale-100 noscript:opacity-100',
        )}
      >
        {children}
      </div>
    </>
  );
}
