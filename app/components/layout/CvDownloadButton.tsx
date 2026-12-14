"use client";

import { Button } from "@mui/material";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import { cvPathForLocale, type SiteLocale } from "@/app/data/site";

type CvDownloadButtonProps = {
  /** Defaults to `en` until locale routing lands (C2.1). */
  locale?: SiteLocale;
};

export function CvDownloadButton({ locale = "en" }: CvDownloadButtonProps) {
  const href = cvPathForLocale(locale);

  return (
    <Button
      href={href}
      download
      color="inherit"
      size="small"
      startIcon={<DownloadOutlinedIcon />}
      aria-label="Download CV"
      sx={{ minHeight: 44, displayTransform: "none" }}
    >
      CV
    </Button>
  );
}
