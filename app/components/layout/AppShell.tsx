"use client";

import { AppBar, Stack, Toolbar, Typography } from "@mui/material";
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
      <AppBar
        position="sticky"
        color="transparent"
        elevation={0}
        sx={{
          borderBottom: 1,
          borderColor: "divider",
          bgcolor: (theme) =>
            theme.palette.mode === "dark"
              ? "rgba(15, 20, 25, 0.72)"
              : "rgba(247, 249, 252, 0.78)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      >
        <Toolbar
          sx={{
            gap: 1,
            flexWrap: "nowrap",
            minHeight: { xs: 64, md: 72 },
            px: { xs: 2, md: 3 },
          }}
        >
          <Typography
            variant="h6"
            component="a"
            href="#hero"
            sx={{
              flexGrow: { xs: 1, md: 0 },
              mr: { md: 2 },
              minWidth: 0,
              color: "inherit",
              textDecoration: "none",
              fontFamily: `var(${fontVars.sora})`,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              fontSize: { xs: "1.05rem", md: "1.15rem" },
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
        </Toolbar>
      </AppBar>
    </>
  );
}
