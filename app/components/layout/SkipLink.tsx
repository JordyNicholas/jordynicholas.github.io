"use client";

import { Link } from "@mui/material";
import { useTranslations } from "next-intl";

export function SkipLink() {
  const t = useTranslations("Nav");

  return (
    <Link
      href="#main-content"
      underline="none"
      sx={{
        position: "absolute",
        left: 16,
        top: 16,
        zIndex: (theme) => theme.zIndex.tooltip + 1,
        px: 2,
        py: 1,
        borderRadius: 1,
        bgcolor: "background.paper",
        color: "text.primary",
        fontWeight: 700,
        boxShadow: 3,
        transform: "translateY(-200%)",
        transition: "transform 120ms ease",
        "&:focus": {
          transform: "translateY(0)",
          outline: "2px solid",
          outlineColor: "primary.main",
          outlineOffset: 2,
        },
      }}
    >
      {t("skipToContent")}
    </Link>
  );
}
