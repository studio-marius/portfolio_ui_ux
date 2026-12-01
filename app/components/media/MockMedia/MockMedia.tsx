import { ASPECT_CLASSES } from '@/components/media/aspect';
import { MOCK_MEDIA_LABEL } from '@/content/media';
import type { MediaAspect, MockKind } from '@/types/media';
import { classNames } from '@/utils/classNames';

const TINT_CLASSES: Record<MockKind, string> = {
  app: 'bg-placeholder-app',
  web: 'bg-placeholder-web',
  mobile: 'bg-placeholder-mobile',
};

/** The window slides up while a linked card is hovered. */
const WINDOW_MOTION =
  'transition-transform duration-700 ease-standard group-hover/link:-translate-y-2.5';
const WINDOW_FRAME =
  'absolute inset-x-9/100 top-13/100 h-full rounded-xl border border-border bg-card shadow-window';

const APP_LIST_ROW_COLOURS = ['bg-border-mid', 'bg-surface', 'bg-surface', 'bg-surface'];
const APP_PANEL_LINE_WIDTHS = ['w-55/100', 'w-full', 'w-86/100', 'w-94/100', 'w-68/100'];

const PHONES = [
  { offsetClass: '', screenClass: 'bg-shell-hover' },
  { offsetClass: 'translate-y-1/7', screenClass: 'bg-surface' },
];

function AppWindow() {
  return (
    <div className={classNames(WINDOW_FRAME, WINDOW_MOTION, 'flex gap-3.5 p-2')}>
      <div className="w-13/100 rounded-md bg-shell-hover" />
      <div className="flex flex-1 flex-col gap-2.5 pt-3.5">
        <div className="h-2.5 w-45/100 rounded-full bg-border-mid" />
        {APP_LIST_ROW_COLOURS.map((colourClass, index) => (
          <div key={index} className={classNames('h-5 w-full rounded-sm', colourClass)} />
        ))}
      </div>
      <div className="flex w-38/100 flex-col gap-3.5 rounded-md bg-surface px-3.5 py-4.5">
        {APP_PANEL_LINE_WIDTHS.map((widthClass, index) => (
          <div key={index} className={classNames('h-2 rounded-full bg-border-mid', widthClass)} />
        ))}
      </div>
    </div>
  );
}

function WebWindow() {
  return (
    <div className={classNames(WINDOW_FRAME, WINDOW_MOTION, 'flex flex-col gap-7 px-6 py-4')}>
      <div className="flex gap-1.5">
        <span className="size-2 rounded-full bg-border-mid" />
        <span className="size-2 rounded-full bg-border-mid" />
        <span className="size-2 rounded-full bg-border-mid" />
      </div>
      <div className="flex gap-6">
        <div className="flex flex-1 flex-col gap-2.5">
          <div className="h-5.5 w-88/100 rounded-sm bg-shell-hover" />
          <div className="h-5.5 w-62/100 rounded-sm bg-shell-hover" />
          <div className="mt-2.5 h-2 w-76/100 rounded-full bg-border-mid" />
          <div className="h-2 w-58/100 rounded-full bg-border-mid" />
          <div className="mt-3 h-7 w-21 rounded-sm bg-accent" />
        </div>
        <div className="h-42.5 w-36/100 rounded-md bg-surface" />
      </div>
    </div>
  );
}

function Phones() {
  return (
    <div
      className={classNames(
        'absolute inset-x-0 top-16/100 flex h-full items-start justify-center gap-4',
        WINDOW_MOTION,
      )}
    >
      {PHONES.map((phone, index) => (
        <div
          key={index}
          className={classNames(
            'flex h-full w-28/100 flex-col gap-3 rounded-device border border-border bg-card px-3.5 py-6 shadow-window',
            phone.offsetClass,
          )}
        >
          <div className="h-2.5 w-1/2 rounded-full bg-border-mid" />
          <div className={classNames('h-21 rounded-lg', phone.screenClass)} />
          <div className="h-10 rounded-lg bg-surface" />
          <div className="h-10 rounded-lg bg-surface" />
        </div>
      ))}
    </div>
  );
}

export type MockMediaProps = {
  kind: MockKind;
  aspect: MediaAspect;
};

/** CSS-drawn placeholder for a looping screen recording. */
export function MockMedia({ kind, aspect }: MockMediaProps) {
  return (
    <div
      role="img"
      aria-label={MOCK_MEDIA_LABEL}
      data-ascii="media"
      className={classNames(
        'relative w-full overflow-hidden',
        ASPECT_CLASSES[aspect],
        TINT_CLASSES[kind],
      )}
    >
      {kind === 'app' && <AppWindow />}
      {kind === 'web' && <WebWindow />}
      {kind === 'mobile' && <Phones />}
    </div>
  );
}
