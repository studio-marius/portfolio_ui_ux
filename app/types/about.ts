import type { ExternalLink } from '@/types/link';

export type Fact = {
  term: string;
  description: string;
  /** Optional link shown after the description. */
  link?: ExternalLink;
};

export type AboutContent = {
  heading: string;
  intro: string;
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
  contactPrompt: string;
};
