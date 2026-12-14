import { Box, Stack, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";

export async function AboutSection() {
  const t = await getTranslations("About");
  const paragraphs = t.raw("paragraphs") as string[];

  return (
    <Box
      component="section"
      id="about"
      sx={{
        scrollMarginTop: 16,
        py: { xs: 5, md: 8 },
      }}
    >
      <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 3 }}>
        {t("title")}
      </Typography>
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
    </Box>
  );
}
