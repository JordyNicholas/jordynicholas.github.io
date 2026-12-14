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
      variant="outlined"
      sx={{
        p: { xs: 2.5, md: 3 },
        bgcolor: "background.paper",
        height: "100%",
        transition: "transform 180ms ease, box-shadow 180ms ease",
        "@media (prefers-reduced-motion: reduce)": {
          transition: "none",
        },
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: 3,
          "@media (prefers-reduced-motion: reduce)": {
            transform: "none",
            boxShadow: 1,
          },
        },
      }}
    >
      <Stack spacing={1.5}>
        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{ alignItems: "center", flexWrap: "wrap" }}
        >
          <Typography variant="h6" component="h3" sx={{ fontWeight: 700 }}>
            {t(`${itemPath}.name`)}
          </Typography>
          <ProjectStatusPill status={project.status} />
        </Stack>

        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ lineHeight: 1.65 }}
        >
          {t(`${itemPath}.description`)}
        </Typography>

        <List dense disablePadding sx={{ listStyleType: "disc", pl: 2.5 }}>
          {bullets.map((bullet) => (
            <ListItem
              key={bullet.slice(0, 64)}
              disableGutters
              sx={{ display: "list-item", py: 0.5, pl: 0 }}
            >
              <ListItemText
                primary={bullet}
                slotProps={{
                  primary: {
                    variant: "body2",
                    color: "text.secondary",
                    sx: { lineHeight: 1.6 },
                  },
                }}
              />
            </ListItem>
          ))}
        </List>

        <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap" }}>
          {project.stack.map((tech) => (
            <Chip
              key={tech}
              label={tech}
              size="small"
              variant="outlined"
              sx={{ borderRadius: 1 }}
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
            fontWeight: 600,
            width: "fit-content",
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
    <Box
      component="section"
      id="projects"
      sx={{
        scrollMarginTop: 16,
        py: { xs: 5, md: 8 },
      }}
    >
      <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 3 }}>
        {t("title")}
      </Typography>

      <Stack spacing={3}>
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
            sx={{ fontWeight: 700, mb: 2 }}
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
    </Box>
  );
}
