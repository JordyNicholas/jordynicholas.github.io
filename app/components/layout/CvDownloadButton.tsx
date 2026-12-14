"use client";

import { Link } from "@mui/material";
import { useLocale, useTranslations } from "next-intl";
import { cvPathForLocale, type SiteLocale } from "@/app/data/site";

export function CvDownloadButton() {
  const t = useTranslations("Nav");
  const locale = useLocale() as SiteLocale;
  const href = cvPathForLocale(locale === "pt" ? "pt" : "en");

  return (
    <Link
      href={href}
      download
      underline="hover"
      aria-label={t("cv")}
      sx={{
        display: { xs: "none", sm: "inline-flex" },
        alignItems: "center",
        minHeight: 40,
        px: 0.5,
        fontWeight: 600,
        fontSize: "0.875rem",
        color: "text.secondary",
        textDecoration: "none",
        "&:hover": { color: "primary.main" },
      }}
    >
      {t("cv")}
    </Link>
  );
}
