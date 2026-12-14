import { Stack, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";
import { SectionFrame } from "./SectionFrame";

export async function AboutSection() {
  const t = await getTranslations("About");
  const paragraphs = t.raw("paragraphs") as string[];

  return (
    <SectionFrame id="about" title={t("title")}>
      <Stack spacing={2.5} sx={{ maxWidth: "40em" }}>
        {paragraphs.map((paragraph) => (
          <Typography
            key={paragraph.slice(0, 48)}
            variant="body1"
            color="text.secondary"
            sx={{ fontSize: { xs: "1.05rem", md: "1.125rem" }, lineHeight: 1.7 }}
          >
            {paragraph}
          </Typography>
        ))}
      </Stack>
    </SectionFrame>
  );
}
