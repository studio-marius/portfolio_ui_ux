import { useEffect, useRef } from 'react';
import { BusinessCardFace } from '@/components/contact/BusinessCardFace';
import { SheetIconButton } from '@/components/contact/SheetIconButton';
import { SITE_OWNER } from '@/content/site';
import { UI } from '@/content/ui';

export type ContactCardBackProps = {
  onBack: () => void;
  onClose: () => void;
};

/**
 * Back of the business card: the email address, and on phones also the phone number and
 * location, which the simpler mobile front leaves out.
 * A contact form can replace this component later without touching the sheet.
 */
export function ContactCardBack({ onBack, onClose }: ContactCardBackProps) {
  const emailLinkRef = useRef<HTMLAnchorElement>(null);

  // The flip button disappears with the front, so focus moves to the email link.
  useEffect(() => {
    emailLinkRef.current?.focus();
  }, []);

  return (
    <BusinessCardFace side="back">
      <div className="flex items-center justify-between gap-3">
        <SheetIconButton kind="back" label={UI.contactSheet.backLabel} onPress={onBack} />
        <SheetIconButton kind="close" label={UI.contactSheet.closeLabel} onPress={onClose} />
      </div>
      <a
        ref={emailLinkRef}
        href={`mailto:${SITE_OWNER.email}`}
        className="self-start text-subtitle break-all text-on-shell underline"
      >
        {SITE_OWNER.email}
      </a>
      <div className="flex flex-col gap-1 font-mono text-caption text-on-shell-muted desktop:hidden">
        <a href={`tel:${SITE_OWNER.phone.replace(/\s/g, '')}`} className="self-start text-inherit">
          {SITE_OWNER.phone}
        </a>
        <span>{SITE_OWNER.location}</span>
      </div>
    </BusinessCardFace>
  );
}
