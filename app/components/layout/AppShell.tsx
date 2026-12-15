"use client";

import { Box, Stack, Typography } from "@mui/material";
import { motion } from "motion/react";
import { site } from "@/app/data/site";
import { Link } from "@/i18n/navigation";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";
import { ThemeToggle } from "./ThemeToggle";
import { LocaleToggle } from "./LocaleToggle";
import { CvDownloadButton } from "./CvDownloadButton";
import { SkipLink } from "./SkipLink";
import { fontVars } from "@/theme/fontTokens";

export function AppShell() {
  return (
    <>
      <SkipLink />
      <Box
        component="header"
        sx={{
          position: "sticky",
          top: 0,
          zIndex: (theme) => theme.zIndex.appBar,
          px: { xs: 0, md: 2 },
          pt: { xs: 0, md: 1.25 },
        }}
      >
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          sx={{
            position: "relative",
            zIndex: 1,
            maxWidth: { md: 960 },
            mx: "auto",
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            minHeight: { xs: 56, md: 48 },
            px: { xs: 2, md: 1.75 },
            py: { xs: 0.75, md: 0.25 },
            borderRadius: { xs: 0, md: 999 },
            border: "1px solid",
            borderColor: {
              xs: "transparent",
              md: "divider",
            },
            bgcolor: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(15, 20, 25, 0.72)"
                : "rgba(247, 249, 252, 0.78)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            boxShadow: {
              xs: "none",
              md: "0 10px 36px rgba(0,0,0,0.22)",
            },
          }}
        >
          <Typography
            component={Link}
            href="/"
            sx={{
              flexGrow: { xs: 1, md: 0 },
              mr: { md: 0.5 },
              minWidth: 0,
              color: "text.primary",
              textDecoration: "none",
              fontFamily: `var(${fontVars.fraunces})`,
              fontWeight: 600,
              letterSpacing: "-0.03em",
              fontSize: { xs: "1.05rem", md: "1.1rem" },
              whiteSpace: "nowrap",
            }}
          >
            {site.name}
          </Typography>
          <DesktopNav />
          <Stack
            direction="row"
            spacing={0.5}
            sx={{ alignItems: "center", ml: "auto" }}
          >
            <LocaleToggle />
            <CvDownloadButton />
            <ThemeToggle />
            <MobileNav />
          </Stack>
        </Box>
      </Box>
    </>
  );
}
