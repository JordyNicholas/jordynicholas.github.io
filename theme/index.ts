import { createTheme } from "@mui/material/styles";
import { brand } from "./utils/tokens";
import { typography } from "./utils/typography";

function focusComponents(primary: string) {
  return {
    MuiButtonBase: {
      styleOverrides: {
        root: {
          "&.Mui-focusVisible": {
            outline: `2px solid ${primary}`,
            outlineOffset: 2,
          },
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          "&:focus-visible": {
            outline: `2px solid ${primary}`,
            outlineOffset: 2,
            borderRadius: 2,
          },
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          scrollBehavior: "smooth",
        },
      },
    },
  } as const;
}

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: brand.primaryDark },
    background: {
      default: brand.surfaces.dark.background,
      paper: brand.surfaces.dark.paper,
    },
    text: {
      primary: brand.surfaces.dark.onSurface,
      secondary: "rgba(232, 238, 244, 0.72)",
    },
    divider: brand.surfaces.dark.outline,
    status: brand.status,
  },
  typography,
  shape: { borderRadius: 12 },
  components: focusComponents(brand.primaryDark),
});

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: brand.primaryLight },
    background: {
      default: brand.surfaces.light.background,
      paper: brand.surfaces.light.paper,
    },
    text: {
      primary: brand.surfaces.light.onSurface,
      secondary: "rgba(26, 34, 44, 0.68)",
    },
    divider: brand.surfaces.light.outline,
    status: brand.status,
  },
  typography,
  shape: { borderRadius: 12 },
  components: focusComponents(brand.primaryLight),
});
