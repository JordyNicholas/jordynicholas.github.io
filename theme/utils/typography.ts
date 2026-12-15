import { fontVars } from "../fontTokens";

const displayFamily = `var(${fontVars.fraunces}), "Times New Roman", serif`;
const bodyFamily = `var(${fontVars.plexSans}), "Helvetica Neue", sans-serif`;

/**
 * MUI typography — client-safe. Reads CSS variables set by theme/fonts.ts on <html>.
 * Display: Fraunces · Body/UI: IBM Plex Sans (Mono via fontVars.plexMono in accents).
 */
export const typography = {
  fontFamily: bodyFamily,
  h1: { fontFamily: displayFamily },
  h2: { fontFamily: displayFamily },
  h3: { fontFamily: displayFamily },
  h4: { fontFamily: displayFamily },
  h5: { fontFamily: displayFamily },
  h6: { fontFamily: displayFamily },
  button: { fontFamily: bodyFamily, textTransform: "none" as const },
};

export type Typography = typeof typography;
