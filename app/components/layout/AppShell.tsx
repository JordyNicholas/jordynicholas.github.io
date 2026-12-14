"use client";

import { Box, Stack, Typography } from "@mui/material";
import { site } from "@/app/data/site";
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
          pt: { xs: 0, md: 1.5 },
        }}
      >
        <Box
          sx={{
            maxWidth: { md: 1120 },
            mx: "auto",
            display: "flex",
            alignItems: "center",
            gap: 1,
            minHeight: { xs: 64, md: 56 },
            px: { xs: 2, md: 2 },
            py: { xs: 1, md: 0.5 },
            borderRadius: { xs: 0, md: 3 },
            border: "1px solid",
            borderColor: "divider",
            borderLeftColor: { xs: "transparent", md: "divider" },
            borderRightColor: { xs: "transparent", md: "divider" },
            borderTopColor: { xs: "transparent", md: "divider" },
            bgcolor: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(15, 20, 25, 0.78)"
                : "rgba(247, 249, 252, 0.82)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            boxShadow: { xs: "none", md: "0 8px 32px rgba(0,0,0,0.18)" },
          }}
        >
          <Typography
            component="a"
            href="#hero"
            sx={{
              flexGrow: { xs: 1, md: 0 },
              mr: { md: 1 },
              minWidth: 0,
              color: "text.primary",
              textDecoration: "none",
              fontFamily: `var(${fontVars.sora})`,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              fontSize: { xs: "1rem", md: "1.05rem" },
            }}
          >
            {site.name}
          </Typography>
          <DesktopNav />
          <Stack
            direction="row"
            spacing={1}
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
