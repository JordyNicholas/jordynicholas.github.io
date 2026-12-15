"use client";

import { useState } from "react";
import { Box, ButtonBase, Menu, MenuItem, Stack } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useTranslations } from "next-intl";
import { moreNavItems, primaryNavItems } from "@/app/data/nav";
import { Link } from "@/i18n/navigation";

const linkSx = {
  minHeight: 40,
  px: 1,
  borderRadius: 0.5,
  color: "text.secondary",
  fontWeight: 500,
  fontSize: "0.9rem",
  letterSpacing: "0.01em",
  "&:hover": { color: "text.primary" },
} as const;

export function DesktopNav() {
  const t = useTranslations("Nav");
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const moreOpen = Boolean(anchorEl);

  return (
    <Stack
      direction="row"
      spacing={0.25}
      sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", ml: 1 }}
      component="nav"
      aria-label={t("primaryNav")}
    >
      {primaryNavItems.map((item) => (
        <ButtonBase
          key={item.id}
          component={Link}
          href={item.href}
          sx={linkSx}
        >
          {t(item.id)}
        </ButtonBase>
      ))}
      <ButtonBase
        aria-haspopup="menu"
        aria-expanded={moreOpen ? "true" : undefined}
        aria-controls={moreOpen ? "nav-more-menu" : undefined}
        onClick={(event) => setAnchorEl(event.currentTarget)}
        sx={{ ...linkSx, gap: 0.25 }}
      >
        {t("more")}
        <KeyboardArrowDownIcon sx={{ fontSize: 18, opacity: 0.7 }} />
      </ButtonBase>
      <Menu
        id="nav-more-menu"
        anchorEl={anchorEl}
        open={moreOpen}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{
          paper: {
            sx: {
              mt: 1,
              minWidth: 160,
              bgcolor: "background.paper",
              backgroundImage: "none",
              border: "1px solid",
              borderColor: "divider",
            },
          },
        }}
      >
        {moreNavItems.map((item) => (
          <MenuItem
            key={item.id}
            component={Link}
            href={item.href}
            onClick={() => setAnchorEl(null)}
            sx={{ fontSize: "0.9rem" }}
          >
            {t(item.id)}
          </MenuItem>
        ))}
      </Menu>
      <Box sx={{ display: "none" }} />
    </Stack>
  );
}
