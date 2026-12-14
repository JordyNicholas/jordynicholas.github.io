"use client";

import { Box, Chip, Stack, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import {
  skillGroups,
  type SkillChip,
} from "@/app/data/skills";

function chipLabel(
  chip: SkillChip,
  t: ReturnType<typeof useTranslations<"Skills">>,
): string {
  if (chip.kind === "label") {
    return chip.label;
  }
  return t(chip.messageKey.replace(/^Skills\./, "") as never);
}

export function SkillsSection() {
  const t = useTranslations("Skills");

  return (
    <Box
      component="section"
      id="skills"
      sx={{
        scrollMarginTop: 16,
        py: { xs: 5, md: 8 },
      }}
    >
      <Typography variant="h4" component="h2" gutterBottom>
        {t("title")}
      </Typography>
      <Typography
        variant="body1"
        color="text.secondary"
        sx={{ mb: 4, maxWidth: "40em", lineHeight: 1.65 }}
      >
        {t("intro")}
      </Typography>

      <Stack spacing={4}>
        {skillGroups.map((group) => (
          <Box key={group.id} component="section" aria-labelledby={`skills-${group.id}`}>
            <Typography
              id={`skills-${group.id}`}
              variant="h6"
              component="h3"
              sx={{ fontWeight: 700, mb: 2 }}
            >
              {t(group.titleKey.replace(/^Skills\./, "") as never)}
            </Typography>
            <Stack spacing={2.5}>
              {group.subgroups.map((subgroup) => (
                <Box key={subgroup.id}>
                  <Typography
                    variant="overline"
                    color="text.secondary"
                    sx={{ display: "block", mb: 1, letterSpacing: "0.06em" }}
                  >
                    {t(subgroup.labelKey.replace(/^Skills\./, "") as never)}
                  </Typography>
                  <Stack
                    direction="row"
                    useFlexGap
                    spacing={1}
                    sx={{ flexWrap: "wrap" }}
                  >
                    {subgroup.chips.map((chip) => (
                      <Chip
                        key={chip.id}
                        label={chipLabel(chip, t)}
                        size="small"
                        variant="outlined"
                        sx={{ borderRadius: 1 }}
                      />
                    ))}
                  </Stack>
                </Box>
              ))}
            </Stack>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
