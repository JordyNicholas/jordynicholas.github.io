"use client";

import { Box, Stack, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import { IconChip } from "@/app/components/icons/IconChip";
import { iconIdForSkillChip } from "@/app/components/icons/skillIconIds";
import { skillGroups, type SkillChip } from "@/app/data/skills";
import { SectionFrame } from "./SectionFrame";
import { fontVars } from "@/theme/fontTokens";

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
              component="h3"
              sx={{
                fontFamily: `var(${fontVars.fraunces})`,
                fontWeight: 600,
                fontSize: "1.25rem",
                mb: 2.5,
                letterSpacing: "-0.02em",
              }}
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
                      <IconChip
                        key={chip.id}
                        label={chipLabel(chip, t)}
                        iconId={iconIdForSkillChip(chip)}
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
