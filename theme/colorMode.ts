export const COLOR_MODE_STORAGE_KEY = "portfolio-color-mode";

export type ColorMode = "light" | "dark";

export function isColorMode(value: string | null): value is ColorMode {
  return value === "light" || value === "dark";
}
