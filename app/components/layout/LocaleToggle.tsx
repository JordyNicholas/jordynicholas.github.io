"use client";

import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";

export function LocaleToggle() {
  const t = useTranslations("Nav");
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();

  const handleChange = (
    _event: React.MouseEvent<HTMLElement>,
    next: AppLocale | null,
  ) => {
    if (!next || next === locale) return;
    router.replace(pathname, { locale: next });
  };

  return (
    <ToggleButtonGroup
      exclusive
      size="small"
      value={locale}
      onChange={handleChange}
      aria-label={t("language")}
      sx={{ height: 44 }}
    >
      {routing.locales.map((code) => (
        <ToggleButton key={code} value={code} aria-label={code.toUpperCase()}>
          {code.toUpperCase()}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
