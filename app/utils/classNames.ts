/**
 * Joins complete class strings and skips falsy values.
 * Only pass whole class names, never build them from parts, so Tailwind can detect them.
 */
export function classNames(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
