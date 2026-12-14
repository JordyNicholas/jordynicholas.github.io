"use client";

import { useState } from "react";
import {
  Drawer,
  IconButton,
  List,
  ListItemText,
  ListItemButton,
  Box,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useTranslations } from "next-intl";
import { navItems } from "@/app/data/nav";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const t = useTranslations("Nav");

  return (
    <Box sx={{ display: { xs: "block", md: "none" } }}>
      <IconButton
        aria-label="Menu"
        onClick={() => setOpen(true)}
        edge="start"
        sx={{ width: 44, height: 44 }}
      >
        <MenuIcon />
      </IconButton>

      <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
        <List sx={{ width: 260 }} component="nav" aria-label="Primary">
          {navItems.map((item) => (
            <ListItemButton
              key={item.id}
              href={item.href}
              onClick={() => setOpen(false)}
            >
              <ListItemText primary={t(item.id)} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </Box>
  );
}
