"use client";

import {
  Box,
  Link as MuiLink,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/app/data/projects";
import { ProjectStatusPill } from "./ProjectStatusPill";
import { ProjectVisual } from "./ProjectVisual";
import { fontVars } from "@/theme/fontTokens";

export function ProjectDetail({ project }: { project: Project }) {
  const t = useTranslations("Projects");
  const itemPath = project.messageKey.replace(/^Projects\./, "");
  const bullets = t.raw(`${itemPath}.bullets`) as string[];

  return (
    <Stack spacing={4} sx={{ py: { xs: 4, md: 6 } }}>
      <MuiLink
        component={Link}
        href="/#projects"
        underline="hover"
        sx={{
          display: "inline-flex",
          alignItems: "center",
          gap: 0.75,
          width: "fit-content",
          fontWeight: 600,
          color: "text.secondary",
        }}
      >
        <ArrowBackIcon fontSize="small" />
        {t("backToProjects")}
      </MuiLink>

      <ProjectVisual project={project} featured />

      <Stack
        direction="row"
        spacing={1.5}
        useFlexGap
        sx={{ alignItems: "center", flexWrap: "wrap" }}
      >
        <Typography
          component="h1"
          sx={{
            fontFamily: `var(${fontVars.fraunces})`,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            fontSize: { xs: "2.25rem", md: "3rem" },
            lineHeight: 1.05,
          }}
        >
          {t(`${itemPath}.name`)}
        </Typography>
        <ProjectStatusPill status={project.status} />
      </Stack>

      <Typography
        color="text.secondary"
        sx={{
          fontSize: { xs: "1.05rem", md: "1.15rem" },
          lineHeight: 1.7,
          maxWidth: "40em",
        }}
      >
        {t(`${itemPath}.description`)}
      </Typography>

      <List dense disablePadding sx={{ listStyleType: "disc", pl: 2.5 }}>
        {bullets.map((bullet) => (
          <ListItem
            key={bullet.slice(0, 64)}
            disableGutters
            sx={{ display: "list-item", py: 0.4, pl: 0 }}
          >
            <ListItemText
              primary={bullet}
              slotProps={{
                primary: {
                  variant: "body2",
                  color: "text.secondary",
                  sx: { lineHeight: 1.55 },
                },
              }}
            />
          </ListItem>
        ))}
      </List>

      <Box>
        <Typography
          component="h2"
          sx={{
            fontFamily: `var(${fontVars.fraunces})`,
            fontWeight: 600,
            mb: 1.5,
            fontSize: "1.25rem",
          }}
        >
          {t("stackHeading")}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ letterSpacing: "0.01em", lineHeight: 1.7 }}
        >
          {project.stack.join(" · ")}
        </Typography>
      </Box>

      <MuiLink
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        underline="hover"
        sx={{
          display: "inline-flex",
          alignItems: "center",
          gap: 0.5,
          fontWeight: 700,
          width: "fit-content",
        }}
      >
        {t("github")}
        <OpenInNewIcon fontSize="inherit" />
      </MuiLink>
    </Stack>
  );
}
