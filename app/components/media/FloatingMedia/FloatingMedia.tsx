import { useRef } from 'react';
import { ProjectMedia } from '@/components/media/ProjectMedia';
import { WireMedia } from '@/components/media/WireMedia';
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import type { ProjectMedia as ProjectMediaData } from '@/types/media';
import { classNames } from '@/utils/classNames';
import {
  FloatingCutout,
  FloatingMockups,
  FloatingPrint,
  FloatingPrints,
  FloatingRow,
  FloatingStack,
} from './FloatingObjects';
import { FloatingBrowser, FloatingPhones } from './FloatingScreens';

function FloatingComposition({
  media,
  loading,
}: {
  media: ProjectMediaData;
  loading: 'lazy' | 'eager';
}) {
  switch (media.type) {
    case 'browser':
      return <FloatingBrowser screen={media.screen} loading={loading} />;
    case 'phones':
      return <FloatingPhones screens={media.screens} loading={loading} />;
    case 'cutout':
      return <FloatingCutout image={media.image} loading={loading} />;
    case 'stack':
      return <FloatingStack images={media.images} loading={loading} />;
    case 'mockups':
      return <FloatingMockups images={media.images} loading={loading} />;
    case 'layered':
      return <FloatingCutout image={media.subject} loading={loading} />;
    case 'gallery':
      return media.look === 'print' ? (
        <FloatingPrints images={media.images} loading={loading} />
      ) : (
        <FloatingRow images={media.images} loading={loading} />
      );
    case 'wire':
      return (
        <div className="parallax-drift">
          <WireMedia kind={media.kind} aspect="wide" surface="none" />
        </div>
      );
    // TODO(content): photos with a background, until their cut-out versions arrive.
    case 'image':
      return <FloatingPrint image={media} loading={loading} />;
    // Placeholders and video keep their own surface, as a floating panel.
    case 'mock':
    case 'pages':
    case 'video':
      return (
        <div className="parallax-drift overflow-hidden rounded-media shadow-float-high">
          <ProjectMedia media={media} aspect="wide" loading={loading} />
        </div>
      );
  }
}

export type FloatingMediaProps = {
  media: ProjectMediaData;
  /** Use `eager` for media above the fold. */
  loading?: 'lazy' | 'eager';
  className?: string;
};

/**
 * Project media without frame or background, floating on the page: screenshots in a browser
 * window or phones, transparent cut-outs with their own shadow. It rises in the first time it
 * scrolls into view, and its layers drift apart while it scrolls through. Case studies with the showcase layout use it instead of ProjectMedia.
 */
export function FloatingMedia({ media, loading = 'lazy', className }: FloatingMediaProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  useScrollProgress(stageRef);
  useRevealOnScroll(stageRef);

  // Placeholders have no description; everything else is one image to assistive technology.
  const label = 'alt' in media ? media.alt : undefined;

  return (
    <div
      ref={stageRef}
      role={label === undefined ? undefined : 'img'}
      aria-label={label}
      className={classNames('relative', className)}
    >
      <FloatingComposition media={media} loading={loading} />
    </div>
  );
}
