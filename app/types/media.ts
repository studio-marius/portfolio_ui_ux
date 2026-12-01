/** Kinds of the CSS-drawn screen mock placeholder. */
export type MockKind = 'app' | 'web' | 'mobile';

/** Kinds of the CSS-drawn wireframe placeholder. */
export type WireKind = 'hero' | 'flow' | 'notice' | 'shop' | 'flows';

/** Frame proportions used for project media. */
export type MediaAspect = 'media' | 'wide';

/**
 * Media shown on project cards and case study pages.
 * The placeholders are replaced with `image` or `video` entries once real media exists.
 * `loopDuration` turns on the "Loop 0:12" badge on cards.
 */
export type ProjectMedia =
  | { type: 'mock'; kind: MockKind; loopDuration?: string }
  | { type: 'wire'; kind: WireKind }
  | { type: 'image'; src: string; alt: string; width: number; height: number }
  | {
      type: 'video';
      src: string;
      poster: string;
      alt: string;
      width: number;
      height: number;
      loopDuration?: string;
    };
