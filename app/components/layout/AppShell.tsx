"use client";

import { AppBar, Toolbar, Typography } from "@mui/material";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";
import { ThemeToggle } from "./ThemeToggle";

export function AppShell() {
  return (
    <AppBar position="static" color="default" elevation={0}>
      <Toolbar sx={{ gap: 1 }}>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Jordy Nicholas
        </Typography>
        <DesktopNav />
        <ThemeToggle />
        <MobileNav />
      </Toolbar>
    </AppBar>
  );
}