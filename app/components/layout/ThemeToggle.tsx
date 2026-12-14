"use client";

import { IconButton, Tooltip } from "@mui/material";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import { useColorMode } from "@/theme/ColorModeContext";

export function ThemeToggle() {
  const { mode, toggleColorMode } = useColorMode();
  const next = mode === "dark" ? "light" : "dark";

  return (
    <Tooltip title={`Switch to ${next} mode`}>
      <IconButton
        onClick={toggleColorMode}
        color="inherit"
        aria-label={`Switch to ${next} mode`}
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
