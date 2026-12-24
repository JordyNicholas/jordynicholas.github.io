"use client";

import { Box, Stack, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  contributionProjects,
  ownedProjects,
  type Project,
} from "@/app/data/projects";
import { ProjectStatusPill } from "./ProjectStatusPill";
import { ProjectVisual } from "./ProjectVisual";
import { SectionFrame } from "./SectionFrame";
import { fontVars } from "@/theme/fontTokens";

function ProjectCard({ project }: { project: Project }) {
  const t = useTranslations("Projects");
  const itemPath = project.messageKey.replace(/^Projects\./, "");

  return (
    <Link
      href={`/projects/${project.slug}`}
      style={{ textDecoration: "none", color: "inherit", display: "block" }}
    >
      <Box
        sx={{
          borderRadius: 2,
          transition: "transform 180ms ease",
          "&:hover": {
            transform: "translateY(-3px)",
          },
          "a:focus-visible &": {
            outline: "2px solid",
            outlineColor: "primary.main",
            outlineOffset: 3,
          },
        }}
      >
        <ProjectVisual project={project} />
        <Stack
          direction="row"
          spacing={1.25}
          useFlexGap
          sx={{ alignItems: "center", flexWrap: "wrap", mt: 1.75 }}
        >
          <Typography
            component="h3"
            sx={{
              fontFamily: `var(${fontVars.fraunces})`,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              fontSize: { xs: "1.2rem", md: "1.35rem" },
              lineHeight: 1.2,
            }}
          >
            {t(`${itemPath}.name`)}
          </Typography>
          <ProjectStatusPill status={project.status} />
        </Stack>
      </Box>
    </Link>
  );
}

function ProjectGrid({ projects }: { projects: readonly Project[] }) {
  return (
    <Box
      sx={{
        display: "grid",
        gap: { xs: 3.5, md: 4 },
        gridTemplateColumns: {
          xs: "1fr",
          sm: "1fr 1fr",
          md: "1fr 1fr 1fr",
        },
      }}
    >
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </Box>
  );
}

function GroupHeading({ children }: { children: string }) {
  return (
    <Typography
      component="h3"
      sx={{
        fontFamily: `var(${fontVars.fraunces})`,
        fontWeight: 600,
        letterSpacing: "-0.02em",
        fontSize: { xs: "1.35rem", md: "1.5rem" },
        mb: 2.5,
      }}
    >
      {children}
    </Typography>
  );
}

export function ProjectsSection() {
  const t = useTranslations("Projects");
  const owned = ownedProjects();
  const contributions = contributionProjects();

  return (
    <SectionFrame id="projects" title={t("title")} intro={t("intro")}>
      <Stack spacing={{ xs: 5, md: 6 }}>
        <Box>
          <GroupHeading>{t("ownedHeading")}</GroupHeading>
          <ProjectGrid projects={owned} />
        </Box>
        {contributions.length > 0 ? (
          <Box>
            <GroupHeading>{t("contributionsHeading")}</GroupHeading>
            <ProjectGrid projects={contributions} />
          </Box>
        ) : null}
      </Stack>
    </SectionFrame>
  );
}
