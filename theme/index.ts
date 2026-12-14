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
  } as const;
}

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: brand.primaryDark },
    background: { default: "#121212", paper: "#1E1E1E" },
    status: brand.status,
  },
  typography,
  components: focusComponents(brand.primaryDark),
});

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: brand.primaryLight },
    background: { default: "#F5F5F5", paper: "#FFFFFF" },
    status: brand.status,
  },
  typography,
  components: focusComponents(brand.primaryLight),
});
