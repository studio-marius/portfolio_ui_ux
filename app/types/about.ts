import type { ExternalLink, RichText } from '@/types/link';
import type { ImageAsset } from '@/types/media';

export type Fact = {
  term: string;
  description: string;
  /** Optional link shown after the description. */
  link?: ExternalLink;
};

export type AboutContent = {
  heading: string;
  /** May highlight phrases. */
  intro: RichText;
  facts: Fact[];
  portrait: {
    /** Imported image URL from app/assets. */
    src: string;
    alt: string;
    /** Intrinsic size of the image file, so the browser reserves the space. */
    width: number;
    height: number;
    caption: string;
  };
  /** Handwritten signature lying behind the portrait. Decorative. */
  signature: ImageAsset;
  contactPrompt: string;
};
