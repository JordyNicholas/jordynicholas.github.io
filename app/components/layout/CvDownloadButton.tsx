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
      color="inherit"
      size="small"
      startIcon={<DownloadOutlinedIcon />}
      aria-label={t("cv")}
      sx={{ minHeight: 44, textTransform: "none" }}
    >
      {t("cv")}
    </Button>
  );
}
