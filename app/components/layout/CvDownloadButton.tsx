"use client";

import { useEffect, useState } from "react";
import { Button } from "@mui/material";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import {
  cvPathForLocale,
  LOCALE_STORAGE_KEY,
  type SiteLocale,
} from "@/app/data/site";

function readStoredLocale(): SiteLocale {
  try {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored === "en" || stored === "pt") return stored;
  } catch {
    // ignore
  }
  return "en";
}

/**
 * Downloads the AmplifyIT CV for the active locale preference
 * (`portfolio-locale` until next-intl owns locale in C2.1).
 */
export function CvDownloadButton() {
  const [locale, setLocale] = useState<SiteLocale>("en");

  useEffect(() => {
    setLocale(readStoredLocale());

    const onStorage = (event: StorageEvent) => {
      if (event.key === LOCALE_STORAGE_KEY) {
        setLocale(readStoredLocale());
      }
    };
    window.addEventListener("storage", onStorage);
    // Same-tab locale toggles: listen to a custom event from LocaleToggle.
    const onLocale = () => setLocale(readStoredLocale());
    window.addEventListener("portfolio-locale-change", onLocale);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("portfolio-locale-change", onLocale);
    };
  }, []);

  const href = cvPathForLocale(locale);

  return (
    <Button
      href={href}
      download
      color="inherit"
      size="small"
      startIcon={<DownloadOutlinedIcon />}
      aria-label={`Download CV (${locale.toUpperCase()})`}
      sx={{ minHeight: 44, textTransform: "none" }}
    >
      CV
    </Button>
  );
}
