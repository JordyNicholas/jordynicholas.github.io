"use client";

import { AppBar, Stack, Toolbar, Typography } from "@mui/material";
import { site } from "@/app/data/site";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";
import { ThemeToggle } from "./ThemeToggle";
import { LocaleToggle } from "./LocaleToggle";
import { CvDownloadButton } from "./CvDownloadButton";

export function AppShell() {
  return (
    <AppBar position="static" color="default" elevation={0}>
      <Toolbar
        sx={{
          gap: 1,
          flexWrap: { xs: "wrap", md: "nowrap" },
          py: { xs: 1, md: 0 },
        }}
      >
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, minWidth: 0 }}>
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
  );
}
