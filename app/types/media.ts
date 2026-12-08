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
  /**
   * Two long page screenshots tilted against each other on a background, placed and moving on
   * hover like the wireframe hero. The first lies behind on the left, the second in front.
   */
  | { type: 'pages'; background: ImageAsset; pages: [ImageAsset, ImageAsset]; alt: string }
  /**
   * Whole images side by side on a light surface, never cropped: posters, social posts,
   * packaging. `print`: sheets with a soft shadow. `cutout`: transparent images with a drop
   * shadow that follows their shape. Prints: up to three in a row, four in two rows of two, five
   * or six in two rows of three.
   */
  | { type: 'gallery'; images: ImageAsset[]; look: 'print' | 'cutout'; alt: string }
  /** One transparent image cropped to its outline, e.g. a laptop showing a site. */
  | { type: 'cutout'; image: ImageAsset; alt: string }
  /**
   * Two transparent device mockups (e.g. phones) overlapping a little: the first in front and
   * lower, the second behind it on the right, a little higher.
   */
  | { type: 'mockups'; images: [ImageAsset, ImageAsset]; alt: string }
  /** Wide strips (e.g. interface notices) stacked like cards, each a little offset. */
  | { type: 'stack'; images: ImageAsset[]; alt: string }
  | {
      type: 'video';
      src: string;
      poster: string;
      alt: string;
      width: number;
      height: number;
      loopDuration?: string;
    };
