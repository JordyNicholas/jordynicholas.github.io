"use client";

import { AppBar, Stack, Toolbar, Typography } from "@mui/material";
import { site } from "@/app/data/site";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";
import { ThemeToggle } from "./ThemeToggle";
import { LocaleToggle } from "./LocaleToggle";
import { CvDownloadButton } from "./CvDownloadButton";
import { SkipLink } from "./SkipLink";

export function AppShell() {
  return (
    <>
      <SkipLink />
      <AppBar
        position="sticky"
        color="default"
        elevation={0}
        sx={{ borderBottom: 1, borderColor: "divider" }}
      >
        <Toolbar
          sx={{
            gap: 1,
            flexWrap: { xs: "wrap", md: "nowrap" },
            py: { xs: 1, md: 0 },
          }}
        >
          <Typography
            variant="h6"
            component="a"
            href="#hero"
            sx={{
              flexGrow: 1,
              minWidth: 0,
              color: "inherit",
              textDecoration: "none",
              fontWeight: 700,
            }}
          >
            {site.name}
          </Typography>
          <DesktopNav />
          <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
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
