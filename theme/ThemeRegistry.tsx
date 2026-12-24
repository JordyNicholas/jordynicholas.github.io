"use client";

import { ThemeProvider, CssBaseline } from "@mui/material";
import { MotionConfig } from "motion/react";
import { ColorModeProvider, useColorMode } from "./ColorModeContext";
import { darkTheme, lightTheme } from "./index";

function ThemedApp({ children }: { children: React.ReactNode }) {
  const { mode } = useColorMode();
  const theme = mode === "light" ? lightTheme : darkTheme;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeProvider>
  );
}

/**
 * Color mode context + MUI theme. Default mode is dark; C1.2 persists via localStorage.
 * Motion respects `prefers-reduced-motion` via MotionConfig.
 */
export function ThemeRegistry({ children }: { children: React.ReactNode }) {
  return (
    <ColorModeProvider>
      <ThemedApp>{children}</ThemedApp>
    </ColorModeProvider>
  );
}
