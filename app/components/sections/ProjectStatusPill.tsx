"use client";

import { Box, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import type { ProjectStatus } from "@/app/data/projects";

type Props = {
  status: ProjectStatus;
};

export function ProjectStatusPill({ status }: Props) {
  const t = useTranslations("Projects.status");
  const isOngoing = status === "ongoing";

  return (
    <Box
      component="span"
      sx={(theme) => {
        const accent = isOngoing
          ? theme.palette.status.onGoing
          : theme.palette.status.completed;
        const surface =
          theme.palette.mode === "dark"
            ? isOngoing
              ? "#5C4E1F"
              : "#1B4332"
            : isOngoing
              ? "#F5E6A8"
              : "#C8E6C9";
        const text =
          theme.palette.mode === "dark"
            ? theme.palette.common.white
            : theme.palette.text.primary;

        return {
          display: "inline-flex",
          alignItems: "center",
          gap: 0.75,
          px: 1,
          py: 0.25,
          borderRadius: 1,
          bgcolor: surface,
          color: text,
          verticalAlign: "middle",
        };
      }}
    >
      <Box
        component="span"
        aria-hidden
        sx={(theme) => ({
          width: 8,
          height: 8,
          borderRadius: "50%",
          bgcolor: isOngoing
            ? theme.palette.status.onGoing
            : theme.palette.status.completed,
          flexShrink: 0,
        })}
      />
      <Typography
        component="span"
        variant="caption"
        sx={{ fontWeight: 700, lineHeight: 1.2, letterSpacing: "0.02em" }}
      >
        {t(status)}
      </Typography>
    </Box>
  );
}
