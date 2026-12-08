import { StickyNote } from '@/components/ui/StickyNote';
import { UI } from '@/content/ui';
import type { Achievement } from '@/types/project';
import { classNames } from '@/utils/classNames';

export type AchievementNoteProps = {
  achievements: Achievement[];
};

function toLine(achievement: Achievement) {
  return typeof achievement === 'string' ? { text: achievement, isEmphasized: false } : achievement;
}

/**
 * A yellow sticky note taped over the hero image, listing what the project achieved. It sits on
 * the hero's lower right corner and sticks out past the frame on wide screens; on narrow ones it
 * overlaps the hero's lower edge.
 */
export function AchievementNote({ achievements }: AchievementNoteProps) {
  return (
    <aside
      aria-label={UI.project.achievementsTitle}
      className="relative z-10 -mt-12 mr-2 ml-auto w-64 rotate-2 desktop:absolute desktop:-right-8 desktop:bottom-10 desktop:mt-0 desktop:mr-0 desktop:w-72"
    >
      <StickyNote size="note">
        <p className="m-0 border-b-2 border-current pb-2 font-mono text-body-lg leading-none font-medium tracking-label uppercase">
          {UI.project.achievementsTitle}
        </p>
        <ul className="m-0 list-none p-0">
          {achievements.map(toLine).map(({ text, isEmphasized }) => (
            <li
              key={text}
              className={classNames(
                'flex gap-2.5 border-b border-ink/10 py-2 text-small last:border-b-0',
                isEmphasized && 'font-semibold',
              )}
            >
              <span aria-hidden="true" className="mt-1 size-3 flex-none text-note-check">
                <svg viewBox="0 0 12 12" fill="none" className="size-full">
                  <path
                    d="M2 6.5 4.8 9 10 3"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              {text}
            </li>
          ))}
        </ul>
      </StickyNote>
    </aside>
  );
}
