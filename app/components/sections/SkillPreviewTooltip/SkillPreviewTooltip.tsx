import { MockMedia } from '@/components/media/MockMedia';
import { Eyebrow } from '@/components/ui/Eyebrow';
import type { SkillPreview } from '@/types/skills';
import { classNames } from '@/utils/classNames';
import { joinMeta } from '@/utils/format';

export type SkillPreviewTooltipProps = {
  preview: SkillPreview | undefined;
  isVisible: boolean;
  /** Viewport position of the top left corner. */
  x: number;
  y: number;
  /** Tilt in degrees. */
  rotation: number;
};

/** Decorative example card that follows the pointer over skill rows. */
export function SkillPreviewTooltip({
  preview,
  isVisible,
  x,
  y,
  rotation,
}: SkillPreviewTooltipProps) {
  return (
    <div
      aria-hidden="true"
      className={classNames(
        'pointer-events-none fixed z-20 box-border w-60 origin-top-left rounded-xl border border-b-2 border-border bg-card px-1.5 pt-1.5 pb-2 shadow-float transition duration-200 ease-standard',
        isVisible ? 'scale-100 opacity-100' : 'scale-94 opacity-0',
      )}
      style={{ left: x, top: y, rotate: `${rotation}deg` }}
    >
      <div className="overflow-hidden rounded-md">
        <MockMedia kind={preview?.mediaKind ?? 'web'} aspect="media" />
      </div>
      <Eyebrow as="p" className="px-1.5 pt-2.5">
        {preview ? joinMeta([preview.title, preview.source]) : ''}
      </Eyebrow>
    </div>
  );
}
