import type { ReactNode } from 'react';
import { MockMedia } from '@/components/media/MockMedia';
import { ProjectMedia } from '@/components/media/ProjectMedia';
import { Eyebrow } from '@/components/ui/Eyebrow';
import type { PreviewSide } from '@/hooks/useHoverPreview';
import type { SkillRow } from '@/types/skills';
import { classNames } from '@/utils/classNames';
import { joinMeta } from '@/utils/format';
import { getProjectMetaLine } from '@/utils/projectSelectors';
import { getDisplayHost, getLinkedProject } from '@/utils/skillLinks';

type TooltipContent = { media: ReactNode; caption: string };

/* The card is placed by the corner nearest the pointer; it grows and tilts from that corner. */
const SIDE_X_CLASSES: Record<PreviewSide, string> = {
  after: '',
  before: '-translate-x-full',
};
const SIDE_Y_CLASSES: Record<PreviewSide, string> = {
  after: '',
  before: '-translate-y-full',
};
const ORIGIN_CLASSES: Record<`${PreviewSide}-${PreviewSide}`, string> = {
  'after-after': 'origin-top-left',
  'before-after': 'origin-top-right',
  'after-before': 'origin-bottom-left',
  'before-before': 'origin-bottom-right',
};

/**
 * What the card shows for a row:
 * toolkit rows an example, external links a screenshot and the domain,
 * project links the project's own media and its category and year.
 */
function getTooltipContent(row: SkillRow | undefined): TooltipContent {
  const link = row?.link;

  if (link?.kind === 'external') {
    const { image, title } = link.preview;
    return {
      media: (
        <img
          src={image.src}
          alt=""
          width={image.width}
          height={image.height}
          decoding="async"
          className="block aspect-media h-auto w-full bg-surface object-cover object-top"
        />
      ),
      caption: joinMeta([title, getDisplayHost(link.href)]),
    };
  }

  if (link?.kind === 'project') {
    const project = getLinkedProject(link.slug);
    return {
      media: <ProjectMedia media={project.media} />,
      caption: joinMeta([project.title, getProjectMetaLine(project)]),
    };
  }

  return {
    media: <MockMedia kind={row?.preview?.mediaKind ?? 'web'} aspect="media" />,
    caption: row?.preview ? joinMeta([row.preview.title, row.preview.source]) : '',
  };
}

export type SkillPreviewTooltipProps = {
  /** The hovered row. Its preview or link decides what the card shows. */
  row: SkillRow | undefined;
  isVisible: boolean;
  /** Viewport position of the corner nearest the pointer. */
  x: number;
  y: number;
  /** Which side of the pointer the card sits on, horizontally and vertically. */
  sideX: PreviewSide;
  sideY: PreviewSide;
  /** Tilt in degrees. */
  rotation: number;
};

/** Decorative preview card that follows the pointer over skill rows. */
export function SkillPreviewTooltip({
  row,
  isVisible,
  x,
  y,
  sideX,
  sideY,
  rotation,
}: SkillPreviewTooltipProps) {
  const { media, caption } = getTooltipContent(row);

  return (
    <div
      aria-hidden="true"
      className={classNames(
        'pointer-events-none fixed z-20 box-border w-60 rounded-xl border border-b-2 border-border bg-card px-1.5 pt-1.5 pb-2 shadow-float transition duration-200 ease-standard',
        SIDE_X_CLASSES[sideX],
        SIDE_Y_CLASSES[sideY],
        ORIGIN_CLASSES[`${sideX}-${sideY}`],
        isVisible ? 'scale-100 opacity-100' : 'scale-94 opacity-0',
      )}
      style={{ left: x, top: y, rotate: `${rotation}deg` }}
    >
      <div className="overflow-hidden rounded-md">{media}</div>
      <Eyebrow as="p" className="px-1.5 pt-2.5">
        {caption}
      </Eyebrow>
    </div>
  );
}
