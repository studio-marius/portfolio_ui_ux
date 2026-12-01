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

/** Plain text, or text made of plain and linked segments. */
export type RichText = string | Array<string | InlineLink>;
