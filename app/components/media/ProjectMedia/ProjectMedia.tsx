import { useEffect, useRef } from 'react';
import { ASPECT_CLASSES } from '@/components/media/aspect';
import { GalleryMedia } from '@/components/media/GalleryMedia';
import { LayeredMedia } from '@/components/media/LayeredMedia';
import { MockMedia } from '@/components/media/MockMedia';
import { PageScreens } from '@/components/media/PageScreens';
import { BrowserScreen, PhoneScreens } from '@/components/media/ScreenMedia';
import { WireMedia } from '@/components/media/WireMedia';
import type { MediaAspect, ProjectMedia as ProjectMediaData } from '@/types/media';
import { classNames } from '@/utils/classNames';
import { prefersReducedMotion } from '@/utils/motion';

/** Real media zooms in slightly while a linked card is hovered. */
const REAL_MEDIA_CLASSES =
  'block h-auto w-full object-cover transition-transform duration-700 ease-standard group-hover/link:scale-104';

type VideoMedia = Extract<ProjectMediaData, { type: 'video' }>;

/** Muted video loop that only starts playing when the visitor allows motion. */
function LoopVideo({ media, aspect }: { media: VideoMedia; aspect: MediaAspect }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion()) return;
    video.play().catch(() => {
      // Autoplay can be blocked by the browser. The poster stays visible then.
    });
  }, []);

  return (
    <video
      ref={videoRef}
      src={media.src}
      poster={media.poster}
      width={media.width}
      height={media.height}
      aria-label={media.alt}
      muted
      loop
      playsInline
      preload="metadata"
      className={classNames(REAL_MEDIA_CLASSES, ASPECT_CLASSES[aspect])}
    />
  );
}

export type ProjectMediaProps = {
  media: ProjectMediaData;
  aspect?: MediaAspect;
  /** Use `eager` for media above the fold, like the hero on a project page. */
  loading?: 'lazy' | 'eager';
};

/**
 * Renders any project media: CSS placeholders, framed screenshots, images and video loops.
 * Cards and pages only ever use this component, so swapping media is a data change.
 */
export function ProjectMedia({ media, aspect = 'media', loading = 'lazy' }: ProjectMediaProps) {
  switch (media.type) {
    case 'mock':
      return <MockMedia kind={media.kind} aspect={aspect} />;
    case 'wire':
      return <WireMedia kind={media.kind} aspect={aspect} />;
    case 'browser':
      return (
        <BrowserScreen screen={media.screen} alt={media.alt} aspect={aspect} loading={loading} />
      );
    case 'phones':
      return (
        <PhoneScreens screens={media.screens} alt={media.alt} aspect={aspect} loading={loading} />
      );
    case 'layered':
      return (
        <LayeredMedia
          background={media.background}
          subject={media.subject}
          alt={media.alt}
          aspect={aspect}
          loading={loading}
        />
      );
    case 'pages':
      return (
        <PageScreens
          background={media.background}
          pages={media.pages}
          alt={media.alt}
          aspect={aspect}
          loading={loading}
        />
      );
    case 'gallery':
      return (
        <GalleryMedia
          images={media.images}
          look={media.look}
          alt={media.alt}
          aspect={aspect}
          loading={loading}
        />
      );
    case 'cutout':
      return (
        <GalleryMedia
          images={[media.image]}
          look="cutout"
          alt={media.alt}
          aspect={aspect}
          loading={loading}
        />
      );
    case 'stack':
      return (
        <GalleryMedia
          images={media.images}
          look="print"
          alt={media.alt}
          aspect={aspect}
          loading={loading}
        />
      );
    case 'mockups':
      return (
        <GalleryMedia
          images={media.images}
          look="cutout"
          alt={media.alt}
          aspect={aspect}
          loading={loading}
        />
      );
    case 'image':
      return (
        <img
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          loading={loading}
          decoding="async"
          className={classNames(REAL_MEDIA_CLASSES, ASPECT_CLASSES[aspect])}
        />
      );
    case 'video':
      return <LoopVideo media={media} aspect={aspect} />;
  }
}
