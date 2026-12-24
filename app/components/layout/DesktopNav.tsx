"use client";

import { useEffect, useRef, useState, type FocusEvent, type MouseEvent } from "react";
import { Box, ButtonBase, Menu, MenuItem, Stack } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useTranslations } from "next-intl";
import { moreNavItems, primaryNavItems } from "@/app/data/nav";
import { projects } from "@/app/data/projects";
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

const menuPaperSx = {
  mt: 1,
  minWidth: 180,
  bgcolor: "background.paper",
  backgroundImage: "none",
  border: "1px solid",
  borderColor: "divider",
} as const;

type MenuEntry = {
  key: string;
  href: string;
  label: string;
};

type MenuId = "projects" | "more";

function HoverNavMenu({
  label,
  href,
  menuId,
  items,
  open,
  anchorEl,
  onOpen,
  onClose,
}: {
  label: string;
  href?: string;
  menuId: string;
  items: readonly MenuEntry[];
  open: boolean;
  anchorEl: HTMLElement | null;
  onOpen: (element: HTMLElement) => void;
  onClose: () => void;
}) {
  const closeTimer = useRef<number | null>(null);

  const clearCloseTimer = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMenu = (element: HTMLElement) => {
    clearCloseTimer();
    onOpen(element);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = window.setTimeout(() => {
      onClose();
      closeTimer.current = null;
    }, 120);
  };

  useEffect(() => () => clearCloseTimer(), []);

  return (
    <Box
      onMouseEnter={(event) => openMenu(event.currentTarget)}
      onMouseLeave={scheduleClose}
      sx={{ display: "inline-flex" }}
    >
      <ButtonBase
        component={href ? Link : "button"}
        href={href}
        aria-haspopup="menu"
        aria-expanded={open ? "true" : undefined}
        aria-controls={open ? menuId : undefined}
        onClick={(event: MouseEvent<HTMLElement>) => {
          if (!href) {
            openMenu(event.currentTarget);
          } else {
            onClose();
          }
        }}
        onFocus={(event: FocusEvent<HTMLElement>) => openMenu(event.currentTarget)}
        sx={{ ...linkSx, gap: 0.25 }}
      >
        {label}
        <KeyboardArrowDownIcon sx={{ fontSize: 18, opacity: 0.7 }} />
      </ButtonBase>
      <Menu
        id={menuId}
        anchorEl={anchorEl}
        open={open}
        onClose={onClose}
        disableScrollLock
        autoFocus={false}
        disableAutoFocus
        disableEnforceFocus
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        slotProps={{
          paper: {
            onMouseEnter: clearCloseTimer,
            onMouseLeave: scheduleClose,
            sx: menuPaperSx,
          },
        }}
      >
        {items.map((item) => (
          <MenuItem
            key={item.key}
            component={Link}
            href={item.href}
            onClick={onClose}
            sx={{ fontSize: "0.9rem" }}
          >
            {item.label}
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
}

export function DesktopNav() {
  const t = useTranslations("Nav");
  const tProjects = useTranslations("Projects");
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const close = () => {
      setOpenMenu(null);
      setAnchorEl(null);
    };
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);

  const projectItems = projects.map((project) => {
    const itemPath = project.messageKey.replace(/^Projects\./, "");
    return {
      key: project.id,
      href: `/projects/${project.slug}`,
      label: tProjects(`${itemPath}.name`),
    };
  });

  const moreItems = moreNavItems.map((item) => ({
    key: item.id,
    href: item.href,
    label: t(item.id),
  }));

  const open = (id: MenuId, element: HTMLElement) => {
    setAnchorEl(element);
    setOpenMenu(id);
  };

  const close = () => {
    setOpenMenu(null);
    setAnchorEl(null);
  };

  return (
    <Stack
      direction="row"
      spacing={0.25}
      sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", ml: 1 }}
      component="nav"
      aria-label={t("primaryNav")}
    >
      {primaryNavItems.map((item) =>
        item.id === "projects" ? (
          <HoverNavMenu
            key={item.id}
            label={t(item.id)}
            href={item.href}
            menuId="nav-projects-menu"
            items={projectItems}
            open={openMenu === "projects" && Boolean(anchorEl)}
            anchorEl={openMenu === "projects" ? anchorEl : null}
            onOpen={(element) => open("projects", element)}
            onClose={close}
          />
        ) : (
          <ButtonBase
            key={item.id}
            component={Link}
            href={item.href}
            sx={linkSx}
          >
            {t(item.id)}
          </ButtonBase>
        ),
      )}
      <HoverNavMenu
        label={t("more")}
        menuId="nav-more-menu"
        items={moreItems}
        open={openMenu === "more" && Boolean(anchorEl)}
        anchorEl={openMenu === "more" ? anchorEl : null}
        onOpen={(element) => open("more", element)}
        onClose={close}
      />
    </Stack>
  );
}
