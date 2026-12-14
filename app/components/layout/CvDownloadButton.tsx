"use client";

import { Button } from "@mui/material";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import { useLocale, useTranslations } from "next-intl";
import { cvPathForLocale, type SiteLocale } from "@/app/data/site";

export function CvDownloadButton() {
  const t = useTranslations("Nav");
  const locale = useLocale() as SiteLocale;
  const href = cvPathForLocale(locale === "pt" ? "pt" : "en");

  return (
    <Button
      href={href}
      download
      variant="contained"
      size="small"
      startIcon={<DownloadOutlinedIcon />}
      aria-label={t("cv")}
      sx={{
        minHeight: 40,
        textTransform: "none",
        fontWeight: 700,
        display: { xs: "none", sm: "inline-flex" },
      }}
    >
      {t("cv")}
    </Button>
  );
}
