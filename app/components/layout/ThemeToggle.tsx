"use client";

import { IconButton, Tooltip } from "@mui/material";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import { useTranslations } from "next-intl";
import { useColorMode } from "@/theme/ColorModeContext";

export function ThemeToggle() {
  const { mode, toggleColorMode } = useColorMode();
  const t = useTranslations("Nav");
  const label =
    mode === "dark" ? t("themeToLight") : t("themeToDark");

  return (
    <Tooltip title={label}>
      <IconButton
        onClick={toggleColorMode}
        color="inherit"
        aria-label={label}
        sx={{ width: 44, height: 44 }}
      >
        {mode === "dark" ? (
          <LightModeOutlinedIcon />
        ) : (
          <DarkModeOutlinedIcon />
        )}
      </IconButton>
    </Tooltip>
  );
}
