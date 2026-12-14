import { Chip, Stack, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";
import { SectionFrame } from "./SectionFrame";

const labelKeys = ["retrogaming", "fightingGames", "anime"] as const;

export async function PersonalSection() {
  const t = await getTranslations("Personal");

  return (
    <SectionFrame id="personal" title={t("title")}>
      <Typography
        variant="body1"
        color="text.secondary"
        sx={{
          maxWidth: "40em",
          fontSize: { xs: "1.05rem", md: "1.125rem" },
          lineHeight: 1.7,
          mb: 2.5,
        }}
      >
        {t("body")}
      </Typography>
      <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap" }}>
        {labelKeys.map((key) => (
          <Chip
            key={key}
            label={t(`labels.${key}`)}
            size="small"
            variant="outlined"
            sx={{ borderRadius: 1, borderColor: "divider" }}
          />
        ))}
      </Stack>
    </SectionFrame>
  );
}
