/**
 * Utility to join class names conditionally.
 * Usage: cn("base-class", condition && "optional-class", ...)
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}