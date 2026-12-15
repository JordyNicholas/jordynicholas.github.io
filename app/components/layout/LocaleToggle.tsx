"use client";

import { Box, ButtonBase, Typography } from "@mui/material";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";

function switchLocale(
  navigate: () => void,
): void {
  if (
    typeof document !== "undefined" &&
    "startViewTransition" in document &&
    typeof document.startViewTransition === "function"
  ) {
    document.startViewTransition(() => {
      navigate();
    });
    return;
  }
  navigate();
}

export function LocaleToggle() {
  const t = useTranslations("Nav");
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();

  return (
    <Box
      component="div"
      role="group"
      aria-label={t("language")}
      sx={{ display: "inline-flex", alignItems: "center", gap: 0.75 }}
    >
      {routing.locales.map((code, index) => (
        <Box key={code} sx={{ display: "inline-flex", alignItems: "center", gap: 0.75 }}>
          {index > 0 ? (
            <Typography component="span" variant="caption" color="text.secondary" aria-hidden>
              |
            </Typography>
          ) : null}
          <ButtonBase
            onClick={() => {
              if (code === locale) return;
              switchLocale(() => {
                router.replace(pathname, { locale: code });
              });
            }}
            aria-current={code === locale ? "true" : undefined}
            aria-label={code.toUpperCase()}
            sx={{
              minHeight: 40,
              px: 0.5,
              borderRadius: 0.5,
              color: code === locale ? "text.primary" : "text.secondary",
              fontWeight: code === locale ? 700 : 500,
              fontSize: "0.8rem",
              letterSpacing: "0.04em",
              "&:hover": { color: "primary.main" },
            }}
          >
            {code.toUpperCase()}
          </ButtonBase>
        </Box>
      ))}
    </Box>
  );
}
