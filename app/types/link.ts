/** A link to another website. Opens in a new tab. */
export type ExternalLink = {
  label: string;
  /** Full address including https://. */
  href: string;
};

/** A linked part of a line of text, e.g. the name in "from Josh W. Comeau". */
export type InlineLink = {
  text: string;
  href: string;
};

/** Section colour of a highlighted phrase, as a light tint behind the text. */
export type HighlightTone = 'projects' | 'skills' | 'contact';

/** A phrase marked as if with a highlighter, e.g. "websites". */
export type InlineHighlight = {
  highlight: string;
  tone: HighlightTone;
};

/** Plain text, or text made of plain, linked and highlighted segments. */
export type RichText = string | Array<string | InlineLink | InlineHighlight>;
