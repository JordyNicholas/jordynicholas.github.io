"use client";

import { Box, Button, Chip, Stack, Typography } from "@mui/material";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import { motion, useReducedMotion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { cvPathForLocale, type SiteLocale } from "@/app/data/site";
import { fontVars } from "@/theme/fontTokens";

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0 },
};

export function HeroSection() {
  const t = useTranslations("Hero");
  const locale = useLocale() as SiteLocale;
  const cvHref = cvPathForLocale(locale === "pt" ? "pt" : "en");
  const stackChips = t.raw("stackChips") as string[];
  const reduceMotion = useReducedMotion();

  return (
    <Box
      component="section"
      id="hero"
      sx={(theme) => ({
        position: "relative",
        scrollMarginTop: 88,
        minHeight: { xs: "calc(100svh - 64px)", md: "calc(100svh - 72px)" },
        display: "flex",
        alignItems: "center",
        py: { xs: 6, md: 8 },
        px: { xs: 0, sm: 1 },
        mx: { xs: -2, sm: -3 },
        overflow: "hidden",
        background:
          theme.palette.mode === "dark"
            ? `radial-gradient(90% 70% at 12% 8%, ${theme.palette.primary.main}28 0%, transparent 55%),
               radial-gradient(60% 50% at 90% 80%, ${theme.palette.primary.main}12 0%, transparent 50%),
               linear-gradient(165deg, ${theme.palette.background.paper} 0%, ${theme.palette.background.default} 62%)`
            : `radial-gradient(90% 70% at 12% 8%, ${theme.palette.primary.main}1f 0%, transparent 55%),
               radial-gradient(60% 50% at 90% 80%, ${theme.palette.primary.main}10 0%, transparent 50%),
               linear-gradient(165deg, ${theme.palette.background.paper} 0%, ${theme.palette.background.default} 62%)`,
      })}
    >
      <Stack
        component={motion.div}
        spacing={{ xs: 3.5, md: 4 }}
        sx={{ maxWidth: 880, width: "100%", px: { xs: 2, sm: 3 } }}
        initial={reduceMotion ? false : "hidden"}
        animate="show"
        variants={{
          hidden: {},
          show: {
            transition: reduceMotion
              ? { duration: 0 }
              : { staggerChildren: 0.1, delayChildren: 0.04 },
          },
        }}
      >
        <Box
          component={motion.div}
          variants={reduceMotion ? undefined : fadeUp}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <Typography
            component="h1"
            sx={{
              fontFamily: `var(${fontVars.sora})`,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              fontSize: { xs: "2.75rem", sm: "3.75rem", md: "4.75rem" },
              lineHeight: 0.98,
              mb: 1.5,
            }}
          >
            {t("name")}
          </Typography>
          <Typography
            variant="h5"
            component="p"
            color="primary"
            sx={{
              fontFamily: `var(${fontVars.sora})`,
              fontWeight: 600,
              mb: 2.5,
              fontSize: { xs: "1.25rem", md: "1.5rem" },
            }}
          >
            {t("title")}
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              fontSize: { xs: "1.08rem", md: "1.25rem" },
              lineHeight: 1.7,
              maxWidth: "34em",
            }}
          >
            {t("headline")}
          </Typography>
        </Box>

        <Stack
          component={motion.div}
          variants={reduceMotion ? undefined : fadeUp}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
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
              sx={{
                borderRadius: 1,
                borderColor: "divider",
                color: "text.secondary",
                bgcolor: "transparent",
                height: 28,
                "& .MuiChip-label": { px: 1, fontSize: "0.8rem" },
              }}
            />
          ))}
        </Stack>

        <Stack
          component={motion.div}
          variants={reduceMotion ? undefined : fadeUp}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          useFlexGap
          sx={{ alignItems: { xs: "stretch", sm: "center" }, pt: 0.5 }}
        >
          <Button
            href="#projects"
            variant="contained"
            size="large"
            sx={{ minHeight: 48, px: 2.5, fontWeight: 700 }}
          >
            {t("cta.viewProjects")}
          </Button>
          <Button
            href={cvHref}
            download
            variant="outlined"
            size="large"
            startIcon={<DownloadOutlinedIcon />}
            sx={{ minHeight: 48, px: 2.5, fontWeight: 600 }}
          >
            {t("cta.downloadCv")}
          </Button>
          <Button
            href="#contact"
            variant="text"
            size="large"
            sx={{ minHeight: 48, px: 2, fontWeight: 600 }}
          >
            {t("cta.contact")}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
