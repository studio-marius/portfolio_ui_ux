import type { RefObject } from 'react';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { UI } from '@/content/ui';
import { useHasScrolledPast } from '@/hooks/useHasScrolledPast';
import { classNames } from '@/utils/classNames';
import { getHomeSectionPath } from '@/utils/paths';

export type FloatingBackButtonProps = {
  /** The button appears once this element (the hero) has scrolled out of view upwards. */
  revealAfterRef: RefObject<HTMLElement | null>;
};

/**
 * "Take me back" to all projects, pinned to the top left of the page while reading a case study.
 * Hidden (and out of the tab order) while the hero and the links above it are still in view.
 */
export function FloatingBackButton({ revealAfterRef }: FloatingBackButtonProps) {
  const isVisible = useHasScrolledPast(revealAfterRef);

  return (
    // Sticky and zero height, so it takes no room in the page. Same offsets as the filter bar.
    <div className="sticky top-20 z-20 h-0 desktop:-top-4">
      <div
        inert={!isVisible}
        className={classNames(
          'w-fit transition duration-200 ease-standard',
          isVisible ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0',
        )}
      >
        <Button variant="dark" to={getHomeSectionPath('projects')} className="group/back gap-2">
          <Icon
            name="arrowLeft"
            size={13}
            className="flex-none transition-transform duration-200 ease-standard group-hover/back:-translate-x-0.75"
          />
          {UI.project.takeMeBack}
        </Button>
      </div>
    </div>
  );
}
