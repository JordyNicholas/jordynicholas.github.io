"use client";

import { Box, Chip, Stack, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import {
  skillGroups,
  type SkillChip,
} from "@/app/data/skills";
import { SectionFrame } from "./SectionFrame";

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
    <SectionFrame id="skills" title={t("title")} intro={t("intro")}>
      <Stack spacing={5}>
        {skillGroups.map((group) => (
          <Box key={group.id} component="section" aria-labelledby={`skills-${group.id}`}>
            <Typography
              id={`skills-${group.id}`}
              variant="h6"
              component="h3"
              sx={{ fontWeight: 700, mb: 2.5, letterSpacing: "-0.01em" }}
            >
              {t(group.titleKey.replace(/^Skills\./, "") as never)}
            </Typography>
            <Stack spacing={3}>
              {group.subgroups.map((subgroup) => (
                <Box key={subgroup.id}>
                  <Typography
                    variant="overline"
                    color="text.secondary"
                    sx={{ display: "block", mb: 1.25, letterSpacing: "0.08em" }}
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
                        sx={{
                          borderRadius: 1,
                          border: "none",
                          bgcolor: (theme) =>
                            theme.palette.mode === "dark"
                              ? "rgba(255,255,255,0.04)"
                              : "rgba(26,34,44,0.04)",
                          color: "text.secondary",
                        }}
                      />
                    ))}
                  </Stack>
                </Box>
              ))}
            </Stack>
          </Box>
        ))}
      </Stack>
    </SectionFrame>
  );
}
