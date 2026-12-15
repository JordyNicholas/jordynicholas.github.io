"use client";

import { Box, Button, Link, Stack, Typography } from "@mui/material";
import { useLocale, useTranslations } from "next-intl";
import { cvPathForLocale, type SiteLocale } from "@/app/data/site";
import { fontVars } from "@/theme/fontTokens";

/**
 * Editorial portfolio hero — centered composition (Marcos-style), atmospheric.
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
      sx={{
        position: "relative",
        scrollMarginTop: 80,
        minHeight: { xs: "calc(100svh - 56px)", md: "calc(100svh - 72px)" },
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        py: { xs: 8, md: 10 },
        overflow: "hidden",
        background: "transparent",
        textAlign: "center",
      }}
    >
      <Stack
        spacing={{ xs: 3, md: 3.5 }}
        sx={{
          position: "relative",
          zIndex: 1,
          maxWidth: { xs: "100%", md: "40rem" },
          width: "100%",
          mx: "auto",
          alignItems: "center",
        }}
      >
        <Box sx={{ width: "100%" }}>
          <Typography
            component="h1"
            sx={{
              fontFamily: `var(${fontVars.fraunces})`,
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
              fontFamily: `var(${fontVars.fraunces})`,
              fontStyle: "italic",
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
              maxWidth: "34em",
              mx: "auto",
            }}
          >
            {t("headline")}
          </Typography>
        </Box>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={{ xs: 2, sm: 3 }}
          useFlexGap
          sx={{
            alignItems: "center",
            justifyContent: "center",
            pt: 1,
            width: "100%",
          }}
        >
          <Button
            href="#projects"
            variant="contained"
            size="large"
            sx={{
              minHeight: 48,
              px: 2.75,
              fontWeight: 700,
            }}
          >
            {t("cta.viewProjects")}
          </Button>
          <Stack
            direction="row"
            spacing={2.5}
            sx={{ alignItems: "center", justifyContent: "center", flexWrap: "wrap" }}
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
