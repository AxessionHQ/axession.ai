/**
 * Joins class names, dropping falsy values. Kept local so the site needs no class-name library.
 */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
