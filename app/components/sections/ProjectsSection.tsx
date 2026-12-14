"use client";

import {
  Box,
  Divider,
  Link,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { useTranslations } from "next-intl";
import { projects, type Project } from "@/app/data/projects";
import { ProjectStatusPill } from "./ProjectStatusPill";
import { SectionFrame } from "./SectionFrame";

function ProjectBody({
  project,
  t,
  featured = false,
}: {
  project: Project;
  t: ReturnType<typeof useTranslations<"Projects">>;
  featured?: boolean;
}) {
  const itemPath = project.messageKey.replace(/^Projects\./, "");
  const bullets = t.raw(`${itemPath}.bullets`) as string[];

  return (
    <Stack spacing={featured ? 2.25 : 1.75}>
      <Stack
        direction="row"
        spacing={1.25}
        useFlexGap
        sx={{ alignItems: "center", flexWrap: "wrap" }}
      >
        <Typography
          component="h3"
          sx={{
            fontWeight: 700,
            letterSpacing: "-0.03em",
            fontSize: featured
              ? { xs: "1.75rem", md: "2.25rem" }
              : { xs: "1.25rem", md: "1.4rem" },
            lineHeight: 1.15,
          }}
        >
          {t(`${itemPath}.name`)}
        </Typography>
        <ProjectStatusPill status={project.status} />
      </Stack>

      <Typography
        color="text.secondary"
        sx={{
          lineHeight: 1.7,
          maxWidth: featured ? "40em" : "36em",
          fontSize: featured ? { xs: "1.05rem", md: "1.125rem" } : "0.95rem",
        }}
      >
        {t(`${itemPath}.description`)}
      </Typography>

      <List dense disablePadding sx={{ listStyleType: "disc", pl: 2.5 }}>
        {bullets.map((bullet) => (
          <ListItem
            key={bullet.slice(0, 64)}
            disableGutters
            sx={{ display: "list-item", py: 0.35, pl: 0 }}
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

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ letterSpacing: "0.01em", opacity: 0.9 }}
      >
        {project.stack.join(" · ")}
      </Typography>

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
  );
}

export function ProjectsSection() {
  const t = useTranslations("Projects");
  const standalone = projects.filter((project) => project.family !== "monokit");
  const monokit = projects.filter((project) => project.family === "monokit");
  const [featured, ...rest] = standalone;

  return (
    <SectionFrame id="projects" title={t("title")} intro={t("intro")}>
      <Stack spacing={5}>
        {featured ? (
          <Box
            component="article"
            sx={{
              py: { xs: 1, md: 2 },
              pr: { md: 4 },
            }}
          >
            <ProjectBody project={featured} t={t} featured />
          </Box>
        ) : null}

        {rest.length > 0 ? (
          <>
            <Divider />
            <Box
              sx={{
                display: "grid",
                gap: { xs: 4, md: 5 },
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              }}
            >
              {rest.map((project) => (
                <Box key={project.id} component="article">
                  <ProjectBody project={project} t={t} />
                </Box>
              ))}
            </Box>
          </>
        ) : null}

        <Box>
          <Typography
            component="h3"
            sx={{
              fontWeight: 700,
              letterSpacing: "-0.02em",
              fontSize: "1.35rem",
              mb: 3,
            }}
          >
            {t("monokitFamily")}
          </Typography>
          <Box
            sx={{
              display: "grid",
              gap: { xs: 4, md: 5 },
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            }}
          >
            {monokit.map((project) => (
              <Box key={project.id} component="article">
                <ProjectBody project={project} t={t} />
              </Box>
            ))}
          </Box>
        </Box>
      </Stack>
    </SectionFrame>
  );
}
