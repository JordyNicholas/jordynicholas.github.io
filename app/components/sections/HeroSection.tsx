"use client";

import { Box, Button, Link, Stack, Typography } from "@mui/material";
import { useLocale, useTranslations } from "next-intl";
import { cvPathForLocale, type SiteLocale } from "@/app/data/site";
import { fontVars } from "@/theme/fontTokens";

/**
 * Editorial portfolio hero — left-weighted, atmospheric, no SaaS chip row.
 * Visible on first paint (no opacity-0 Motion).
 */
export function HeroSection() {
  const t = useTranslations("Hero");
  const locale = useLocale() as SiteLocale;
  const cvHref = cvPathForLocale(locale === "pt" ? "pt" : "en");

  return (
    <Box
      component="section"
      id="hero"
      sx={(theme) => ({
        position: "relative",
        scrollMarginTop: 96,
        minHeight: { xs: "calc(100svh - 64px)", md: "calc(100svh - 88px)" },
        display: "flex",
        alignItems: "center",
        py: { xs: 8, md: 10 },
        mx: { xs: -2, sm: -3 },
        px: { xs: 2, sm: 3 },
        overflow: "hidden",
        background:
          theme.palette.mode === "dark"
            ? `radial-gradient(70% 55% at 8% 20%, ${theme.palette.primary.main}33 0%, transparent 58%),
               radial-gradient(50% 45% at 92% 70%, ${theme.palette.primary.main}14 0%, transparent 55%),
               radial-gradient(40% 35% at 55% 0%, ${theme.palette.primary.main}0d 0%, transparent 50%),
               linear-gradient(180deg, ${theme.palette.background.default} 0%, ${theme.palette.background.paper} 100%)`
            : `radial-gradient(70% 55% at 8% 20%, ${theme.palette.primary.main}24 0%, transparent 58%),
               radial-gradient(50% 45% at 92% 70%, ${theme.palette.primary.main}12 0%, transparent 55%),
               linear-gradient(180deg, ${theme.palette.background.default} 0%, ${theme.palette.background.paper} 100%)`,
        "&::after": {
          content: '""',
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: theme.palette.mode === "dark" ? 0.35 : 0.2,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.45'/%3E%3C/svg%3E\")",
          mixBlendMode: "overlay",
        },
      })}
    >
      <Stack
        spacing={{ xs: 3, md: 3.5 }}
        sx={{
          position: "relative",
          zIndex: 1,
          maxWidth: { xs: "100%", md: "38rem" },
          width: "100%",
          mr: { md: "auto" },
        }}
      >
        <Box>
          <Typography
            component="h1"
            sx={{
              fontFamily: `var(${fontVars.sora})`,
              fontWeight: 700,
              letterSpacing: "-0.045em",
              fontSize: { xs: "3rem", sm: "4.25rem", md: "5.25rem" },
              lineHeight: 0.95,
              mb: 2,
            }}
          >
            {t("name")}
          </Typography>
          <Typography
            component="p"
            sx={{
              fontFamily: `var(${fontVars.sora})`,
              fontWeight: 500,
              color: "primary.main",
              mb: 3,
              fontSize: { xs: "1.15rem", md: "1.35rem" },
              letterSpacing: "-0.01em",
            }}
          >
            {t("title")}
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              fontSize: { xs: "1.1rem", md: "1.25rem" },
              lineHeight: 1.75,
              maxWidth: "32em",
            }}
          >
            {t("headline")}
          </Typography>
        </Box>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={{ xs: 2, sm: 3 }}
          useFlexGap
          sx={{ alignItems: { xs: "stretch", sm: "center" }, pt: 1 }}
        >
          <Button
            href="#projects"
            variant="contained"
            size="large"
            sx={{
              minHeight: 48,
              px: 2.75,
              fontWeight: 700,
              alignSelf: { xs: "stretch", sm: "flex-start" },
            }}
          >
            {t("cta.viewProjects")}
          </Button>
          <Stack
            direction="row"
            spacing={2.5}
            sx={{ alignItems: "center", flexWrap: "wrap" }}
          >
            <Link
              href={cvHref}
              download
              underline="hover"
              sx={{ fontWeight: 600, color: "text.secondary", py: 1 }}
            >
              {t("cta.downloadCv")}
            </Link>
            <Link
              href="#contact"
              underline="hover"
              sx={{ fontWeight: 600, color: "text.secondary", py: 1 }}
            >
              {t("cta.contact")}
            </Link>
          </Stack>
        </Stack>
      </Stack>
    </Box>
  );
}
