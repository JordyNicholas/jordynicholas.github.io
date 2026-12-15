"use client";

import { Box, Typography } from "@mui/material";
import Image from "next/image";
import type { Project, ProjectVisualKind } from "@/app/data/projects";
import { fontVars } from "@/theme/fontTokens";

const motif: Record<
  Exclude<ProjectVisualKind, "screenshot">,
  { label: string; lines: string[] }
> = {
  "abstract-api": {
    label: "API",
    lines: ["GET /health", "modules[]", "OpenAPI", "tenant → auth"],
  },
  "abstract-cli": {
    label: "CLI",
    lines: ["$ scan", "risk → pack", "prove $", "HITL / eval"],
  },
  "abstract-vault": {
    label: "VAULT",
    lines: ["seal()", "Argon2id", "AES-GCM", "policy ✓"],
  },
  "abstract-web": {
    label: "WEB",
    lines: ["console", "typed client", "BFF?", "tenant ⇄"],
  },
};

type Props = {
  project: Project;
  /** Larger face for detail hero. */
  featured?: boolean;
};

/**
 * Honest project card face: real screenshot when provided, else abstract identity art.
 */
export function ProjectVisual({ project, featured = false }: Props) {
  const height = featured ? { xs: 220, md: 320 } : { xs: 180, md: 200 };

  if (project.visualKind === "screenshot" && project.imageSrc) {
    return (
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height,
          borderRadius: 2,
          overflow: "hidden",
          bgcolor: "background.paper",
        }}
      >
        <Image
          src={project.imageSrc}
          alt=""
          fill
          sizes="(max-width: 900px) 100vw, 50vw"
          style={{ objectFit: "cover" }}
        />
      </Box>
    );
  }

  const kind =
    project.visualKind === "screenshot" ? "abstract-web" : project.visualKind;
  const art = motif[kind];

  return (
    <Box
      sx={(theme) => ({
        position: "relative",
        width: "100%",
        height,
        borderRadius: 2,
        overflow: "hidden",
        border: "1px solid",
        borderColor: "divider",
        background:
          theme.palette.mode === "dark"
            ? `linear-gradient(145deg, ${theme.palette.background.paper} 0%, ${theme.palette.primary.main}22 55%, ${theme.palette.background.default} 100%)`
            : `linear-gradient(145deg, ${theme.palette.background.paper} 0%, ${theme.palette.primary.main}18 55%, ${theme.palette.background.default} 100%)`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        p: { xs: 2, md: 2.5 },
      })}
    >
      <Typography
        sx={{
          fontFamily: `var(${fontVars.plexMono})`,
          fontSize: "0.7rem",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "primary.main",
          fontWeight: 500,
        }}
      >
        {art.label}
      </Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 1,
          alignContent: "end",
        }}
      >
        {art.lines.map((line) => (
          <Typography
            key={line}
            sx={{
              fontFamily: `var(${fontVars.plexMono})`,
              fontSize: { xs: "0.72rem", md: "0.8rem" },
              color: "text.secondary",
              opacity: 0.9,
            }}
          >
            {line}
          </Typography>
        ))}
      </Box>
      <Box
        aria-hidden
        sx={(theme) => ({
          position: "absolute",
          right: -24,
          bottom: -24,
          width: 120,
          height: 120,
          borderRadius: "50%",
          border: `1px solid ${theme.palette.primary.main}44`,
          opacity: 0.7,
        })}
      />
    </Box>
  );
}
