"use client";

import { Box } from "@mui/material";

/**
 * Full-bleed decorative canvas behind page content.
 * Soft blue radials + grain; pointer-events none so it never blocks UI.
 * Light mode is intentionally stronger so the canvas isn’t flat paper.
 */
export function Atmosphere() {
  return (
    <Box
      aria-hidden
      sx={(theme) => ({
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
        bgcolor: "background.default",
        backgroundImage:
          theme.palette.mode === "dark"
            ? `radial-gradient(55% 45% at 12% 8%, ${theme.palette.primary.main}28 0%, transparent 55%),
               radial-gradient(45% 40% at 88% 75%, ${theme.palette.primary.main}14 0%, transparent 50%),
               radial-gradient(35% 30% at 60% 40%, ${theme.palette.primary.main}0a 0%, transparent 45%)`
            : `radial-gradient(60% 50% at 10% 6%, ${theme.palette.primary.main}33 0%, transparent 58%),
               radial-gradient(50% 45% at 92% 78%, ${theme.palette.primary.main}22 0%, transparent 52%),
               radial-gradient(40% 35% at 55% 42%, ${theme.palette.primary.main}14 0%, transparent 48%),
               linear-gradient(180deg, ${theme.palette.primary.main}08 0%, transparent 28%)`,
        "&::after": {
          content: '""',
          position: "absolute",
          inset: 0,
          opacity: theme.palette.mode === "dark" ? 0.28 : 0.22,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
          mixBlendMode: "overlay",
        },
      })}
    />
  );
}
