import { fontVars } from "../fontTokens";

const soraFamily = `var(${fontVars.sora}), sans-serif`;
const sourceSans3Family = `var(${fontVars.sourceSans3}), sans-serif`;

/**
 * MUI typography — client-safe. Reads CSS variables set by theme/fonts.ts on <html>.
 */
export const typography = {
  fontFamily: sourceSans3Family,
  h1: { fontFamily: soraFamily },
  h2: { fontFamily: soraFamily },
  h3: { fontFamily: soraFamily },
  h4: { fontFamily: soraFamily },
  h5: { fontFamily: soraFamily },
  h6: { fontFamily: soraFamily },
  button: { fontFamily: soraFamily, textTransform: "none" as const },
};

export type Typography = typeof typography;
