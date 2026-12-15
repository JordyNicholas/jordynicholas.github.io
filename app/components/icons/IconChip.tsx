"use client";

import { Chip } from "@mui/material";
import { resolveIcon } from "./techIconMap";

type Props = {
  label: string;
  iconId?: string;
};

/**
 * Label chip with optional tech/practice icon (decorative).
 */
export function IconChip({ label, iconId }: Props) {
  const source = iconId ? resolveIcon(iconId) : undefined;

  const icon = source ? (
    source.kind === "simple" ? (
      <source.Icon
        aria-hidden
        size={14}
        color="currentColor"
        style={{ display: "block" }}
      />
    ) : (
      <source.Icon aria-hidden sx={{ fontSize: 16 }} />
    )
  ) : undefined;

  return (
    <Chip
      label={label}
      size="small"
      variant="outlined"
      icon={icon}
      sx={{
        borderColor: "divider",
        "& .MuiChip-icon": {
          color: "text.secondary",
          ml: 0.75,
        },
      }}
    />
  );
}
