"use client";

import { Box, Button, Chip, Stack, Typography } from "@mui/material";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import { motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { cvPathForLocale, type SiteLocale } from "@/app/data/site";
import { fontVars } from "@/theme/fontTokens";

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

export function HeroSection() {
  const t = useTranslations("Hero");
  const locale = useLocale() as SiteLocale;
  const cvHref = cvPathForLocale(locale === "pt" ? "pt" : "en");
  const stackChips = t.raw("stackChips") as string[];

  return (
    <Box
      component="section"
      id="hero"
      sx={(theme) => ({
        position: "relative",
        scrollMarginTop: 16,
        py: { xs: 6, md: 10 },
        px: { xs: 0, sm: 1 },
        overflow: "hidden",
        borderRadius: { sm: 2 },
        background:
          theme.palette.mode === "dark"
            ? `radial-gradient(120% 80% at 10% 0%, ${theme.palette.primary.main}22 0%, transparent 55%),
               linear-gradient(165deg, ${theme.palette.background.paper} 0%, ${theme.palette.background.default} 70%)`
            : `radial-gradient(120% 80% at 10% 0%, ${theme.palette.primary.main}18 0%, transparent 55%),
               linear-gradient(165deg, ${theme.palette.background.paper} 0%, ${theme.palette.background.default} 70%)`,
      })}
    >
      <Stack
        component={motion.div}
        spacing={{ xs: 3, md: 4 }}
        sx={{ maxWidth: 920 }}
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
        }}
      >
        <Box component={motion.div} variants={fadeUp}>
          <Typography
            component="h1"
            sx={{
              fontFamily: `var(${fontVars.sora})`,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              fontSize: { xs: "2.5rem", sm: "3.25rem", md: "4rem" },
              lineHeight: 1.05,
              mb: 1,
            }}
          >
            {t("name")}
          </Typography>
          <Typography
            variant="h5"
            component="p"
            color="primary"
            sx={{ fontWeight: 600, mb: 2 }}
          >
            {t("title")}
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              fontSize: { xs: "1.05rem", md: "1.2rem" },
              lineHeight: 1.65,
              maxWidth: "36em",
            }}
          >
            {t("headline")}
          </Typography>
        </Box>

        <Stack
          component={motion.div}
          variants={fadeUp}
          direction="row"
          useFlexGap
          spacing={1}
          sx={{ flexWrap: "wrap" }}
        >
          {stackChips.map((chip) => (
            <Chip
              key={chip}
              label={chip}
              size="small"
              variant="outlined"
              sx={{ borderRadius: 1 }}
            />
          ))}
        </Stack>

        <Stack
          component={motion.div}
          variants={fadeUp}
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          useFlexGap
          sx={{ alignItems: { xs: "stretch", sm: "center" } }}
        >
          <Button
            href="#projects"
            variant="contained"
            size="large"
            sx={{ minHeight: 44 }}
          >
            {t("cta.viewProjects")}
          </Button>
          <Button
            href={cvHref}
            download
            variant="outlined"
            size="large"
            startIcon={<DownloadOutlinedIcon />}
            sx={{ minHeight: 44 }}
          >
            {t("cta.downloadCv")}
          </Button>
          <Button
            href="#contact"
            variant="text"
            size="large"
            sx={{ minHeight: 44 }}
          >
            {t("cta.contact")}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
