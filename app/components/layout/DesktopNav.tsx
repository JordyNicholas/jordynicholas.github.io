"use client";

import { Button, Stack } from "@mui/material";
import { useTranslations } from "next-intl";
import { navItems } from "@/app/data/nav";

export function DesktopNav() {
  const t = useTranslations("Nav");

  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{ display: { xs: "none", md: "flex" } }}
      component="nav"
      aria-label="Primary"
    >
      {navItems.map((item) => (
        <Button
          key={item.id}
          href={item.href}
          color="inherit"
          size="small"
        >
          {t(item.id)}
        </Button>
      ))}
    </Stack>
  );
}
