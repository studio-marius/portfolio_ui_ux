import { BusinessCardFace } from '@/components/contact/BusinessCardFace';
import { SheetIconButton } from '@/components/contact/SheetIconButton';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Monogram } from '@/components/ui/Monogram';
import { SITE_OWNER } from '@/content/site';
import { UI } from '@/content/ui';
import { classNames } from '@/utils/classNames';

/** The section colours as four stripes across the card. */
const STRIPE_CLASSES = [
  'bg-marker-projects',
  'bg-marker-skills',
  'bg-marker-neutral',
  'bg-marker-contact',
];

export type ContactCardFrontProps = {
  onFlip: () => void;
  onClose: () => void;
  /** Moves focus to the flip button, e.g. after coming back from the back side. */
  shouldFocusFlipButton: boolean;
};

export function ContactCardFront({
  onFlip,
  onClose,
  shouldFocusFlipButton,
}: ContactCardFrontProps) {
  return (
    <BusinessCardFace side="front">
      <div aria-hidden="true" className="absolute inset-x-0 top-37/100 flex flex-col">
        {STRIPE_CLASSES.map((colourClass) => (
          <span key={colourClass} className={classNames('h-1.75', colourClass)} />
        ))}
      </div>

      <div className="flex items-start justify-between gap-3">
        <Monogram initials={SITE_OWNER.initials} size="md" />
        <div className="flex items-center gap-3">
          <Eyebrow tone="shell">{SITE_OWNER.jobTitle}</Eyebrow>
          <SheetIconButton kind="close" label={UI.contactSheet.closeLabel} onPress={onClose} />
        </div>
      </div>

      <div className="flex-1" />

      <div className="flex items-end justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-2.5">
          <span className="flex items-center gap-2.5 text-headline">
            {SITE_OWNER.name}
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
          </span>
          <div className="flex flex-col gap-0.75 font-mono text-caption text-on-shell-muted">
            <a href={`mailto:${SITE_OWNER.email}`} className="text-on-shell underline">
              {SITE_OWNER.email}
            </a>
            <span>{SITE_OWNER.phone}</span>
            <span>{SITE_OWNER.location}</span>
          </div>
        </div>
        <Button
          variant="light"
          onClick={onFlip}
          className="flex-none"
          autoFocus={shouldFocusFlipButton}
        >
          {UI.contactSheet.flipButton}
        </Button>
      </div>
    </BusinessCardFace>
  );
}
