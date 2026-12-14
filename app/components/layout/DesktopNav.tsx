"use client";

import { useState } from "react";
import {
  Button,
  Menu,
  MenuItem,
  Stack,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useTranslations } from "next-intl";
import { moreNavItems, primaryNavItems } from "@/app/data/nav";

export function DesktopNav() {
  const t = useTranslations("Nav");
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const moreOpen = Boolean(anchorEl);

  return (
    <Stack
      direction="row"
      spacing={0.5}
      sx={{ display: { xs: "none", md: "flex" }, alignItems: "center" }}
      component="nav"
      aria-label={t("primaryNav")}
    >
      {primaryNavItems.map((item) => (
        <Button
          key={item.id}
          href={item.href}
          color="inherit"
          size="small"
          sx={{ minHeight: 40, px: 1.5, fontWeight: 600 }}
        >
          {t(item.id)}
        </Button>
      ))}
      <Button
        color="inherit"
        size="small"
        endIcon={<KeyboardArrowDownIcon />}
        aria-haspopup="menu"
        aria-expanded={moreOpen ? "true" : undefined}
        aria-controls={moreOpen ? "nav-more-menu" : undefined}
        onClick={(event) => setAnchorEl(event.currentTarget)}
        sx={{ minHeight: 40, px: 1.5, fontWeight: 600 }}
      >
        {t("more")}
      </Button>
      <Menu
        id="nav-more-menu"
        anchorEl={anchorEl}
        open={moreOpen}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        {moreNavItems.map((item) => (
          <MenuItem
            key={item.id}
            component="a"
            href={item.href}
            onClick={() => setAnchorEl(null)}
          >
            {t(item.id)}
          </MenuItem>
        ))}
      </Menu>
    </Stack>
  );
}
