import { type MouseEvent, useEffect, useRef, useState } from 'react';
import { ContactCardBack } from '@/components/contact/ContactCardBack';
import { ContactCardFront } from '@/components/contact/ContactCardFront';
import { UI } from '@/content/ui';

type CardSide = 'front' | 'back';

export type ContactSheetProps = {
  isOpen: boolean;
  onClose: () => void;
  /** Reports the dialog element, so overlays like confetti can render above it. */
  onDialogChange: (dialog: HTMLDialogElement | null) => void;
};

/**
 * The business card in the bottom right corner, opened from "Get in touch".
 * A modal dialog: focus moves into it, Escape and a click outside close it,
 * and focus returns to the button that opened it.
 */
export function ContactSheet({ isOpen, onClose, onDialogChange }: ContactSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<Element | null>(null);
  const [side, setSide] = useState<CardSide>('front');
  const [hasFlippedBack, setHasFlippedBack] = useState(false);

  useEffect(() => {
    onDialogChange(dialogRef.current);
    return () => onDialogChange(null);
  }, [onDialogChange]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      openerRef.current = document.activeElement;
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  /** Runs for every way of closing: Escape, the close buttons and clicks outside. */
  const handleDialogClose = () => {
    setSide('front');
    setHasFlippedBack(false);
    onClose();
    if (openerRef.current instanceof HTMLElement) openerRef.current.focus();
  };

  const handleDialogClick = (event: MouseEvent<HTMLDialogElement>) => {
    // The card fills the dialog box, so a click on the dialog itself is a click on the backdrop.
    if (event.target === event.currentTarget) dialogRef.current?.close();
  };

  const closeDialog = () => dialogRef.current?.close();

  const showBack = () => setSide('back');

  const showFront = () => {
    setSide('front');
    setHasFlippedBack(true);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={UI.contactSheet.dialogLabel}
      onClose={handleDialogClose}
      onClick={handleDialogClick}
      className="fixed inset-auto right-7 bottom-7 m-0 max-h-none w-sheet max-w-none overflow-visible border-0 bg-transparent p-0 text-on-shell backdrop:bg-transparent"
    >
      <div className="-rotate-2 transition-transform duration-250 ease-standard perspective-distant hover:rotate-0 motion-safe:animate-sheet-rise">
        {side === 'front' ? (
          <ContactCardFront
            onFlip={showBack}
            onClose={closeDialog}
            shouldFocusFlipButton={hasFlippedBack}
          />
        ) : (
          <ContactCardBack onBack={showFront} onClose={closeDialog} />
        )}
      </div>
    </dialog>
  );
}
