import type { SxProps, Theme } from "@mui/material/styles";

/** Shared surface language for Experience / Education / Projects cards. */
export const sectionCardSx: SxProps<Theme> = {
  p: { xs: 2.5, md: 3 },
  bgcolor: "background.paper",
  border: "1px solid",
  borderColor: "divider",
  borderRadius: 2,
  boxShadow: "none",
  transition: "transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease",
  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
  },
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: (theme) =>
      theme.palette.mode === "dark"
        ? "0 12px 32px rgba(0,0,0,0.35)"
        : "0 12px 28px rgba(26,34,44,0.08)",
    borderColor: "primary.main",
    "@media (prefers-reduced-motion: reduce)": {
      transform: "none",
    },
  },
};
