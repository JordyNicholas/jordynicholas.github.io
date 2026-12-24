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
import { projects } from "@/app/data/projects";
import { cvPathForLocale, type SiteLocale } from "@/app/data/site";
import { Link } from "@/i18n/navigation";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const t = useTranslations("Nav");
  const tProjects = useTranslations("Projects");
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
            <Box key={item.id}>
              <ListItemButton
                component={Link}
                href={item.href}
                onClick={() => setOpen(false)}
                sx={{ minHeight: 48 }}
              >
                <ListItemText primary={t(item.id)} />
              </ListItemButton>
              {item.id === "projects"
                ? projects.map((project) => {
                    const itemPath = project.messageKey.replace(/^Projects\./, "");
                    return (
                      <ListItemButton
                        key={project.id}
                        component={Link}
                        href={`/projects/${project.slug}`}
                        onClick={() => setOpen(false)}
                        sx={{ minHeight: 44, pl: 4 }}
                      >
                        <ListItemText
                          primary={tProjects(`${itemPath}.name`)}
                          slotProps={{ primary: { variant: "body2" } }}
                        />
                      </ListItemButton>
                    );
                  })
                : null}
            </Box>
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
