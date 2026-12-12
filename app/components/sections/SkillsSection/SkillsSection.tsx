import { SkillPreviewTooltip } from '@/components/sections/SkillPreviewTooltip';
import { SkillTable } from '@/components/sections/SkillTable';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectionTab } from '@/components/ui/SectionTab';
import { Toolbox } from '@/components/ui/ToolBox';
import { SITE_OWNER } from '@/content/site';
import { SKILL_GROUPS, TOOLBOX } from '@/content/skills';
import { UI } from '@/content/ui';
import { useHoverPreview } from '@/hooks/useHoverPreview';

/** All rows across the tables, in order, so a row index finds its tooltip content. */
const ALL_ROWS = SKILL_GROUPS.flatMap((group) => group.rows);

/** Index of each group's first row in ALL_ROWS. */
const FIRST_ROW_INDEXES = SKILL_GROUPS.map((_, groupIndex) =>
  SKILL_GROUPS.slice(0, groupIndex).reduce((total, group) => total + group.rows.length, 0),
);

/** Skills heading and the tables. Hovering a row shows its example or a preview of its link. */
export function SkillsSection() {
  const preview = useHoverPreview();
  const activeRow = preview.activeIndex === undefined ? undefined : ALL_ROWS[preview.activeIndex];

  return (
    <section
      id="skills"
      onPointerMove={preview.handlePointerMove}
      onPointerLeave={preview.handlePointerLeave}
      className="relative flex scroll-mt-22 flex-col gap-12 desktop:scroll-mt-9.25"
    >
      <SectionTab tone="skills" placement="top" />

      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
        <SectionHeading as="h2">{UI.skills.heading}</SectionHeading>
        <p className="m-0 max-w-110 text-lead text-muted">{UI.skills.intro}</p>
      </div>

      {SKILL_GROUPS.map((group, groupIndex) => (
        <SkillTable
          key={group.id}
          group={group}
          firstRowIndex={FIRST_ROW_INDEXES[groupIndex] ?? 0}
        />
      ))}

      <SkillPreviewTooltip
        row={activeRow}
        isVisible={
          preview.isVisible && (activeRow?.preview !== undefined || activeRow?.link !== undefined)
        }
        x={preview.x}
        y={preview.y}
        sideX={preview.sideX}
        sideY={preview.sideY}
        rotation={preview.rotation}
      />

      <Toolbox
        title={TOOLBOX.title}
        owner={SITE_OWNER.name}
        ownerLabel={TOOLBOX.ownerLabel}
        tools={TOOLBOX.tools}
        note={TOOLBOX.note}
        hint={TOOLBOX.hint}
        isSpaceBalanced
      />
    </section>
  );
}
