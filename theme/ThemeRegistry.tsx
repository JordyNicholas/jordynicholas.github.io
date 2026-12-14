"use client";

import { ThemeProvider, CssBaseline } from "@mui/material";
import { ColorModeProvider, useColorMode } from "./ColorModeContext";
import { darkTheme, lightTheme } from "./index";

function ThemedApp({ children }: { children: React.ReactNode }) {
  const { mode } = useColorMode();
  const theme = mode === "light" ? lightTheme : darkTheme;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}

/**
 * Color mode context + MUI theme. Default mode is dark; C1.2 persists via localStorage.
 */
export function ThemeRegistry({ children }: { children: React.ReactNode }) {
  return (
    <ColorModeProvider>
      <ThemedApp>{children}</ThemedApp>
    </ColorModeProvider>
  );
}
