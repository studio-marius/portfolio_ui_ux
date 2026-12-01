/** Separator used between metadata parts, e.g. "Product | 2026". */
export const META_SEPARATOR = ' | ';

/** Separator between breadcrumb steps, e.g. "Projects / Product / VELLAP". */
export const BREADCRUMB_SEPARATOR = ' / ';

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
