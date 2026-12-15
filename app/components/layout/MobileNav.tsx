"use client";

import { useState } from "react";
import {
  Drawer,
  IconButton,
  List,
  ListItemText,
  ListItemButton,
  Box,
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useLocale, useTranslations } from "next-intl";
import { navItems } from "@/app/data/nav";
import { cvPathForLocale, type SiteLocale } from "@/app/data/site";
import { Link } from "@/i18n/navigation";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const t = useTranslations("Nav");
  const locale = useLocale() as SiteLocale;
  const cvHref = cvPathForLocale(locale === "pt" ? "pt" : "en");

  return (
    <Box sx={{ display: { xs: "block", md: "none" } }}>
      <IconButton
        aria-label={t("menu")}
        onClick={() => setOpen(true)}
        edge="end"
        sx={{ width: 44, height: 44 }}
      >
        <MenuIcon />
      </IconButton>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <List
          sx={{ width: 280, pt: 1 }}
          component="nav"
          aria-label={t("primaryNav")}
        >
          {navItems.map((item) => (
            <ListItemButton
              key={item.id}
              component={Link}
              href={item.href}
              onClick={() => setOpen(false)}
              sx={{ minHeight: 48 }}
            >
              <ListItemText primary={t(item.id)} />
            </ListItemButton>
          ))}
          <Divider sx={{ my: 1 }} />
          <ListItemButton
            href={cvHref}
            download
            onClick={() => setOpen(false)}
            sx={{ minHeight: 48 }}
          >
            <ListItemText primary={t("cv")} />
          </ListItemButton>
        </List>
      </Drawer>
    </Box>
  );
}
