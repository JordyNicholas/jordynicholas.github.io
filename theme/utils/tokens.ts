export const brand = {
  primaryDark: "#1E90FF",
  primaryLight: "#3D8FD9",
  status: {
    onGoing: "#F9A825",
    completed: "#2E7D32",
  },
  surfaces: {
    dark: {
      background: "#0F1419",
      paper: "#1A222C",
      paperElevated: "#243040",
      outline: "#3A4654",
      onSurface: "#E8EEF4",
    },
    light: {
      background: "#F7F9FC",
      paper: "#FFFFFF",
      paperElevated: "#EEF2F7",
      outline: "#C5CED8",
      onSurface: "#1A222C",
    },
  },
} as const;

export type BrandColors = typeof brand;
