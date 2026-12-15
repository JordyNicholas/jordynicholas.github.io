/**
 * CSS custom property names for MUI typography (`var(--…)`).
 * Safe to import from Server and Client modules.
 *
 * Must stay identical to the string literals in `theme/fonts.ts` (next/font
 * only accepts literals at the loader call site).
 */
export const fontVars = {
  fraunces: "--font-fraunces",
  plexSans: "--font-ibm-plex-sans",
  plexMono: "--font-ibm-plex-mono",
} as const;

export type FontVarName = (typeof fontVars)[keyof typeof fontVars];
