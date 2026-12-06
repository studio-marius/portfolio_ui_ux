/** Kinds of the CSS-drawn screen mock placeholder. */
export type MockKind = 'app' | 'web' | 'mobile';

/** Kinds of the CSS-drawn wireframe placeholder. */
export type WireKind = 'hero' | 'flow' | 'notice' | 'shop' | 'flows';

/** Frame proportions used for project media. */
export type MediaAspect = 'media' | 'wide';

/** An imported image file with its intrinsic size, so the browser reserves the space. */
export type ImageAsset = { src: string; width: number; height: number };

/**
 * Media shown on project cards and case study pages.
 * The placeholders are replaced with `browser`, `phones`, `image` or `video` entries once real media exists.
 * `loopDuration` turns on the "Loop 0:12" badge on cards.
 */
export type ProjectMedia =
  | { type: 'mock'; kind: MockKind; loopDuration?: string }
  | { type: 'wire'; kind: WireKind }
  | { type: 'image'; src: string; alt: string; width: number; height: number }
  /** A desktop screenshot inside the browser window frame. Slides up on hover like the mock. */
  | { type: 'browser'; screen: ImageAsset; alt: string }
  /** Two mobile screenshots inside the phone frames. Slide up on hover like the mock. */
  | { type: 'phones'; screens: [ImageAsset, ImageAsset]; alt: string }
  /**
   * A background and a cut-out subject (transparent image) with the same proportions.
   * The layers move apart on hover like the wireframe hero.
   */
  | { type: 'layered'; background: ImageAsset; subject: ImageAsset; alt: string }
  | {
      type: 'video';
      src: string;
      poster: string;
      alt: string;
      width: number;
      height: number;
      loopDuration?: string;
    };
