type ClassValue = string | number | null | undefined | false;

/** Minimal classnames joiner — filters falsy values, no extra dependency. */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}
