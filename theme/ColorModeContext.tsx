"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  COLOR_MODE_STORAGE_KEY,
  isColorMode,
  type ColorMode,
} from "./colorMode";
import { brand } from "./utils/tokens";

function applyColorModeToDocument(mode: ColorMode) {
  const surfaces = mode === "light" ? brand.surfaces.light : brand.surfaces.dark;
  const root = document.documentElement;
  root.style.colorScheme = mode;
  root.style.backgroundColor = surfaces.background;
  document.body.style.backgroundColor = surfaces.background;
  document.body.style.color = surfaces.onSurface;
}

type ColorModeContextValue = {
  mode: ColorMode;
  toggleColorMode: () => void;
  setColorMode: (mode: ColorMode) => void;
};

const ColorModeContext = createContext<ColorModeContextValue | null>(null);

export function ColorModeProvider({ children }: { children: React.ReactNode }) {
  // Dark until localStorage is read (C1.1 / C1.2 default).
  const [mode, setModeState] = useState<ColorMode>("dark");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(COLOR_MODE_STORAGE_KEY);
      if (isColorMode(stored)) {
        // Hydrate persisted mode after first paint; default remains dark for SSR.
        // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is unavailable during SSR
        setModeState(stored);
      }
    } catch {
      // private mode / blocked storage — stay on dark
    }
  }, []);

  useEffect(() => {
    applyColorModeToDocument(mode);
  }, [mode]);

  const setColorMode = useCallback((next: ColorMode) => {
    setModeState(next);
    applyColorModeToDocument(next);
    try {
      localStorage.setItem(COLOR_MODE_STORAGE_KEY, next);
    } catch {
      // ignore persistence failures
    }
  }, []);

  const toggleColorMode = useCallback(() => {
    setColorMode(mode === "dark" ? "light" : "dark");
  }, [mode, setColorMode]);

  const value = useMemo(
    () => ({ mode, toggleColorMode, setColorMode }),
    [mode, toggleColorMode, setColorMode],
  );

  return (
    <ColorModeContext.Provider value={value}>
      {children}
    </ColorModeContext.Provider>
  );
}

export function useColorMode(): ColorModeContextValue {
  const ctx = useContext(ColorModeContext);
  if (!ctx) {
    throw new Error("useColorMode must be used within ColorModeProvider");
  }
  return ctx;
}
