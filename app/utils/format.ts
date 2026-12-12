import type { RichText } from '@/types/link';

/** Separator used between metadata parts, e.g. "Product | 2026". */
export const META_SEPARATOR = ' | ';

/** Pads a number with leading zeros, e.g. 1 -> "01". */
export function padNumber(value: number, length = 2): string {
  return String(value).padStart(length, '0');
}

/** Joins metadata parts with the shared separator. */
export function joinMeta(parts: Array<string | number>): string {
  return parts.join(META_SEPARATOR);
}

/** Formats a count with the right noun, e.g. "5 areas" or "1 area". */
export function formatCount(count: number, unit: { singular: string; plural: string }): string {
  return `${count} ${count === 1 ? unit.singular : unit.plural}`;
}

/** Rich text as plain text, without links or highlights, e.g. for meta tags and llms.txt. */
export function toPlainText(text: RichText): string {
  if (typeof text === 'string') return text;
  return text
    .map((part) => {
      if (typeof part === 'string') return part;
      return 'highlight' in part ? part.highlight : part.text;
    })
    .join('');
}
