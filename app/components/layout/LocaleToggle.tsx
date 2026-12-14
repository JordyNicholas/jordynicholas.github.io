"use client";

import { useEffect, useState } from "react";
import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import {
  LOCALE_STORAGE_KEY,
  type SiteLocale,
} from "@/app/data/site";

/**
 * Stub locale control for C1.3. Persists preference; C2.1 will drive App Router
 * `[locale]` from this (or replace with next-intl navigation).
 */
export function LocaleToggle() {
  const [locale, setLocale] = useState<SiteLocale>("en");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
      if (stored === "en" || stored === "pt") {
        setLocale(stored);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleChange = (
    _event: React.MouseEvent<HTMLElement>,
    next: SiteLocale | null,
  ) => {
    if (!next) return;
    setLocale(next);
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // ignore
    }
    window.dispatchEvent(new Event("portfolio-locale-change"));
    // C2.1: navigate to `/${next}` instead of storage-only.
  };

  return (
    <ToggleButtonGroup
      exclusive
      size="small"
      value={locale}
      onChange={handleChange}
      aria-label="Language"
      sx={{ height: 44 }}
    >
      <ToggleButton value="en" aria-label="English">
        EN
      </ToggleButton>
      <ToggleButton value="pt" aria-label="Português">
        PT
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
