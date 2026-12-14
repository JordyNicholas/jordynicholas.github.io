"use client";

import { ThemeProvider, CssBaseline } from "@mui/material";
import { darkTheme } from "./index";

/**
 * C1.1: dark theme only. C1.2 adds mode toggle + persistence using lightTheme.
 */
export function ThemeRegistry({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
