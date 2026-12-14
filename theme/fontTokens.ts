/**
 * CSS custom property names for MUI typography (`var(--…)`).
 * Safe to import from Server and Client modules.
 *
 * Must stay identical to the string literals in `theme/fonts.ts` (next/font
 * only accepts literals at the loader call site).
 */
export const fontVars = {
  sora: "--font-sora-sans",
  sourceSans3: "--font-source-sans-3",
} as const;

export type FontVarName = (typeof fontVars)[keyof typeof fontVars];
