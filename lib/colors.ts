// Helpers for colours that come from data (e.g. team.json "rgb" values).
//
// A data colour can be EITHER:
//   • raw channels:  "59,130,246"            → fixed colour, unaffected by the theme
//   • a CSS colour:  "var(--color-accent-primary)"  → follows the theme tokens
//     in app/globals.css (use this for "brand" coloured people/teams)

const CHANNELS = /^\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*$/;

/** Returns a valid CSS colour for either format above. */
export function toColor(value: string): string {
  return CHANNELS.test(value) ? `rgb(${value})` : value;
}

/** Same colour at the given opacity (0–1). */
export function tint(value: string, alpha: number): string {
  if (alpha >= 1) return toColor(value);
  return `color-mix(in srgb, ${toColor(value)} ${Math.round(alpha * 1000) / 10}%, transparent)`;
}
