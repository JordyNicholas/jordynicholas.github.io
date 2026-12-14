"use client";

import {
  Box,
  Chip,
  Link,
  List,
  ListItem,
  ListItemText,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { useTranslations } from "next-intl";
import { projects, type Project } from "@/app/data/projects";
import { ProjectStatusPill } from "./ProjectStatusPill";
import { SectionFrame } from "./SectionFrame";
import { sectionCardSx } from "./sectionCardSx";

function ProjectCard({
  project,
  t,
}: {
  project: Project;
  t: ReturnType<typeof useTranslations<"Projects">>;
}) {
  const itemPath = project.messageKey.replace(/^Projects\./, "");
  const bullets = t.raw(`${itemPath}.bullets`) as string[];

  return (
    <Paper
      component="article"
      elevation={0}
      sx={{ ...(sectionCardSx as object), height: "100%" }}
    >
      <Stack spacing={2}>
        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{ alignItems: "center", flexWrap: "wrap" }}
        >
          <Typography
            variant="h5"
            component="h3"
            sx={{ fontWeight: 700, letterSpacing: "-0.02em", fontSize: "1.35rem" }}
          >
            {t(`${itemPath}.name`)}
          </Typography>
          <ProjectStatusPill status={project.status} />
        </Stack>

        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ lineHeight: 1.7, maxWidth: "40em" }}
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

        <Stack direction="row" useFlexGap spacing={0.75} sx={{ flexWrap: "wrap" }}>
          {project.stack.map((tech) => (
            <Chip
              key={tech}
              label={tech}
              size="small"
              variant="outlined"
              sx={{
                borderRadius: 1,
                borderColor: "divider",
                color: "text.secondary",
                height: 26,
                "& .MuiChip-label": { px: 0.9, fontSize: "0.75rem" },
              }}
            />
          ))}
        </Stack>

        <Link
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
            pt: 0.5,
          }}
        >
          {t("github")}
          <OpenInNewIcon fontSize="inherit" />
        </Link>
      </Stack>
    </Paper>
  );
}

export function ProjectsSection() {
  const t = useTranslations("Projects");
  const standalone = projects.filter((project) => project.family !== "monokit");
  const monokit = projects.filter((project) => project.family === "monokit");

  return (
    <SectionFrame id="projects" title={t("title")} intro={t("intro")}>
      <Stack spacing={4}>
        <Box
          sx={{
            display: "grid",
            gap: 2.5,
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          }}
        >
          {standalone.map((project) => (
            <ProjectCard key={project.id} project={project} t={t} />
          ))}
        </Box>

        <Box>
          <Typography
            variant="h5"
            component="h3"
            sx={{ fontWeight: 700, letterSpacing: "-0.02em", mb: 2.5 }}
          >
            {t("monokitFamily")}
          </Typography>
          <Box
            sx={{
              display: "grid",
              gap: 2.5,
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            }}
          >
            {monokit.map((project) => (
              <ProjectCard key={project.id} project={project} t={t} />
            ))}
          </Box>
        </Box>
      </Stack>
    </SectionFrame>
  );
}
