import { BusinessCardFace } from '@/components/contact/BusinessCardFace';
import { SheetIconButton } from '@/components/contact/SheetIconButton';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Monogram } from '@/components/ui/Monogram';
import { SITE_OWNER } from '@/content/site';
import { UI } from '@/content/ui';
import { classNames } from '@/utils/classNames';

/** The four stripes across the card. */
const STRIPE_CLASSES = [
  'bg-card-stripe-ember',
  'bg-card-stripe-peach',
  'bg-card-stripe-sand',
  'bg-card-stripe-sage',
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
      {/* Phones show a simpler front: no monogram and no contact details, those are on the back. */}
      <div className="flex items-start justify-between gap-3">
        <div className="hidden desktop:block">
          <Monogram initials={SITE_OWNER.initials} size="md" />
        </div>
        <div className="flex flex-1 items-center justify-between gap-3 desktop:flex-none">
          <Eyebrow tone="shell">{SITE_OWNER.jobTitle}</Eyebrow>
          <SheetIconButton kind="close" label={UI.contactSheet.closeLabel} onPress={onClose} />
        </div>
      </div>

      {/*
       * The stripes run across the card between the header and the name. They are part of the
       * layout, so they never cover the name. The spacing places them at about 37% of the
       * card height, as in the sketch.
       */}
      <div aria-hidden="true" className="-mx-6 my-5 flex flex-col desktop:mt-10.75 desktop:mb-8.75">
        {STRIPE_CLASSES.map((colourClass) => (
          <span key={colourClass} className={classNames('h-1.75', colourClass)} />
        ))}
      </div>

      <div className="flex-1" />

      <div className="flex items-end justify-between gap-3 desktop:gap-4">
        <div className="flex min-w-0 flex-col gap-2.5">
          <span className="font-heading text-title desktop:text-headline">{SITE_OWNER.name}</span>
          <div className="hidden flex-col gap-0.75 font-mono text-caption text-on-shell-muted desktop:flex">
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
