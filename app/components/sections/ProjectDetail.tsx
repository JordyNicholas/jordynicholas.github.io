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
import { IconChip } from "@/app/components/icons/IconChip";
import type { Project } from "@/app/data/projects";
import { ProjectStatusPill } from "./ProjectStatusPill";
import { ProjectVisual } from "./ProjectVisual";
import { fontVars } from "@/theme/fontTokens";

function BulletList({ items }: { items: string[] }) {
  return (
    <List dense disablePadding sx={{ listStyleType: "disc", pl: 2.5 }}>
      {items.map((item) => (
        <ListItem
          key={item.slice(0, 64)}
          disableGutters
          sx={{ display: "list-item", py: 0.4, pl: 0 }}
        >
          <ListItemText
            primary={item}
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
  );
}

function SectionHeading({ children }: { children: string }) {
  return (
    <Typography
      component="h2"
      sx={{
        fontFamily: `var(${fontVars.fraunces})`,
        fontWeight: 600,
        mb: 1.5,
        fontSize: "1.35rem",
      }}
    >
      {children}
    </Typography>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  const t = useTranslations("Projects");
  const itemPath = project.messageKey.replace(/^Projects\./, "");

  const features = (
    t.has(`${itemPath}.features`)
      ? t.raw(`${itemPath}.features`)
      : t.raw(`${itemPath}.bullets`)
  ) as string[];

  const contribution = t.has(`${itemPath}.contribution`)
    ? (t.raw(`${itemPath}.contribution`) as string[])
    : [];

  const statusDetail = t.has(`${itemPath}.statusDetail`)
    ? t(`${itemPath}.statusDetail`)
    : null;

  const roadmap = t.has(`${itemPath}.roadmap`)
    ? (t.raw(`${itemPath}.roadmap`) as string[])
    : [];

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

      {project.owner ? (
        <Typography
          color="text.secondary"
          sx={{ mt: -2, fontSize: { xs: "1rem", md: "1.05rem" } }}
        >
          {t("createdBy")}{" "}
          <MuiLink
            href={project.owner.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            underline="hover"
            sx={{ fontWeight: 700 }}
          >
            {project.owner.name}
          </MuiLink>
        </Typography>
      ) : null}

      <Box>
        <SectionHeading>{t("overviewHeading")}</SectionHeading>
        <Typography
          color="text.secondary"
          sx={{
            fontSize: { xs: "1.05rem", md: "1.15rem" },
            lineHeight: 1.7,
            maxWidth: "42em",
          }}
        >
          {t(`${itemPath}.description`)}
        </Typography>
      </Box>

      <Box>
        <SectionHeading>
          {project.kind === "contribution"
            ? t("whatItDoesHeading")
            : t("featuresHeading")}
        </SectionHeading>
        <BulletList items={features} />
      </Box>

      <Box>
        <SectionHeading>{t("stackHeading")}</SectionHeading>
        <Stack spacing={2.5}>
          {project.stackGroups.map((group) => (
            <Box key={group.scope}>
              <Typography
                variant="overline"
                color="text.secondary"
                sx={{ display: "block", mb: 1.25, letterSpacing: "0.08em" }}
              >
                {t(`stackScopes.${group.scope}`)}
              </Typography>
              <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap" }}>
                {group.items.map((item) => (
                  <IconChip
                    key={`${group.scope}-${item.label}`}
                    label={item.label}
                    iconId={item.iconId}
                  />
                ))}
              </Stack>
            </Box>
          ))}
        </Stack>
      </Box>

      {contribution.length > 0 ? (
        <Box>
          <SectionHeading>{t("contributionHeading")}</SectionHeading>
          <BulletList items={contribution} />
        </Box>
      ) : null}

      {statusDetail ? (
        <Box>
          <SectionHeading>{t("statusHeading")}</SectionHeading>
          <Typography
            color="text.secondary"
            sx={{ lineHeight: 1.7, maxWidth: "42em" }}
          >
            {statusDetail}
          </Typography>
        </Box>
      ) : null}

      {roadmap.length > 0 ? (
        <Box>
          <SectionHeading>{t("roadmapHeading")}</SectionHeading>
          <BulletList items={roadmap} />
        </Box>
      ) : null}

      <Stack direction="row" useFlexGap spacing={2.5} sx={{ flexWrap: "wrap" }}>
        {project.links?.map((link) => (
          <MuiLink
            key={link.href}
            href={link.href}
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
            {t(link.labelKey)}
            <OpenInNewIcon fontSize="inherit" />
          </MuiLink>
        ))}
        {project.github ? (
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
        ) : null}
      </Stack>
    </Stack>
  );
}
